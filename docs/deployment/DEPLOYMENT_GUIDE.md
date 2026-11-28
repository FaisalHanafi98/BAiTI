# BAiTI Deployment Guide (P18)

> **Target decision (`D3`)**: Fly.io Singapore (`sin`) (`01_CURRENT_STATUS.md`, `03_ARCHITECTURE.md §12`).
> Remote provisioning, container image push, and hosted smoke verification remain **pending target authorization and `G-PUSH`**.

## 1. Architecture & Artifacts

- **Backend image** ([Dockerfile.backend](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/infra/Dockerfile.backend)): multi-stage Maven build -> Amazon Corretto 21 Alpine non-root `baiti` user (`SPRING_PROFILES_ACTIVE=prod`, graceful 30s shutdown, `/actuator/health` probe).
  - *Accepted Deviation from `PACKET_18` draft*: JRE base updated from `JRE-17 slim` to `21-alpine` to align with `ci-backend.yml` and Corretto 21 runtime verification (`backend/pom.xml` targets Java 17 bytecode).
- **Frontend image** ([Dockerfile.frontend](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/infra/Dockerfile.frontend)): Node 24 build -> `nginx:1.27-alpine` with [nginx.conf](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/infra/nginx.conf) (SPA fallback, gzip, 1-year immutable asset cache, `no-store` HTML, security headers, `/api/` & `/actuator/health` reverse proxy).
- **CD pipeline** ([cd.yml](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/.github/workflows/cd.yml)): enforces `.env.example` parity, builds SHA-tagged images, and gates `staging`/`production` Fly.io SG deploys via GitHub Environments.

## 2. Target PostgreSQL 16 Role Bootstrap (Mandatory Two-Role Model)

Managed PostgreSQL providers vary in superuser/owner grants. Execute the two-role bootstrap (`03_ARCHITECTURE.md §6.2`, mirror of [01_roles.sh](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/infra/db-init/01_roles.sh)) on the target database before first boot:

```sql
CREATE ROLE baiti_migrator LOGIN PASSWORD '<strong-migrator-password>' NOSUPERUSER NOBYPASSRLS;
CREATE ROLE baiti_app      LOGIN PASSWORD '<strong-app-password>'      NOSUPERUSER NOBYPASSRLS;
CREATE DATABASE baiti OWNER baiti_migrator;
\c baiti
CREATE EXTENSION IF NOT EXISTS citext;
ALTER SCHEMA public OWNER TO baiti_migrator;
GRANT USAGE ON SCHEMA public TO baiti_app;
```

**Mandatory canary check on target DB** before live traffic (`pg_roles` + `pg_class` isolation check matching `I-7`):
1. `SELECT rolname, rolsuper, rolbypassrls FROM pg_roles WHERE rolname = 'baiti_app';` -> `rolsuper = f`, `rolbypassrls = f`.
2. `SELECT relrowsecurity, relforcerowsecurity FROM pg_class WHERE relname IN ('units', 'bills', 'notifications');` -> `t | t` on all tenant-scoped tables.

## 3. Environment Variables & Secrets Store

`application-prod.yml` intentionally has **no secret defaults** (`DB_URL`, `DB_APP_*`, `DB_MIGRATOR_*`, `JWT_SECRET`, `APP_BASE_DOMAIN`). Supply all variables from [.env.example](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/.env.example) via Fly.io secrets / GitHub Environment secrets:

```bash
openssl rand -base64 48   # generate JWT_SECRET (>= 256-bit)
```

- Set `APP_BASE_DOMAIN` (e.g. `baiti.app`) and wildcard DNS (`*.baiti.app` -> Fly.io SG TLS proxy) so `SubdomainTenantResolver` resolves `<slug>.baiti.app` from `Host`.
- Mount persistent volume at `BAITI_STORAGE_DIR` (until external S3 `StorageService` is implemented) and configure `CORS_ALLOWED_ORIGINS` strictly to production tenant origin(s).

## 4. Deploy Sequence

1. Verify `CI Backend` and `CI Frontend` pass on the target commit ([BRANCH_PROTECTION.md](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/docs/deployment/BRANCH_PROTECTION.md)).
2. Take pre-deploy backup using [nightly_dump.sh](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/scripts/backup/nightly_dump.sh) before any Flyway migration release.
3. Verify expand-migrate-contract compatibility (`GO_LIVE_CHECKLIST.md`: does the Flyway migration break the N-1 container during rolling restart?).
4. Trigger `cd.yml` (`staging` -> hosted smoke journeys `J1`–`J4` -> manual approval -> `production`), retaining the prior `N-1` SHA tag for instant rollback.

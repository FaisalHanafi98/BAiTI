# Session Record — 28 November 2026 (P18 Local Deployment Artifacts & Restore Drill)

## Scope Delivered

1. **Container & Reverse Proxy Configuration (`infra/`, `.dockerignore`):**
   - `infra/Dockerfile.backend`: multi-stage Maven build -> `amazoncorretto:21-alpine`, non-root `baiti` user, `SPRING_PROFILES_ACTIVE=prod`, 30s graceful shutdown, `/actuator/health` healthcheck.
   - `infra/Dockerfile.frontend`: multi-stage Node `24-alpine` build -> `nginx:1.27-alpine` SPA + `/healthz`.
   - `infra/nginx.conf`: SPA fallback, gzip, 1-year immutable asset caching, `no-store` HTML, security headers (`CSP`, `X-Frame-Options DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`), and `/api/` + `/actuator/health` proxy headers.
   - `.dockerignore`: excludes `.git`, `.env*` (except `.env.example`), `backend/target`, `backend/.local`, `frontend/node_modules`, and non-runtime directories.
2. **Backup / Restore Scripts & CD Pipeline (`scripts/backup/`, `.github/workflows/cd.yml`, `.env.example`):**
   - Updated `.env.example` with `DB_POOL_MAX`, `DB_POOL_MIN`, and `BAITI_STORAGE_DIR` for full parity with `application.yml` & `application-prod.yml`.
   - Authored `scripts/backup/nightly_dump.sh` (custom-format `pg_dump` with SHA-256, 30-day retention, optional `BACKUP_S3_URI`, using a `BYPASSRLS` backup/admin role because `baiti_migrator`/`baiti_app` are `NOBYPASSRLS` and tables enforce `FORCE ROW LEVEL SECURITY`).
   - Authored `scripts/backup/restore_drill.sh` (checksum check, scratch DB bootstrap, TOC filter excluding pre-provisioned `citext` extension DDL, `--no-owner --no-privileges` restore, re-grant DML privileges to `baiti_app`, schema/RLS/role canary verification, RTO timing, and cleanup).
   - Authored `.github/workflows/cd.yml` (env parity check, GHCR image packaging, `staging`/`production` Fly.io SG deploy + manual rollback tag path via `workflow_dispatch`; unexecuted locally).
3. **Deployment Documentation (`docs/deployment/`):**
   - Added `DEPLOYMENT_GUIDE.md`, `BACKUP_RESTORE.md`, `RUNBOOK.md`, and `GO_LIVE_CHECKLIST.md`.

## Deviations & Remaining Gates

- **ACCEPTED DEVIATION (`PACKET_18_deployment.md` JRE version)**: `PACKET_18` draft specified `JRE-17 slim`; `Dockerfile.backend` uses `amazoncorretto:21-alpine` to align with `.github/workflows/ci-backend.yml` and local Corretto `21.0.13` testing (`backend/pom.xml` compiles Java `17` bytecode cleanly on JDK `21`).
- **Pending external/remote gates**: Docker Desktop daemon is offline on the workstation (`docker build` not executed locally); GitHub push (`G-PUSH`), Fly.io SG (`D3`) provisioning, hosted `I-7` canary, staging `J1`–`J4` smoke, two-night backup observation, and production onboarding remain unchecked `[ ]` in `GO_LIVE_CHECKLIST.md`.

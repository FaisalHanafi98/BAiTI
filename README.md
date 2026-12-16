# BAiTI

BAiTI is a multi-tenant community management platform for resident associations, combining association operations with neighbourhood commerce. Tenant isolation uses signed tenant claims, scoped application queries and PostgreSQL row-level security.

## Status

The v1.x module set (P00–P17) is implemented: authentication and first-use passwords, properties and occupancy, people and households, finance and billing, complaints, maintenance, dashboards and observability, facilities, community announcements and events, visitor management, and notifications with scheduled jobs.

- Hosted backend and frontend CI checks pass on the tested revision: 372 unit and architecture tests, 212 integration tests on PostgreSQL 16, and 38 frontend tests with a production build.
- P18 deployment artifacts are in place: Dockerfiles for the backend and frontend, Nginx configuration, GitHub Actions CD workflow, nightly PostgreSQL backup and restore-drill scripts, deployment runbooks and a go-live checklist.
- Remote provisioning, hosted database bootstrap and production launch remain pending.

## Stack

- **Backend:** Spring Boot 4.1.2, Java 17 source targeting the Java 21 runtime, Maven, PostgreSQL 16 with row-level security and `citext`, Flyway migrations (V1–V33), JUnit Jupiter, Spring Security with JWT tenant claims, Springdoc OpenAPI.
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, TanStack Query and Vitest.
- **Infrastructure:** Docker images (`infra/Dockerfile.backend`, `infra/Dockerfile.frontend`), Nginx reverse proxy, GitHub Actions CI/CD, PostgreSQL backup and restore scripts.

## Repository layout

```text
backend/    Spring Boot application, Flyway migrations, unit and integration tests
frontend/   React single-page application and component tests
infra/      Dockerfiles, Nginx configuration and database bootstrap scripts
docs/       Architecture Decision Records, deployment guides, testing notes and audit evidence
scripts/    PostgreSQL backup and restore-drill scripts
tools/      Native PostgreSQL test runner
perf/       k6 performance scenarios
```

Key documentation:

- [Native PostgreSQL testing](docs/testing/NATIVE_POSTGRES.md)
- [Deployment guide](docs/deployment/DEPLOYMENT_GUIDE.md)
- [Go-live checklist](docs/deployment/GO_LIVE_CHECKLIST.md)
- [Backup and restore](docs/deployment/BACKUP_RESTORE.md)
- [Runbook](docs/deployment/RUNBOOK.md)
- [Architecture Decision Records](docs/adr/)

## Local development

The backend requires Java 21 and a separate PostgreSQL 16 database for development. Copy `.env.example` to a private environment file and set the database connections, migrator and application roles, JWT secret, base domain and CORS origins.

```powershell
cd backend
./mvnw.cmd spring-boot:run
```

The frontend expects the API at `http://localhost:8080` by default:

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173` and sign in with a seeded community code and credentials. The development profile can opt in to two fictional communities through normal onboarding; those fixtures are for local use only.

## Verification

```powershell
# Backend: unit, architecture and integration tests
./tools/testing/Invoke-NativeTests.ps1

# Backend build and quality gates
cd backend
./mvnw.cmd spotless:check verify

# Frontend
cd frontend
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment summary

Production uses the `prod` Spring profile with explicit environment variables and a two-role PostgreSQL model: a migrator role owns schema changes and an application role has `NOBYPASSRLS`. The deployment runbook covers database bootstrap, Flyway migration rollout, backup verification, staging smoke journeys, rollback and first-tenant onboarding.

## Collaborators

Faisal Hanafi (backend lead) and Anep (frontend lead).

## License

MIT — see [LICENSE](LICENSE).

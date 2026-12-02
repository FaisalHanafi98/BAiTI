# BAiTI Production Go-Live Checklist (P18)

References: `06_TESTING_STRATEGY.md §9`, `05_QUALITY_ATTRIBUTES.md §5`, `PACKET_18_deployment.md`.

## A. Local Verification & Static Gates (Verified on `igumi`)

- [x] **Full backend build & quality gates**: `mvn -o -f backend/pom.xml spotless:check verify` passed (`357` Spotless files, `372` unit + `212` integration tests including ArchUnit, Flyway `V1`–`V28`, `PermissionMatrixIT`, and `I-1`–`I-9` / `TenantIsolationIT`; JaCoCo analyzed `273` classes).
- [x] **Full frontend build & gates**: `eslint --max-warnings 0`, `tsc --noEmit`, `vitest run` (`12` files / `38` tests), `vite build`, and OpenAPI TypeScript contract alignment verified.
- [x] **Local Chrome acceptance E2E (`J1`–`J4` + P12–P17)**: `10/10` browser specs passed against live Spring Boot JAR + native PG 16.15 ([2026-11-28_local_acceptance_e2e.md](../ai-context/06_TESTING_EVIDENCE/2026-11-28_local_acceptance_e2e.md)).
- [x] **P13 trace drill & baseline perf check**: `< 2 min` `X-Request-Id` trace drill and diagnostic HTTP latency check filed ([2026-11-27_p13_dashboards_obs.md](../ai-context/06_TESTING_EVIDENCE/2026-11-27_p13_dashboards_obs.md)).
- [x] **P18 local deployment artifacts authored**: `infra/Dockerfile.{backend,frontend}`, `infra/nginx.conf`, `.dockerignore`, `.github/workflows/cd.yml`, `scripts/backup/{nightly_dump.sh,restore_drill.sh}`, `.env.example` parity, and deployment docs created.
- [x] **Local PostgreSQL 16 backup & restore drill**: verified custom `pg_dump` -> `pg_restore` -> schema/RLS/role canary against scratch PG 16.15 database (`2026-11-28_p18_local_artifacts.md`).

## B. Remote CI, Container Parity & Target Infrastructure Gates

- [x] Published `igumi` and captured passing backend and frontend jobs on [draft PR #6](https://github.com/FaisalHanafi98/BAiTI/pull/6). The [2 December CI record](../ai-context/06_TESTING_EVIDENCE/2026-12-02_ci_repairs.md) identifies the tested revision and links both jobs.
- [ ] Confirm required checks and apply branch protection for the agreed target branch. The draft PR targets `main`. See the [branch protection policy](BRANCH_PROTECTION.md).
- [ ] **Container image build check**: build and boot `infra/Dockerfile.backend` and `infra/Dockerfile.frontend` on Docker-enabled host/CI runner (`docker info` was offline on development workstation).
- [ ] **Hosted DB bootstrap & `I-7` canary**: provision managed PostgreSQL 16 in Fly.io SG (`D3`), apply two-role SQL (`baiti_migrator` + `baiti_app NOBYPASSRLS`), verify `I-7` canary passes **on target DB**.
- [ ] **Secrets & DNS/TLS**: load production secrets (`JWT_SECRET` >= 256-bit, DB credentials, `APP_BASE_DOMAIN`, `CORS_ALLOWED_ORIGINS`) into secret store; configure wildcard DNS + TLS (`*.baiti.app`).
- [ ] **Expand-migrate-contract check**: confirm any pending Flyway migration does not break N-1 running backend image during rollout.

## C. Staging Smoke, Backups & Go-Live Sign-Off (Pending Live Target)

- [ ] **Staging smoke (`J1`–`J4`)**: run journeys `J1`–`J4` against deployed staging with two fresh tenants (cross-tenant isolation verified).
- [ ] **Target restore & rollback rehearsals**: execute `restore_drill.sh` from scheduled backup on target staging/scratch container and deploy `N-1` rollback tag cleanly; record RTO timing.
- [ ] **Nightly backups observed**: confirm automated backup job succeeds two consecutive nights with off-site retention verified.
- [ ] **Production launch & onboarding**: `/actuator/health` `UP`, database seed-free (zero synthetic test tenants), onboard first real condominium tenant via `RUNBOOK.md` SOP, update `docs/ai-context/01_CURRENT_STATUS.md` to `LIVE`.

# P13 Dashboards & Observability Hardening — 27 November 2026

Implemented the P13 Dashboards & Observability increment
(`PACKET_13_dashboards_observability.md`) on local `igumi` following P12
(`c6bd230`, `c4780ad`), closing M4/M5 core dashboard and telemetry deliverables.

## Changes

1. **Observability & Metrics (`my.baiti.observability`, `config/`, `security/`, `tenancy/`, `system/`):**
   - Added `BaitiMetrics` registering `baiti.login.failures`,
     `baiti.listener.failures`, and `baiti.rls.missing.context` (`_total` in
     Prometheus), wired into `AuthService`, `TenantActivityWriter` (non-fatal
     listener error handling), and `DataSourceConfig`/`TenantAwareDataSource`.
   - Added `RequestCorrelationFilter` (`Ordered.HIGHEST_PRECEDENCE`) generating
     and echoing safe `X-Request-Id` headers and managing MDC `requestId`,
     alongside `tenantId` (`TenantContextFilter`) and `userId`
     (`JwtAuthenticationFilter`) MDC lifecycle cleanup.
   - Enabled Actuator `prometheus,metrics` in `application.yml`, added MDC log
     pattern, and enabled structured ECS console format in `application-prod.yml`.
2. **Dashboard Backend (`my.baiti.dashboard` & `backend/openapi.json`):**
   - Added `DashboardResponse`, `DashboardService` (indexed SQL aggregates under
     `appJdbcTemplate` + PostgreSQL RLS for `STAFF`, `RESIDENT`, and `GUARD`
     views), and `DashboardController` (`GET /api/dashboard`).
   - Added `GET,/api/dashboard,tenant-identity` to `endpoint-access.csv` and
     exported `backend/openapi.json` (`47` paths).
3. **Frontend Dashboard & Docs (`frontend/src/dashboard/`, `perf/`, `docs/`):**
   - Regenerated `src/api/types.gen.ts` and replaced the placeholder in `App.tsx`
     with `Dashboard.tsx` (`DashboardResponse` stat cards + recent activity).
   - Added Vitest tests (`dashboard.test.tsx`, default handler in `server.ts`)
     and Playwright Chrome test `tests/browser/dashboard_roles.spec.ts`.
   - Added `perf/k6/{common,load,stress,soak}.js`, `perf/README.md`,
     `docs/testing/PERF_BASELINE.md`, and `docs/deployment/OBSERVABILITY_RUNBOOK.md`.

## Verification

See [2026-11-27_p13_dashboards_obs.md](../06_TESTING_EVIDENCE/2026-11-27_p13_dashboards_obs.md)
for backend (`303` unit/arch + `204` native integration tests), frontend (`28`
Vitest + static/build), Chrome dashboard verification, trace drill, and local
HTTP latency baseline evidence.

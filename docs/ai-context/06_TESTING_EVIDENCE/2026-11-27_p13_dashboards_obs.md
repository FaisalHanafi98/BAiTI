# P13 Dashboards & Observability verification — 27 November 2026

Verified on `igumi` in the canonical checkout after completing P13 dashboard,
metrics, correlation, runbook, and performance baseline artifacts.

## Backend (`mvn -o spotless:apply verify` under Corretto `21.0.13`)

Executed against local PostgreSQL `16.15` (`127.0.0.1:55432`,
`test-settings-acceptance.json` -> `baiti_test_acceptance_20261029_d9a1d543`)
with separate `baiti_migrator` and `baiti_app` roles.

| Check | Result |
| --- | --- |
| Spotless (`spotless:check`) | Passed (`285` files clean). |
| Surefire unit & architecture suite | `303` run, `0` failures, `0` errors, `0` skips (including `RequestCorrelationFilterTest` and `ArchitectureTest` `7` rules). |
| Failsafe integration suite | `204` run, `0` failures, `0` errors, `0` skips (including `DashboardAndObservabilityIT` `2`, `PermissionMatrixIT` covering `GET /api/dashboard`, `TenantIsolationIT` `8`, `PermissionSyncIT`). |
| JaCoCo | Analyzed `207` classes; `BUILD SUCCESS` in `03:01 min`. |
| OpenAPI export | `backend/openapi.json` exported (`47` paths). |

## Frontend, Chrome Role Dashboards, Trace Drill & Local HTTP Benchmark

| Check | Result |
| --- | --- |
| `npm run generate:api` | Regenerated `src/api/types.gen.ts` via `openapi-typescript 7.13.0` (`exit 0`). |
| `npm run lint -- --max-warnings 0` | Passed (`0` errors, `0` warnings). |
| `npm run typecheck` | Passed (`tsc --noEmit`, `0` errors). |
| `npm test` | Passed (`8` files, `28` tests, zero MSW errors). |
| `npm run build` | Passed (`dist/assets/index-CVX3Hpc8.js` `556.11 kB` / `164.27 kB` gzip; `dist/assets/index-B-rGNl_9.css` `12.74 kB` / `3.67 kB` gzip). |
| `npx playwright test tests/browser/dashboard_roles.spec.ts` | Passed in Chrome (`11.7s` test, `15.7s` total) against live Spring Boot JAR (`127.0.0.1:18099`) + PG16: verified `STAFF` stat cards + `X-Request-Id` header, `RESIDENT` `375x812` + `reducedMotion: reduce` showing `RM 250.00` without horizontal overflow, and `GUARD` occupied units + P16 placeholder. |
| Trace drill & Prometheus check | Sent `X-Request-Id: drill-p13-2026-11-27`; header echoed, `2` correlated MDC lines (`dashboard_loaded` + `request_completed`) retrieved from live log in `237.3 ms`; `/actuator/prometheus` exposed `baiti_login_failures_total`, `baiti_listener_failures_total`, `baiti_rls_missing_context_total`. |
| Local HTTP diagnostic benchmark | `GET /api/dashboard` (`200` reqs, `20` workers): `0` errors, `281.5 req/s`, `p50 48.98 ms`, `p95 99.87 ms`. `GET /api/bills?page=0&size=20`: `0` errors, `256.5 req/s`, `p50 59.13 ms`, `p95 161.26 ms`. See [PERF_BASELINE.md](../../testing/PERF_BASELINE.md) (`k6` CLI deferred to P18 staging). |

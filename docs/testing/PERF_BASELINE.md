# BAiTI Performance Baseline (P13 Local Diagnostic) — 27 November 2026

Aligned with [06_TESTING_STRATEGY.md §7](../blueprint/06_TESTING_STRATEGY.md#7-performance--stress-testing-milestone-m5-pre-go-live)
and [perf/README.md](../../perf/README.md).

## Scope & Environment Note

- **Target executed here**: Local workstation Spring Boot `4.1.2` JAR (`127.0.0.1:18099`,
  Amazon Corretto `21.0.13`, `test` profile) backed by native PostgreSQL `16.15`
  (`127.0.0.1:55432`, `baiti_test_acceptance_20261029_d9a1d543`) on synthetic seed rows.
- **`k6` CLI status**: `k6` is not installed on the local development workstation per
  `06_TESTING_STRATEGY.md §7` ("Do not install load tooling or provision a server just
  to revise this plan") and `Development/standards/TOOLING.md`. Full staging-volume `k6`
  runs (`2 tenants × 500 units × 12 months` with `perf/k6/{load,stress,soak}.js`) execute
  in P18 after staging target provisioning.

## Local HTTP Diagnostic Measurements (Recorded)

Executed concurrently (`20` Python worker threads, `200` authenticated HTTP requests per
endpoint) against the live Spring Boot + PostgreSQL `16.15` process:

| Endpoint | Requests | Workers | Errors | Throughput | p50 | p95 | p99 | Target (`06 §7` read p95) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `GET /api/dashboard` | `200` | `20` | `0` | `281.5 req/s` | `48.98 ms` | `99.87 ms` | `285.95 ms` | `< 200 ms` (Met locally) |
| `GET /api/bills?page=0&size=20` | `200` | `20` | `0` | `256.5 req/s` | `59.13 ms` | `161.26 ms` | `216.57 ms` | `< 200 ms` (Met locally) |

## Rehearsed Trace Drill Timing

- Request: `GET /api/dashboard` with `X-Request-Id: drill-p13-2026-11-27`
- Echoed response header: `X-Request-Id: drill-p13-2026-11-27`
- Matched correlated log lines (`dashboard_loaded` with `requestId`/`tenantId`/`userId` + `request_completed` with `durationMs=12`): `2` lines extracted in **`237.3 ms`** (`< 120,000 ms` budget).

## Deferred P18 Staging Targets

- `perf/k6/load.js` (`50` VUs × `10m`)
- `perf/k6/stress.js` (`50 -> 200` VUs ramp)
- `perf/k6/soak.js` (`20` VUs × `2h`)

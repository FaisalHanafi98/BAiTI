# BAiTI Observability Runbook & Trace Drill

Covers v1.0 runtime observability (`03_ARCHITECTURE.md §9`) and the `< 2 min` request correlation drill (`PACKET_13`).

## 1. Telemetry Surface

- **Health & Probes**: `GET /actuator/health` (unauthenticated; `management.endpoint.health.probes.enabled: true`; `prod` hides details).
- **Prometheus Scrape**: `GET /actuator/prometheus` (authenticated; requires valid tenant JWT + `X-Tenant-Slug`).
- **Custom Application Counters (`BaitiMetrics`)**:
  - `baiti_login_failures_total`: incremented on rejected login or initial-password attempts (`AuthService`).
  - `baiti_listener_failures_total`: incremented when an activity/notification listener fails without propagating (`TenantActivityWriter`).
  - `baiti_rls_missing_context_total`: incremented if an authenticated `TenantPrincipal` borrows a connection without active `TenantContext` (`DataSourceConfig` / `TenantAwareDataSource`).
- **Standard Infra Metrics**: `http_server_requests_seconds_*` (per URI/status latency), `hikaricp_connections_*` (pool saturation), `jvm_memory_used_bytes`.

## 2. MDC & Request Correlation

Every incoming request passes through `RequestCorrelationFilter` (`Ordered.HIGHEST_PRECEDENCE`):
1. Preserves incoming `X-Request-Id` if matching `^[A-Za-z0-9._-]{1,64}$`; otherwise generates a UUID.
2. Echoes `X-Request-Id` on the HTTP response header.
3. Populates SLF4J MDC fields `requestId`, `tenantId` (`TenantContextFilter`), and `userId` (`JwtAuthenticationFilter`), cleared safely in `finally`.
4. `prod` profile emits ECS JSON logs (`logging.structured.format.console: ecs`); `dev`/`test` emit key-value MDC tags (`[requestId=... tenantId=... userId=...]`).

Never log raw passwords, JWT/refresh tokens, proof file bytes, or Malaysian IC numbers.

## 3. Trace Drill Procedure (< 2 minutes)

Given a user report or browser error carrying an `X-Request-Id` response header (for example `drill-2026-11-27-01`):

1. **Locate request lifecycle lines** (takes `< 5 s`):
   ```bash
   rg "drill-2026-11-27-01" backend.log
   ```
   Extract `tenantId`, `userId`, HTTP method/path, HTTP status, and `durationMs`.
2. **Inspect tenant audit trail in Postgres** (read-only session scoped to the traced `tenantId`):
   ```sql
   SELECT set_config('app.current_tenant', '<tenantId>', false);
   SELECT created_at, user_id, action, detail
   FROM activity_logs
   WHERE user_id = '<userId>'
   ORDER BY created_at DESC
   LIMIT 20;
   ```
3. **Check anomaly counters** via `GET /actuator/prometheus` (`baiti_login_failures_total`, `baiti_listener_failures_total`, `baiti_rls_missing_context_total`, `hikaricp_connections_pending`).
4. **Target SLA**: Request ID -> correlated logs + DB audit row + metric check in `< 120 s`.

## 4. Rehearsed Drill Evidence

Verified against local Spring Boot JAR (`127.0.0.1:18099`) + PostgreSQL `16.15`: see [2026-11-27_p13_dashboards_obs.md](../ai-context/06_TESTING_EVIDENCE/2026-11-27_p13_dashboards_obs.md).

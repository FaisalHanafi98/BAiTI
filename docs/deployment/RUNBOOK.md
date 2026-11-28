# BAiTI Production Operations Runbook (P18)

Aligns runtime telemetry with [OBSERVABILITY_RUNBOOK.md](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/docs/deployment/OBSERVABILITY_RUNBOOK.md) and `05_QUALITY_ATTRIBUTES.md §5, §9`.

## 1. Service Lifecycle (Fly.io SG / Containers)

```bash
flyctl status --app <app>
flyctl scale count <n> --app <app>
flyctl apps restart <app>
flyctl logs --app <app>
```

Graceful shutdown drains in-flight requests up to `30s` (`SERVER_SHUTDOWN=graceful`). Liveness/readiness uses `GET /actuator/health`.

## 2. Incident Trace Drill (< 2 minutes)

Use `X-Request-Id` from the failing client response and follow [OBSERVABILITY_RUNBOOK.md §3](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/docs/deployment/OBSERVABILITY_RUNBOOK.md#L25-L45) (`prod` emits ECS structured JSON logs carrying `requestId`, `tenantId`, `userId`, then inspect `activity_logs` under scoped `app.current_tenant` and `/actuator/prometheus`).

## 3. Secret & Credential Rotation

- **JWT Secret (`JWT_SECRET`)**: generate `openssl rand -base64 48`, set via `flyctl secrets set JWT_SECRET=...` (restarts backend cleanly). *Impact*: existing access and refresh tokens invalidate immediately (users must sign in again).
- **DB Passwords (`DB_APP_PASSWORD` / `DB_MIGRATOR_PASSWORD`)**: update Postgres role password first during maintenance window (or dual-credential swap), update Fly secret, verify `/actuator/health` reports `UP`.

## 4. Rollback SOP

- **App rollback (no destructive DB migration)**:
  1. Re-deploy retained `N-1` SHA tag via `cd.yml` (`workflow_dispatch` -> `image_tag=<previous-sha>`) or `flyctl deploy --image ghcr.io/<org>/baiti-backend:<previous-sha>`.
  2. Verify `GET /actuator/health` and key journeys.
- **Schema rollback rule (`03_ARCHITECTURE.md §12`)**: Flyway migrations are forward-fix only (no `flyway undo`). If a migration corrupts state, stop app writes, restore pre-deploy dump (`BACKUP_RESTORE.md`), and roll back app image together.

## 5. Tenant Onboarding SOP

1. Insert tenant row (`id`, `name`, `slug`, `status = 'ACTIVE'`) into `tenants` using `baiti_migrator`.
2. Restart or wait for permission catalogue sync (`PermissionSyncRunner`) to seed the `42` permissions + `Admin`/`Manager`/`Guard`/`Resident` system roles for the new tenant.
3. Insert initial Admin user (`must_change_password = true`, BCrypt strength `12`) and deliver temporary password securely via encrypted channel.
4. Confirm tenant login at `https://<slug>.<APP_BASE_DOMAIN>/login` completes forced password rotation (`J1` onboarding).

## 6. Incident Severity Ladder

| Severity | Trigger | Initial Response SLA | Action |
| --- | --- | --- | --- |
| **SEV-1** | Tenant isolation breach (`baiti_rls_missing_context_total > 0`), total outage `> 2 min`, data loss | `15 min` | Immediate mitigation / halt traffic, rotate credentials or restore backup, RCA |
| **SEV-2** | Error rate `> 2%` for `5 min`, p95 `> 500 ms` for `15 min`, broken core journey (`J1`–`J4`) | `30 min` | Correlate via `X-Request-Id`, rollback `N-1` if caused by release |
| **SEV-3** | Non-critical feature defect, storage upload outage (`graceful degradation`), disk `> 80%` | `4 hours` | Triage logs/storage/metrics, schedule fix |
| **SEV-4** | Cosmetic UI issue, minor doc/alert tuning | Next business day | Track in backlog |

# P12 Maintenance module & Chrome E2E — 27 November 2026

Implemented the P12 Maintenance increment (`PACKET_12_maintenance.md`) on local
`igumi` following P11 (`2372a52`, `9290d7a`). Applied `tdd`, `springboot`,
`react-ui-patterns`, `ui-accessibility`, `frontend-design-aesthetics`, and
`ponytail` (`lite` mode) while preserving pre-existing uncommitted planning docs
and applied migrations.

## Changes

1. **System Events (`my.baiti.system`):**
   - Added `MaintenanceActivity` and `MaintenanceNotificationEvent` listeners to
     `TenantActivityWriter`.
2. **Backend Maintenance (`my.baiti.maintenance` & `backend/openapi.json`):**
   - Implemented pure `MaintenanceStateMachine.isAllowed(current, target, staffProgress)`
     (`PENDING -> APPROVED -> IN_PROGRESS -> COMPLETED`, `PENDING -> REJECTED`),
     `MaintenanceService`, `MaintenanceController` (`/api/maintenance-requests`,
     `/my`, `/{id}`, `/{id}/transition`), DTOs, `MaintenanceExceptionHandler`,
     and `MaintenancePage`.
   - Implemented semantic priority-descending (`URGENT > HIGH > MEDIUM > LOW`)
     then age-ascending default queue ordering via Criteria `CASE` expression
     and own-scope `404` isolation via `ResidentScopeGuard.requireActiveUnit`.
   - Classified all `5` Maintenance endpoints in `endpoint-access.csv` and
     exported updated `backend/openapi.json` (`46` paths).
3. **Frontend Maintenance (`frontend/src/maintenance/` & routes):**
   - Regenerated `src/api/types.gen.ts` from `backend/openapi.json`.
   - Added `MaintenanceBadges.tsx`, `MaintenanceTable.tsx`, `SubmitRequest.tsx`,
     `MyRequests.tsx`, `RequestQueue.tsx`, and `RequestDetail.tsx`, wired routes
     in `App.tsx`, `'maintenance'` error mapping (`errors.ts`), and i18n keys (`en.json`).
4. **Tests & Chrome E2E:**
   - Added `MaintenanceStateMachineTest` (`50` matrix cases) and `MaintenanceModuleIT` (`2` suites).
   - Added `frontend/tests/maintenance.test.tsx` (`2` tests) and Playwright
     Chrome spec `frontend/tests/browser/maintenance_flow.spec.ts`.

## Verification

See [2026-11-27_p12_maintenance.md](../06_TESTING_EVIDENCE/2026-11-27_p12_maintenance.md)
for backend (`301` unit/arch + `202` native integration tests), frontend (`26`
Vitest + static/build), and live Chrome E2E evidence.

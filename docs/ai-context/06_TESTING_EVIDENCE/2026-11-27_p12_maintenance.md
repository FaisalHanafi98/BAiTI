# P12 Maintenance verification — 27 November 2026

Verified on `igumi` in the canonical checkout after completing P12 Maintenance
backend, OpenAPI generation, frontend screens, and Chrome round-trip verification.

## Backend (`mvn -o spotless:apply verify` under Corretto `21.0.13`)

Executed against local PostgreSQL `16.15` (`127.0.0.1:55432`,
`test-settings-acceptance.json` -> `baiti_test_acceptance_20261029_d9a1d543`)
with separate `baiti_migrator` and `baiti_app` roles.

| Check | Result |
| --- | --- |
| Spotless (`spotless:check`) | Passed (`278` files clean). |
| Surefire unit & architecture suite | `301` run, `0` failures, `0` errors, `0` skips (including `MaintenanceStateMachineTest` `50` exhaustive matrix cases and `ArchitectureTest` `7` rules). |
| Failsafe integration suite | `202` run, `0` failures, `0` errors, `0` skips (including `MaintenanceModuleIT` `2`, `PermissionMatrixIT` covering all `5` P12 routes, `TenantIsolationIT` `8`, `PermissionSyncIT`). |
| JaCoCo | Analyzed `198` classes; `BUILD SUCCESS` in `02:55 min`. |
| OpenAPI export | `backend/openapi.json` exported (`46` paths). |

## Frontend & Chrome E2E (`frontend/`)

| Check | Result |
| --- | --- |
| `npm run generate:api` | Regenerated `src/api/types.gen.ts` via `openapi-typescript 7.13.0` (`exit 0`). |
| `npm run lint -- --max-warnings 0` | Passed (`0` errors, `0` warnings). |
| `npm run typecheck` | Passed (`tsc --noEmit`, `0` errors). |
| `npm test` | Passed (`7` files, `26` tests: `session` 5, `routes` 4, `people` 5, `people_p09` 4, `finance` 3, `complaints` 3, `maintenance` 2). |
| `npm run build` | Passed (`dist/assets/index-BrOpAUf1.js` `551.98 kB` / `163.53 kB` gzip; `dist/assets/index-APYj9CS_.css` `12.29 kB` / `3.57 kB` gzip). |
| `npx playwright test tests/browser/maintenance_flow.spec.ts` | Passed in Chrome (`11.6s` test, `15.9s` total) against live Spring Boot JAR (`127.0.0.1:18098`) + PG16: Admin created block/unit, resident user + resident (`OWNER`); Resident (`375x812`, `prefers-reduced-motion: reduce`) replaced password and raised `HIGH` request (`Pending`, overflow <= `1px`); Manager filtered queue by priority + block and moved `PENDING -> APPROVED -> IN_PROGRESS -> COMPLETED`; Resident verified `Completed`. Notification counts verified in PG (`1` Manager `PENDING`, `3` Resident transitions) and all synthetic `MNT4TEST*` DB rows cleaned up afterwards. |

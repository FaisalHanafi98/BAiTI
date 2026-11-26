# P11 Complaints & Journey J3 verification — 27 November 2026

Verified on `igumi` in the canonical checkout after completing P11 Complaints
backend, OpenAPI generation, frontend screens, and Journey J3.

## Backend (`mvn -o spotless:apply verify` under Corretto `21.0.13`)

Executed against local PostgreSQL `16.15` (`127.0.0.1:55432`,
`test-settings-acceptance.json` -> `baiti_test_acceptance_20261029_d9a1d543`)
with separate `baiti_migrator` and `baiti_app` roles.

| Check | Result |
| --- | --- |
| Spotless (`spotless:check`) | Passed (`263` files clean). |
| Surefire unit & architecture suite | `251` run, `0` failures, `0` errors, `0` skips (including `ComplaintStateMachineTest` `100` exhaustive matrix cases and `ArchitectureTest` `7` rules). |
| Failsafe integration suite | `200` run, `0` failures, `0` errors, `0` skips (including `ComplaintModuleIT` `3`, `PermissionMatrixIT` covering all `9` new P11 routes, `TenantIsolationIT` `8`, `PermissionSyncIT`). |
| JaCoCo | Analyzed `183` classes; `BUILD SUCCESS` in `02:34 min`. |
| OpenAPI export | `backend/openapi.json` exported (`42` paths). |

## Frontend & Chrome Journey J3 (`frontend/`)

| Check | Result |
| --- | --- |
| `npm run generate:api` | Regenerated `src/api/types.gen.ts` via `openapi-typescript 7.13.0` (`exit 0`). |
| `npm run lint -- --max-warnings 0` | Passed (`0` errors, `0` warnings). |
| `npm run typecheck` | Passed (`tsc --noEmit`, `0` errors). |
| `npm test` | Passed (`6` files, `24` tests: `session` 5, `routes` 4, `people` 5, `people_p09` 4, `finance` 3, `complaints` 3). |
| `npm run build` | Passed (`dist/assets/index-BbxBZkfr.js` `538.47 kB` / `161.84 kB` gzip; `dist/assets/index-APYj9CS_.css` `12.29 kB` / `3.57 kB` gzip). |
| `npx playwright test tests/browser/journey_j3.spec.ts` | Passed in Chrome (`21.3s` test, `25.5s` total) against live Spring Boot JAR (`127.0.0.1:18096`) + PG16: Admin created complaint category, block/unit, resident user + resident (`OWNER`); Resident (`375x812`, `prefers-reduced-motion: reduce`) replaced password, submitted complaint (`Open`, 1 trail entry, overflow <= `1px`); Manager filtered queue, moved `OPEN -> IN_PROGRESS -> RESOLVED` with mandatory note (3 trail entries); Resident confirmed `Closed` (4 trail entries). Notification counts verified in PG (`1` Manager `OPEN`, `3` Resident transitions) and all synthetic `J3TEST*` DB rows cleaned up afterwards. |

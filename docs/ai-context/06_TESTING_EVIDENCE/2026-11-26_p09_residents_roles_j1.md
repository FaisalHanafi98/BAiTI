# P09 residents, roles & Journey J1 verification — 26 November 2026

Verified on `igumi` in the canonical checkout after implementing the P09
residents, family members, automatic unit occupancy, and role-permission slices.

## Backend (`mvn -o verify` under Corretto `21.0.13`)

Executed against local PostgreSQL `16.15` (`127.0.0.1:55432`,
`test-settings-acceptance.json` -> `baiti_test_acceptance_20261029_d9a1d543`)
with separate `baiti_migrator` and `baiti_app` roles.

| Check | Result |
| --- | --- |
| Spotless (`spotless:check`) | Passed (`214` files clean). |
| Surefire unit & architecture suite | `151` run, `0` failures, `0` errors, `0` skips (ArchUnit cross-module & JPA lazy checks green). |
| Failsafe integration suite | `194` run, `0` failures, `0` errors, `0` skips (`RolePermissionsIT` 1, `ResidentAndFamilyIT` 3, `PermissionMatrixIT` 11 incl. all `15` new endpoints, `TenantIsolationIT` 8, `PeopleModuleIT` 11). |
| JaCoCo | Analyzed `136` classes; `BUILD SUCCESS` in `02:07 min`. |
| OpenAPI export | `backend/openapi.json` updated cleanly (`25` paths, zero missing prior paths). |

## Frontend & Chrome Journey J1 (`frontend/`)

| Check | Result |
| --- | --- |
| `npm run generate:api` | Regenerated `src/api/types.gen.ts` via `openapi-typescript 7.13.0`. |
| `npm run lint -- --max-warnings 0` | Passed (`0` errors, `0` warnings). |
| `npm run typecheck` | Passed (`tsc --noEmit`). |
| `npm test` | Passed (`4` files, `18` tests: `session` 5, `routes` 4, `people` 5, `people_p09` 4). |
| `npm run build` | Passed (`dist/assets/index-CXkrGMqY.js` `493.06 kB` / `154.14 kB` gzip; `dist/assets/index-CKDU_UQJ.css` `11.67 kB` / `3.45 kB` gzip). |
| `npx playwright test tests/browser/journey_j1.spec.ts` | Passed in Chrome (`17.9s` test, `20.4s` total) against live Spring Boot JAR + PG16: Admin created block/unit (`VACANT`), resident user, resident record (`OCCUPIED`); Resident completed first-use password change, verified unit in `My household`, added child, passed `375x812` + `prefers-reduced-motion: reduce` overflow check; Admin moved resident out -> unit returned `VACANT` and Resident sign-in rejected. All synthetic `J1-*` DB rows removed afterwards. |

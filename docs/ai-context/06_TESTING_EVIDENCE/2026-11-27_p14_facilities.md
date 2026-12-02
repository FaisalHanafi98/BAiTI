# Testing & Verification Evidence — 27 November 2026 (P14 Facilities Module)

## Backend (Corretto `21.0.13` + PostgreSQL `16.15` on `127.0.0.1:55432`)

| Check | Result |
| --- | --- |
| Spotless (`spotless:check`) | Passed (`307` files clean). |
| Targeted Surefire (`BookingStateMachineTest`, `ArchitectureTest`) | `72` run (`65` + `7`), `0` failures, `0` errors, `0` skips. |
| Targeted Failsafe (`FacilityModuleIT`, `BookingRaceIT`, `PermissionMatrixIT`, `TenantIsolationIT`) | `17` run (`2` + `1` + `6` + `8`), `0` failures, `0` errors, `0` skips. Proved parallel race yields `1` `201 PENDING` + `1` `409 SLOT_TAKEN`, `MAINTENANCE`/`CLOSED` blocks, own-scope isolation, booker pre-slot cancel, and cross-tenant `404` neutral responses. |
| OpenAPI export | `backend/openapi.json` exported (`55` paths). |

## Frontend & Chrome E2E (Node `24.22.1` + Live Spring Boot JAR + PG `16.15`)

| Check | Result |
| --- | --- |
| `npm run generate:api` | Regenerated `src/api/types.gen.ts` (`exit 0`). |
| `npm run lint -- --max-warnings 0` | Passed (`0` errors, `0` warnings). |
| `npm run typecheck` | Passed (`tsc --noEmit`). |
| `npm test` | Passed (`9` files, `31` tests including `3` in `tests/facilities.test.tsx`). |
| `npm run build` | Passed (`578.12 kB` JS / `168.45 kB` gzip). |
| `npx playwright test tests/browser/facilities_flow.spec.ts` | Passed in Chrome (`25.9s` test, `30.9s` total): Admin creates facility, Resident 1 (`375x812`, `reducedMotion: reduce`, overflow `<= 1px`) books slot `10:00-12:00`, Manager approves booking, Resident 2 receives `409` duplicate slot conflict alert, and Resident 1 confirms `Approved`. Synthetic `FAC4TEST*` tenant data cleaned up cleanly afterward. |

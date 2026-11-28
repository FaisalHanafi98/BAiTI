# Testing & Verification Evidence — 28 November 2026 (P17 Notification Centre & Scheduled Jobs)

## Backend (Corretto `21.0.13` + PostgreSQL `16.15` on `127.0.0.1:55432`)

| Check | Result |
| --- | --- |
| Spotless (`spotless:check`) | Passed (`357` files clean). |
| Full Surefire & Failsafe (`mvn -o -f backend/pom.xml spotless:check verify`) | Passed: `372` unit tests + `212` integration tests (`0` failures, `0` errors, `0` skips), JaCoCo analyzed `273` classes. Includes `NotificationChannelTest` (`1`), `NotificationCentreIT` (`1`), `OverdueJobIT` (`1`), `PermissionMatrixIT` (`6`), `TenantIsolationIT` (`8`), `ArchitectureTest` (`7`). |
| OpenAPI export | `backend/openapi.json` exported (`73` paths). |

## Frontend & Chrome E2E (Node `24.22.1` + Live Spring Boot JAR + PG `16.15`)

| Check | Result |
| --- | --- |
| `openapi-typescript` | Regenerated `src/api/types.gen.ts` (`73` paths). |
| `npx eslint . --max-warnings 0` | Passed (`0` errors, `0` warnings). |
| `npx tsc --noEmit` | Passed (`0` errors). |
| `npx vitest run` | Passed (`12` test files, `38` tests including `2` in `tests/notifications.test.tsx`). |
| `npx vite build` | Passed (`612.07 kB` JS / `174.89 kB` gzip). |
| `npx playwright test tests/browser/notifications_flow.spec.ts` | Passed in Chrome (`19.1s` test, `34.8s` total): Resident (`375x812`, `reducedMotion: reduce`, overflow `<= 1px`) verified bell unread count `2`, marked single read (`-> 1`) and bulk read (`-> 0`) in `/notifications`; Manager opened `/finance/arrears` and verified unit `P17E2E-10A`, `MYR 200.00`, `14 d`. Synthetic `P17E2E` fixture data cleaned up afterward. |

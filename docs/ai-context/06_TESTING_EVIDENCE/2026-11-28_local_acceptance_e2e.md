# Local Acceptance Chrome E2E Pass — 28 November 2026

Executed all `10` feature & journey Chrome Playwright specs sequentially (`workers: 1`) against a single live Spring Boot JAR (`baiti-backend-0.1.0-SNAPSHOT.jar`, Corretto `21.0.13`) connected to PostgreSQL `16.15` (`127.0.0.1:55432`) with Vite dev server (`localhost:5173`):

| # | Spec | Scope | Result |
| --- | --- | --- | --- |
| 1 | `tests/browser/community_flow.spec.ts` | P15 targeted announcements (`OWNERS` vs `TENANTS` visibility isolation) | Passed (`17.6s`) |
| 2 | `tests/browser/dashboard_roles.spec.ts` | P13 staff, resident (`RM 250.00`, `375x812`), and guard dashboards + `X-Request-Id` | Passed (`5.0s`) |
| 3 | `tests/browser/facilities_flow.spec.ts` | P14 facility creation, slot booking (`375x812`), approval, and `409 SLOT_TAKEN` conflict | Passed (`16.8s`) |
| 4 | `tests/browser/journey_j1.spec.ts` | J1 first-use admin login, block/unit, user, resident auto-occupancy, household (`375x812`), move-out | Passed (`11.3s`) |
| 5 | `tests/browser/journey_j2.spec.ts` | J2 bill issue, `my-bills`, multipart payment with proof, receipt download | Passed (`11.3s`) |
| 6 | `tests/browser/journey_j3.spec.ts` | J3 complaint submission (`375x812`), triage & resolution note, resident close confirmation | Passed (`12.9s`) |
| 7 | `tests/browser/maintenance_flow.spec.ts` | P12 maintenance request (`375x812`), approve/start/complete, resident completion confirmation | Passed (`11.8s`) |
| 8 | `tests/browser/notifications_flow.spec.ts` | P17 unread bell (`2 -> 1 -> 0` on `375x812`), `/notifications`, and `/finance/arrears` (`MYR 200.00`, `14 d`) | Passed (`4.0s`) |
| 9 | `tests/browser/people.spec.ts` | P09 user creation (`temporary password`), role change, deactivation, and `403` guard | Passed (`9.6s`) |
| 10 | `tests/browser/visitors_j4.spec.ts` | P16 J4 resident pre-registration (`375x812`), 8-char code check-in, check-out, history verification | Passed (`4.6s`) |

**Total**: `10 passed (2.0m)` (`0` failures, `0` skipped). Note: `tests/browser/community.spec.ts` (multi-tenant `baiti-dev-rumbia` / `baiti-dev-kenari` baseline smoke) was excluded from this single-tenant fixture pass. All synthetic acceptance rows were cleaned from `baiti-foundation-a` afterward.

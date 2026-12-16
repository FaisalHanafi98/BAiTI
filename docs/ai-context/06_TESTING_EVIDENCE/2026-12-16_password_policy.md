# Password policy and local dev verification — 16 December 2026

## Environment

- Canonical checkout `baiti` on `igumi` at `ab027a0` with prior uncommitted work.
- Local private PostgreSQL 16.15 cluster on `127.0.0.1:55432`.
- Created local-only dev database `baiti_dev_local` (owned by `baiti_migrator`,
  marked `baiti-dev:<UUID>`). Flyway applied V1–V33; the dev seeder created
  `baiti-dev-rumbia` and `baiti-dev-kenari`.
- Backend running with Java 21 (Corretto 21.0.13). Frontend running on Vite.

## Password policy change

New chosen passwords must be 8–72 characters (at most 72 UTF-8 bytes), contain
uppercase, lowercase, a digit and a symbol, and contain no whitespace. Enforced
in `my.baiti.common.PasswordPolicy`, the first-use password change endpoint,
tenant onboarding registration, and the frontend first-use password form.

## Commands and results

| Check | Result |
|---|---|
| `npm run typecheck` (frontend) | Passed |
| `npm test -- tests/routes.test.tsx` | 5 tests passed, including 8-character complexity acceptance/rejection |
| `npm run generate:api` | Generated types unchanged; matched `backend/openapi.json` |
| `npm run lint` | Passed |
| `./tools/testing/Invoke-NativeTests.ps1 -IntegrationTests AuthenticationFlowIT,PlatformAuthIT` | 372 unit/architecture + 23 integration tests passed, 0 failures/errors/skips |
| Live dev login through Vite proxy (`baiti-dev-rumbia`) | HTTP 200, Admin |
| Live dev login through Vite proxy (`baiti-dev-kenari`) | HTTP 200, Admin |
| Live weak 7-character replacement on `baiti-dev-kenari` | HTTP 400; password unchanged |

## Notes

- Browser E2E, full integration suite, and full frontend build were not rerun.
- The earlier Kenari sign-in error was a credential pairing/auth attempt against
  the wrong tenant email; both documented community-code/email pairs were
  verified against the live backend.

# Local dev boot and password policy — 16 December 2026

## Local run setup

- Started the private PostgreSQL 16.15 cluster on `127.0.0.1:55432`.
- Created local-only dev database `baiti_dev_local` with owner
  `baiti_migrator`, a dev database marker comment, and `baiti_app` access.
- Applied Flyway V1–V33 on first backend boot.
- Added a synthetic active platform operator and enabled the dev seed; the
  seeder created `baiti-dev-rumbia` and `baiti-dev-kenari`.
- Added ignored `.vscode/` local helper scripts and tasks:
  `BAiTI: Start PostgreSQL`, `BAiTI: Backend (dev)`, `BAiTI: Frontend (Vite)`.
- Verified backend health `UP` and frontend HTTP 200.

## Password policy

Reduced the minimum chosen password length from 12 to 8 characters and added
complexity requirements: uppercase, lowercase, digit and symbol, with no
whitespace, capped at 72 UTF-8 bytes. Applied consistently to:

- backend `PasswordPolicy`, first-use password change, tenant registration;
- frontend first-use Zod schema and English validation copy;
- OpenAPI snapshot (`minLength` 8);
- tests and dev seed documentation.

## Verification

Focused backend tests passed: 372 unit/architecture and 23 integration tests
(`AuthenticationFlowIT`, `PlatformAuthIT`). Frontend typecheck, focused Vitest
test (5 passed), OpenAPI generation parity and lint passed. Live dev login
works for both seeded communities; a 7-character replacement was rejected with
HTTP 400. See
[testing evidence](../06_TESTING_EVIDENCE/2026-12-16_password_policy.md).

## Not run

Full backend integration suite, full frontend Vitest/build, and Playwright
Chrome E2E were not rerun. No commit or push was performed.

# Testing Evidence — Chrome Acceptance E2E & Visual Polish (20 December 2026)

Environment: local Windows workstation (`2026-12-20`), PostgreSQL 16.15 (`127.0.0.1:55432`, `baiti_test_f0`), Spring Boot `test` profile (`127.0.0.1:18080`, `RATE_LIMIT_LOGIN_PER_MINUTE=100`), Chrome via Playwright `1.55.0` (`workers: 1`), after all final source edits.

| Check | Command / Scope | Outcome | Notes |
|---|---|---|---|
| ESLint | `npm.cmd run lint` | Passed | 0 errors, 0 warnings across `src/` and `tests/` |
| TypeScript | `npm.cmd run typecheck` | Passed | `tsc --noEmit` exited 0 |
| Vitest unit/route suite | `npm.cmd test` | Passed | 17 files, 63 tests passed in 16.97s, 0 skips (includes new signed-in `/login` and `/password` redirect test and full `Guard` permission shell test in `tests/shell_auth.test.tsx`, plus `asyncUtilTimeout: 3500` in `tests/setup.ts`) |
| OpenAPI parity | `npm.cmd run generate:api` | Passed | `git diff --name-only frontend/src/api/types.gen.ts` empty |
| Vite production build | `npm.cmd run build` | Passed | Built in 6.57s; main JS `614.56 kB` (`201.61 kB` gzip across 27 lazy route chunks), CSS `32.15 kB` (`9.20 kB` gzip) |
| Chrome E2E — Batch A | `journey_j1.spec.ts` (15.3s), `journey_j2.spec.ts` (12.7s), `journey_j3.spec.ts` (12.7s), `people.spec.ts` (12.0s) | Passed (4/4) | Seeded cleanly inside `baiti-foundation-a` (5 initial users, below `Users` page size 20), 57.1s batch duration |
| Chrome E2E — Batch B | `community_flow.spec.ts` (8.6s), `dashboard_roles.spec.ts` (4.5s), `facilities_flow.spec.ts` (18.2s), `maintenance_flow.spec.ts` (12.3s), `notifications_flow.spec.ts` (3.5s), `visitors_j4.spec.ts` (4.1s) | Passed (6/6) | Seeded cleanly inside `baiti-foundation-a` after tenant wipe (15 initial users), 55.7s batch duration |
| `tests/browser/community.spec.ts` | Dev `baiti-dev-rumbia` first-use login | Excluded (Not run) | Targets stateful seeded dev password already rotated on 16 December; consistent with prior local E2E runs (`2026-11-28`) |
| Visual screenshot audit | 12 Chrome desktop (`1280x800`) & mobile (`375x812`) captures | Passed | Verified auth, 8-char complexity checklist, staff console dashboard (`EN` & `BM`), slide-over drawers, grouped roles, community feed, guard kiosk (`[data-surface="guard"]`), resident mobile bottom bar + `"More"` drawer + dark-forest visitor pass, and desktop 4-column facility slot grid |
| Dev stack verification | PostgreSQL `55432` + backend `8080` + Vite `5173` | Online (`UP` / HTTP `200`) | PostgreSQL listening (`127.0.0.1:55432`); `http://127.0.0.1:8080/actuator/health` returned HTTP `200` (`status: "UP"`); `http://localhost:5173/` returned HTTP `200` and proxied `/api` requests to backend |

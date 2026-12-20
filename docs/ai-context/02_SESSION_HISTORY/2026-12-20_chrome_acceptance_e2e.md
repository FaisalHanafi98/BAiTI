# Session History — Chrome Acceptance E2E & Visual Polish (20 December 2026)

## Scope

Verified all ten synthetic-tenant Chrome Playwright acceptance specs and captured visual screenshots across desktop (`1280x800`) and mobile (`375x812`) viewports against a live PostgreSQL 16 (`baiti_test_f0`) + Spring Boot (`test` profile) stack, resolving post-Wave 5 runtime/visual issues caught during browser inspection.

## Key Findings & Fixes

- **Post-login routing redirect (`frontend/src/App.tsx`)**:
  - Live `dashboard_roles.spec.ts` and `journey_j1.spec.ts` runs showed that after Wave 2 replaced the catch-all route with `<NotFoundPage />`, transitioning from signed-out `/login` or `/password` into a signed-in session rendered the 404 screen instead of `/dashboard`. Added `<Navigate to="/dashboard" replace />` routes for `/login` and `/password` inside the signed-in router branch and added regression coverage in `frontend/tests/shell_auth.test.tsx`.
- **Guard gatehouse surface classification (`frontend/src/shell/navigation.ts`)**:
  - Visual screenshot verification against seeded database permissions (`DefaultRoleGrants`) showed real `Guard` roles carry `RESIDENT_READ_ALL` for walk-in host lookup, which previously misclassified guards into the staff `console` sidebar. Removed `RESIDENT_READ_ALL` from `hasConsoleCapability` (retaining `RESIDENT_MANAGE`), restoring the high-contrast `[data-surface="guard"]` gatehouse surface for real guard accounts, and updated `frontend/tests/shell_auth.test.tsx` to include full `Guard` read permissions.
- **Desktop header wrapping, container width & booking grid (`frontend/src/styles.css`, `frontend/src/facilities/BookFacilityPage.tsx`)**:
  - Added `width: 100%` to `.content` so flex/grid main columns do not shrink-wrap narrow cards (fixing `GuardConsolePage` panel wrapping).
  - Increased selector specificity on `.header .bt-guard-nav` and `.header .bt-resident-desktop-nav` (`flex: 1 0 100%`, `order: 3`) with compact desktop nav sizing so resident and guard navigation spans cleanly across Row 2 instead of squeezing beside utility actions; kept mobile `<=767px` `.bt-shell-resident .header .bt-resident-desktop-nav { display: none }`.
  - Added `.bt-book-form` (`max-width: 56rem`) so desktop facility time-slot cards display in a multi-column grid.
- **Vitest lazy-route stability (`frontend/tests/setup.ts`)**:
  - Set `@testing-library/react` `configure({ asyncUtilTimeout: 3500 })` after observing transient `1000ms` timeout failures when cold `React.lazy()` dynamic imports resolved slowly under parallel Vitest worker load.

## Scope Notes

- `frontend/tests/browser/community.spec.ts` targets the stateful `baiti-dev-rumbia` first-use password account (`BaitiDev-Password-2026` already rotated during 16 December manual verification) and remains excluded from the clean synthetic-tenant acceptance batch, consistent with [2026-11-28_local_acceptance_e2e.md](../06_TESTING_EVIDENCE/2026-11-28_local_acceptance_e2e.md).

## Outcome

Following the final CSS/TS edit, ESLint (`0` errors/warnings), TypeScript (`tsc --noEmit`), Vitest (`17` files, `63/63` tests), OpenAPI sync (`0` diff), Vite production build (`201.61 kB` gzip initial JS), and all 10 synthetic-tenant Playwright Chrome acceptance specs (`4 passed` Batch A + `6 passed` Batch B) passed locally. Standard dev servers (PostgreSQL `55432`, Spring Boot `dev` on `8080`, Vite on `5173`) were brought online for owner review prior to committing or pushing.

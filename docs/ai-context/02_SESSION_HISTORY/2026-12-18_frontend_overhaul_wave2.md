# Session History — Frontend Overhaul Wave 2 (18 December 2026)

## Scope

Wave 2 replaced the flat signed-in header bar with a three-surface adaptive shell, introduced `React.lazy` code-splitting for all feature pages, added a neutral 404 screen inside the shell, and upgraded the login and forced password-change screens.

## Key Changes

- **`frontend/src/shell/navigation.ts` & `frontend/src/shell/AppShell.tsx`**:
  - `detectSurface(can)` maps permissions to `console`, `guard`, or `resident`.
  - Staff Console renders a `16.5rem` left grouped sidebar on desktop (`>=960px`), sticky top bar with community slug, user badge, notifications, and sign-out, plus a mobile menu drawer below `960px`.
  - Resident surface renders horizontal links on desktop and a fixed bottom tab bar (`Overview`, `My bills`, `My complaints`, `More`) below `768px` backed by `SlideOverDrawer`.
  - Guard surface sets `data-surface="guard"` with high-contrast `3.5rem` (`56px`) navigation targets.
- **`frontend/src/App.tsx` & `frontend/src/shell/NotFoundPage.tsx`**:
  - Lazy-loaded 27 feature components with `<Suspense>` skeleton fallback; kept `Login`, `Password`, and `Dashboard` eager.
  - Added `<NotFoundPage />` on signed-in fallback `*`.
- **`frontend/src/auth/Forms.tsx`**:
  - Added BAiTI emblem header, Tier 1 entrance transition on `auth-card`, accessible password show/hide toggles (`type="button"`, `className="secondary"`), and a live five-rule complexity checklist on `Password`.
- **Tests & E2E selectors**:
  - Added `frontend/tests/shell_auth.test.tsx` (5 tests covering surfaces, 404 route, visibility toggle, and password checklist).
  - Updated 3 synchronous route assertions (`community.test.tsx`, `maintenance.test.tsx`, `visitors.test.tsx`) to await `findByRole` across the lazy boundary.
  - Updated 4 `375x812` mobile steps in `community_flow.spec.ts`, `facilities_flow.spec.ts`, `maintenance_flow.spec.ts`, and `visitors_j4.spec.ts` to open the mobile `More` drawer for secondary resident links.

## Outcome

Local `lint`, `typecheck`, `test`, `generate:api`, and `build` all pass cleanly. Live Playwright execution against running backend/Vite servers remains deferred until target boot.

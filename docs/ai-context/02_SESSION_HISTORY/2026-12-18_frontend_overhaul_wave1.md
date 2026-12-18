# Frontend overhaul Wave 1 — 18 December 2026

## Session goal

Inspect the implemented P00–P17 frontend codebase, deliver a ground-truth UI/UX
audit and 5-wave revamp blueprint, and execute Wave 1 (design tokens, font &
motion foundation, UI primitives, and core CSS/i18n/money bug fixes) under the
owner's locked decisions.

## Starting state

- Canonical checkout on `igumi` at `a7b282f` (clean tree).
- Local PostgreSQL 16.15 listening on `127.0.0.1:55432`; Vite and Spring Boot
  dev servers offline.

## Changes made (uncommitted)

- **Packages (`frontend/package.json`, `package-lock.json`)**: added `motion`
  (`15.0.3`) and `@fontsource-variable/plus-jakarta-sans` (`5.3.1`).
- **Tokens, CSS, font & motion**:
  - `frontend/index.html` (`theme-color` `#F7F7F5`) and `frontend/src/main.tsx`
    (imports `@fontsource-variable/plus-jakarta-sans`).
  - `frontend/src/theme/tokens.ts` and `frontend/src/styles.css` (Tailwind v4
    `@theme` + `:root` semantic Warm Stone `#F7F7F5`, Crisp White `#FFFFFF`,
    Deep Pandan Green `#1D5B43`, Charcoal `#141715`, Digital Pass `#142B22`,
    semantic `neutral`/`info`/`positive`/`warning`/`danger`, dialog/drawer/skeleton/empty-state
    styles, reduced-motion media fallbacks).
  - `frontend/src/components/motion/MotionProvider.tsx` (`LazyMotion`
    `domAnimation` + `MotionConfig reducedMotion="user"`) mounted in `App.tsx`
    alongside `ErrorBoundary`.
- **Utilities & UI primitives**:
  - `frontend/src/lib/dates.ts` (`Asia/Kuala_Lumpur` date/time formatters and
    dynamic billing-month helpers).
  - `frontend/src/finance/money.ts` (`DECIMAL_AMOUNT_PATTERN`, currency-aware
    `formatMoney` without float rounding).
  - `frontend/src/components/ui/` (`Callout`, `Collection` [`DataTable` + `CardList`],
    `Dialog` [`ConfirmDialog` + `SlideOverDrawer`], `EmptyState`, `ErrorBoundary`,
    `FormField`, `Icons`, `MoneyText`/`MoneyInput`, `PageHeader`, `Pagination`,
    `Skeleton`, `StatusBadge`, `SurfaceCard`, `index.ts`).
- **Fixes across existing screens**:
  - `frontend/src/i18n/en.json` (`460` keys total; added `deleting` and primitive UI keys).
  - `frontend/src/finance/ArrearsPage.tsx` (replaced `.panel`/`.muted` and
    `Number(...).toFixed(2)` with `SurfaceCard`, `DataTable`, `MoneyText`, and `Pagination`).
  - `frontend/src/system/NotificationsPage.tsx` (replaced `.panel`/`.checkbox`/`.muted`
    with `SurfaceCard`, `PageHeader`, `label.row`, `DataTable`, and `formatDateTime`).
  - Replaced missing `pageOf`, `delete`, and cross-module `facilities.edit` keys and
    wrapped bare `<table>` tags in `.table-wrap` across `FeedPage.tsx`, `EventsPage.tsx`,
    `ManageEventsPage.tsx`, `FacilitiesPage.tsx`, `MyBookingsPage.tsx`,
    `BookingApprovalsPage.tsx`, `GuardConsolePage.tsx`, and `MyVisitorsPage.tsx`.
- **Tests**: added `frontend/tests/foundation.test.tsx` (6 tests) and expanded
  `notifications.test.tsx` and `community.test.tsx`.

## Verification

- `npm.cmd run lint`: passed (`0` errors, `0` warnings).
- `npm.cmd run typecheck`: passed.
- `npm.cmd run generate:api`: matched `backend/openapi.json` (`0` diff).
- `npx.cmd vitest run --pool=forks`: `13` test files, `45` tests passed (`0` failures, `0` skips).
- `npm.cmd run build`: passed (`7.93s`; `704.54 kB` / `210.62 kB` gzip JS; `21.18 kB` / `7.25 kB` gzip CSS).
- Chrome Playwright E2E suite (`11` specs) was not run in Wave 1 (no live servers running).

## Next step

Pause for owner review of Wave 1 before starting Wave 2 (three-surface shell,
`React.lazy` route splitting, and auth/onboarding overhaul).

# Frontend Wave 1 verification — 18 December 2026

## Scope

Wave 1 foundation changes on `igumi` (`a7b282f` + uncommitted Wave 1 files):
design tokens, self-hosted Plus Jakarta Sans variable font, `MotionProvider`,
`src/lib/dates.ts`, `src/finance/money.ts`, `src/components/ui/*`, `en.json`
repairs, and fixes in `ArrearsPage.tsx`, `NotificationsPage.tsx`, `FeedPage.tsx`,
`EventsPage.tsx`, `ManageEventsPage.tsx`, `FacilitiesPage.tsx`, `MyBookingsPage.tsx`,
`BookingApprovalsPage.tsx`, `GuardConsolePage.tsx`, and `MyVisitorsPage.tsx`.

## Commands and observed results

| Check | Outcome | Notes |
| --- | --- | --- |
| `npm.cmd run lint` | Passed (`0` errors, `0` warnings) | Enforces `i18next/no-literal-string` across `src/` and `tests/` |
| `npm.cmd run typecheck` | Passed | `tsc --noEmit` |
| `npm.cmd run generate:api` | Passed (`0` diff) | Matches `backend/openapi.json` (`openapi-typescript 7.13.0`) |
| `npm.cmd test` | Passed (`13` files, `45` tests, `18.09s`) | `0` failures, `0` skips (includes 6 new tests in `tests/foundation.test.tsx`) |
| `npm.cmd run build` | Passed (`7.93s`) | `dist/assets/index-DqQehZek.js` `704.54 kB` (`210.62 kB` gz), CSS `21.18 kB` (`7.25 kB` gz), 3 `.woff2` subsets |
| i18n static key scan | Passed (`460` keys, `0` missing) | Verified all static `t('...')` calls in `frontend/src` resolve in `en.json` |
| Table `.table-wrap` scan | Passed (`21/21` inline + `DataTable`) | Zero bare `<table>` elements remaining |

## Not run in this wave

- Chrome Playwright E2E specs (`tests/browser/*.spec.ts`): live Vite and Spring
  Boot servers were not started during Wave 1.

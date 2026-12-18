# Session History — Frontend Overhaul Wave 3 (18 December 2026)

## Scope

Wave 3 upgraded BAiTI's Tier 1 expressive surfaces (Dashboard, Community, Visitors, and Facility Slot Booking) under the `<MotionConfig reducedMotion="user">` contract.

## Key Changes

- **`frontend/src/dashboard/Dashboard.tsx`**:
  - Added staggered Tier 1 entrance reveals, actionable KPI card links gated by `browserSession.can(...)`, `MoneyText` balance rendering, `Asia/Kuala_Lumpur` activity timestamps via `formatDateTime`, and `Skeleton`/`EmptyState` handling.
- **`frontend/src/community/{FeedPage,EventsPage,ComposeAnnouncementPage}.tsx`**:
  - Separated header/filter `SurfaceCard` from staggered `.bt-announcement-card` articles, added `ConfirmDialog` delete verification on `FeedPage`, moved `EventsPage` onto responsive event cards (`.bt-events-grid`), and standardized `ComposeAnnouncementPage` on `FormField` + `Callout`.
- **`frontend/src/visitors/{PreRegisterPage,MyVisitorsPage}.tsx`**:
  - Built the dark forest `#142B22` single-use gate entry pass (`bt-visitor-pass`) with monospace approval code, clipboard copy feedback, and preserved `role="status"` + `<strong>` DOM contract; wired `prePage`/`visitPage` `<Pagination>` on `MyVisitorsPage`.
- **`frontend/src/facilities/BookFacilityPage.tsx`**:
  - Added clickable `.bt-slot-grid` booking tiles synced two-ways with the `Time slot` `<select>`.
- **Tests**:
  - Added `frontend/tests/tier1_surfaces.test.tsx` (4 tests covering KPI navigation links, Feed delete confirmation, visitor pass copy + MyVisitors pagination, and facility slot sync).

## Outcome

ESLint, TypeScript, OpenAPI sync, Vitest (`54/54`), and Vite build all pass locally. Live Playwright E2E awaits target servers.

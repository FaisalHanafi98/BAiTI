# Session History — Frontend Overhaul Wave 5 (18 December 2026)

## Scope

Wave 5 completed the final wave of BAiTI's five-wave frontend recalibration: Operations (`Complaints`, `Maintenance`, `ManageEvents`, bookings), Guard gatehouse kiosk ergonomics, full Bahasa Melayu (`ms.json`) parity, and the live EN/BM switcher.

## Key Changes

- **Bahasa Melayu i18n & switcher (`frontend/src/i18n/{ms.json,en.json,index.ts}`, `frontend/src/components/LanguageSwitcher.tsx`, `AppShell.tsx`, `auth/Forms.tsx`)**:
  - Added complete `ms.json` matching every leaf key and interpolation placeholder in `en.json`.
  - Wired `<LanguageSwitcher />` across auth headers and all three signed-in shell topbars, persisting `'en'` / `'ms'` under `baiti.lang` (default `'en'`) and updating `<html lang>`.
- **Guard gatehouse ergonomics (`frontend/src/visitors/{GuardConsolePage,WalkInForm}.tsx`)**:
  - Replaced inline flex styles with responsive `.bt-guard-forms-grid` panels, added accessible `FormField` error descriptions (`approvalCode`, `residentId`, `name`), introduced `>=56px` `.bt-guard-action` buttons, and formatted gate timestamps in `Asia/Kuala_Lumpur`.
- **Operations overhaul (`frontend/src/complaints/*`, `frontend/src/maintenance/*`, `frontend/src/community/ManageEventsPage.tsx`, `frontend/src/facilities/{MyBookingsPage,BookingApprovalsPage}.tsx`)**:
  - Moved `ComplaintCategories` and `ManageEventsPage` editors/deletes into `SlideOverDrawer` and `ConfirmDialog`, converted `ComplaintTable`, `MaintenanceTable`, and `MyBookingsPage` to responsive `< 640px` stacked cards (`bt-responsive-cards`) while preserving semantic `<tr>` hooks, and standardized all detail/submit/queue views on `SurfaceCard`, `PageHeader`, `FormField`, `Callout`, `Skeleton`, `EmptyState`, and `Pagination`.
- **Tests**:
  - Added `frontend/tests/tier2_ops_i18n.test.tsx` (3 tests verifying 100% EN/BM key + placeholder parity and live switching, Guard accessible validation + action targets, and `ComplaintCategories` / `ManageEventsPage` drawer + dialog flows).

## Outcome

All 17 Vitest suites (`62/62` tests), ESLint, TypeScript, OpenAPI sync check, and Vite production build (`201.61 kB` gzip initial JS) pass locally. All five waves are committed on `igumi` for owner review prior to any remote push or live Chrome E2E run against running backend/Vite servers.

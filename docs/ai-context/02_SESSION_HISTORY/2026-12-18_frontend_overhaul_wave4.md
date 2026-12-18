# Session History — Frontend Overhaul Wave 4 (18 December 2026)

## Scope

Wave 4 overhauled BAiTI's Tier 2 high-velocity staff and resident CRUD workspaces across Property, People, Finance, and Facilities using accessible drawers, confirmation dialogs, dynamic date defaults, and tabular currency inputs.

## Key Changes

- **`frontend/src/components/ui/Dialog.tsx`**:
  - Added topmost-modal tracking (`openPanelStack`) so nested dialogs inside drawers intercept Escape safely; removed exit animation lag for snappy Tier 2 dismissal and synchronous focus return.
- **`frontend/src/property/{Property,Editors}.tsx` & `frontend/src/facilities/FacilitiesPage.tsx`**:
  - Moved `BlockEditor`, `UnitEditor`, and `FacilityEditor` into `SlideOverDrawer` while preserving `<form className="editor">` E2E hooks and Guard single-column `Unit number` view; migrated deletes to focus-trapped `ConfirmDialog` (replacing the untrapped `FacilitiesPage` `role="dialog"` div and `Property` inline section).
- **`frontend/src/people/{Users,Roles,Residents,FamilyMembers,Household}.tsx`**:
  - Added client search bars on `Users` and `Residents`, grouped permissions by `perm.module` in `Roles`, migrated user/role/resident/family forms to `SlideOverDrawer` and deactivation/move-out/delete prompts to `ConfirmDialog`, and kept one-time temporary password safeguards intact.
- **`frontend/src/finance/{Bills,MyBills,PaymentMethods}.tsx`**:
  - Replaced hardcoded `'2026-11'` / `'2026-11-15'` defaults with `currentBillingMonth()` / `defaultDueDate()`, unified on `MoneyInput` / `MoneyText`, moved billing/payment/cancellation panels into `SlideOverDrawer`, added search on `Bills`, moved `PaymentMethods` deletion into `ConfirmDialog`, and added `.bt-responsive-cards` mobile layout to `MyBills`.
- **Tests**:
  - Added `frontend/tests/tier2_workspaces.test.tsx` (5 tests covering Property drawer/confirm, grouped Roles permissions, dynamic Bill defaults/MoneyInput/search, Users search/ConfirmDialog, Facilities ConfirmDialog) and updated `routes.test.tsx` delete confirmation role assertion from `region` to `dialog`.

## Outcome

ESLint, TypeScript, OpenAPI parity, Vitest (`59/59`), and Vite build (`195.84 kB` gzip initial chunk) all pass cleanly.

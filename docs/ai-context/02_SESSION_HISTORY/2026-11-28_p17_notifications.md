# Session Record — 28 November 2026 (P17 Notification Centre & Scheduled Jobs)

## Scope Delivered

1. **Backend (`my.baiti.system`, `my.baiti.system.channel`, `my.baiti.system.jobs`, `my.baiti.finance`, `backend/openapi.json`) — commit `9bccac4`:**
   - `NotificationChannel`, `NotificationMessage`, `LogOnlyEmailChannel`, and channel dispatch wired into `TenantActivityWriter`.
   - `NotificationController` & `NotificationService`: `GET /api/notifications` (`unreadOnly` filter + pagination), `GET /api/notifications/unread-count`, `POST /api/notifications/{id}/read`, `POST /api/notifications/read-all` with own-scope `403` and cross-tenant `404`.
   - `ScheduledJobConfig` & `OverdueBillsJob` (replaced old `config/SchedulingConfig.java`): nightly active-tenant iteration via `TenantScopeRunner`, `BillService.markOverdueForCurrentTenant`, `FinanceAudit.record` nullable user handling for background scheduler threads, and `FinanceActivity.Action.BILL_OVERDUE`.
   - `BillController#listArrears` (`GET /api/bills/arrears`) returning `FinancePage<ArrearsEntryResponse>` (`BILL_READ_ALL`).
   - Exported `backend/openapi.json` (`73` paths).
2. **Frontend (`frontend/src/components/NotificationBell.tsx`, `frontend/src/system/NotificationsPage.tsx`, `frontend/src/finance/ArrearsPage.tsx`) & Chrome E2E:**
   - Added default `/api/notifications/unread-count` handler in `tests/server.ts` and regenerated `src/api/types.gen.ts`.
   - Implemented `NotificationBell.tsx` (`NOTIFICATION_READ_OWN`, 30s polling interval, loading suppression to avoid zero flash), `NotificationsPage.tsx` (`unreadOnly` toggle, `Mark read`, `Mark all read`, cache invalidation for `['notifications']` and `['dashboard']`), and `ArrearsPage.tsx` (`BILL_READ_ALL`, arrears table with balance & days overdue).
   - Wired `'notifications'` error context in `src/api/errors.ts`, `notifications` / `arrearsView` strings in `src/i18n/en.json`, and nav links / header bell / routes in `src/App.tsx`.
   - Added Vitest tests in `tests/notifications.test.tsx` (`2` tests) and Playwright Chrome spec `tests/browser/notifications_flow.spec.ts`.

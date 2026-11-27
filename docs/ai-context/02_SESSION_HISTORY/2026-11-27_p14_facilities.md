# Session Record — 27 November 2026 (P14 Facilities Module)

## Scope Delivered

1. **Backend (`my.baiti.facilities`, `my.baiti.system`, `backend/openapi.json`) — commit `0a6a1fa`:**
   - `FacilityController` (`/api/facilities`, `/api/facilities/{id}`, `/api/facilities/{id}/slots`) with `FACILITY_READ` / `FACILITY_MANAGE`, duplicate-name `409`, and referenced-booking delete protection (`409`).
   - `BookingController` & `BookingService` (`/api/facility-bookings`, `/api/facility-bookings/my`, `/{id}`, `/{id}/approval`, `/{id}/cancel`):
     - Partial-unique-index (`uq_facility_bookings_slot`) collision handling returning `409 SLOT_TAKEN` without pre-check-only locking.
     - Facility status `MAINTENANCE` / `CLOSED` blocks new bookings (`409`) while preserving booking history.
     - Approval workflow (`PENDING -> APPROVED | REJECTED`) recording `approved_by` on `APPROVED`, emitting `FacilityNotificationEvent` to the booker and `FacilityActivity` audit logs.
     - Booker-only cancellation (`PENDING | APPROVED -> CANCELLED`) restricted to strictly before slot start (`BookingSlotSchedule`, `Asia/Kuala_Lumpur`).
   - Registered 12 new endpoints in `endpoint-access.csv` and exported `backend/openapi.json` (`55` paths).
2. **Frontend (`frontend/src/facilities/`) & Verification:**
   - Regenerated `src/api/types.gen.ts`.
   - Implemented `FacilityBadges.tsx`, `FacilitiesPage.tsx`, `BookFacilityPage.tsx`, `MyBookingsPage.tsx`, `BookingApprovalsPage.tsx`, error mapping in `src/api/errors.ts`, `en.json` keys, and routes/nav links in `src/App.tsx`.
   - Added `frontend/tests/facilities.test.tsx` (`3` tests) and Playwright Chrome spec `frontend/tests/browser/facilities_flow.spec.ts`.

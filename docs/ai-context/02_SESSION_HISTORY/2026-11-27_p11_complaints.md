# P11 Complaints module & Journey J3 — 27 November 2026

Implemented the P11 Complaints increment (`PACKET_11_complaints.md`) on local
`igumi` following P10 (`edb05e8`, `094cc00`). Applied `tdd`, `springboot`,
`react-ui-patterns`, `ui-accessibility`, `frontend-design-aesthetics`, and
`ponytail` (`lite` mode) while preserving pre-existing uncommitted planning docs
and applied migrations.

## Changes

1. **Cross-module Service & System Events (`my.baiti.people`, `my.baiti.property`, `my.baiti.system`):**
   - Exposed `UserAdminService.requireUser`, `UserAdminService.activeUserIdsByRole`
     (backed by `UserRepository.findActiveUserIdsByRoleName`), `ResidentService.requireActiveResidentForUser`,
     `ResidentService.allResidentIdsForUser`, `ResidentService.ownsResident`, and
     `UnitService.requireBlockExists` without breaking ArchUnit repository isolation.
   - Added `ComplaintActivity` and `ComplaintNotificationEvent` plus shared
     helpers in `TenantActivityWriter`.
2. **Backend Complaints (`my.baiti.complaints` & `backend/openapi.json`):**
   - Implemented pure `ComplaintStateMachine.isAllowed(current, target, staffProgress, isOwner)`
     matching `02_SYSTEM_ANALYSIS.md §4.4`, `ComplaintCategoryService`/`ComplaintCategoryController`
     (`/api/complaint-categories`), `ComplaintService`/`ComplaintController` (`/api/complaints`,
     `/my`, `/{id}`, `/{id}/updates`), DTOs (keeping `attachmentKey` ready for v1.x),
     `ComplaintExceptionHandler`, and `ComplaintPage`.
   - Classified all `9` Complaints endpoints in `endpoint-access.csv` and exported
     updated `backend/openapi.json` (`42` paths).
3. **Frontend Complaints (`frontend/src/complaints/` & routes):**
   - Regenerated `src/api/types.gen.ts` from `backend/openapi.json`.
   - Added `ComplaintCategories.tsx`, `SubmitComplaint.tsx`, `MyComplaints.tsx`,
     `ComplaintQueue.tsx`, `ComplaintDetail.tsx`, `ComplaintTable.tsx`, and
     `ComplaintStatusChip.tsx`, wired routes in `App.tsx`, added `'complaints'`
     error mapping (`errors.ts`), i18n keys (`en.json`), and timeline CSS (`styles.css`).
4. **Tests & Journey J3:**
   - Added `ComplaintStateMachineTest` (`100` matrix cases) and `ComplaintModuleIT` (`3` suites).
   - Added `frontend/tests/complaints.test.tsx` (`3` tests) and Playwright Chrome
     Journey J3 spec `frontend/tests/browser/journey_j3.spec.ts`.

## Verification

See [2026-11-27_p11_complaints.md](../06_TESTING_EVIDENCE/2026-11-27_p11_complaints.md)
for backend (`251` unit/arch + `200` native integration tests), frontend (`24`
Vitest + static/build), and live Chrome Journey J3 evidence.

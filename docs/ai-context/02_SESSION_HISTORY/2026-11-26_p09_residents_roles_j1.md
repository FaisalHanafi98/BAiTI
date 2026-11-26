# P09 residents, family members, role permissions & Journey J1 — 26 November 2026

Completed the remaining P09 People scope (`PACKET_09_people.md`) on `igumi`
following governance commit `bfb6029`. Applied `tdd`, `springboot`,
`react-ui-patterns`, `ui-accessibility`, `frontend-design-aesthetics`, and
`ponytail` (`lite` mode) while preserving pre-existing uncommitted planning docs
and applied migrations.

## Changes

1. **Backend (`my.baiti.people`, `my.baiti.property`, `my.baiti.system`):**
   - Extended `UnitService` (`requireUnit`, `syncOccupancy`) so `ResidentService`
     transitions unit occupancy cleanly without violating ArchUnit cross-module
     repository isolation.
   - Added `ResidentService` / `ResidentController` (`/api/residents`, `/me`,
     `/{id}/move-out`), enforcing `uq_residents_active_portal_account` (`409`),
     soft `MOVED_OUT` retention, linked user deactivation + refresh revocation,
     and `GuardResidentResponse` (`name` + `unitNo` only).
   - Added `FamilyMemberService` / `FamilyMemberController`
     (`/api/residents/{residentId}/family-members`) enforcing `ResidentScopeGuard`
     own-scope isolation (`404` for same-tenant neighbor or foreign tenant) and
     blocking mutations on `MOVED_OUT` residents (`409`).
   - Added `RoleService` and expanded `RoleController` (`/api/roles/permissions`,
     `/{id}`, `POST /api/roles`, `PUT /{id}/permissions`, `DELETE /{id}` with
     `409` on `is_system` roles or user-assigned roles).
   - Extracted shared `PeopleAudit` helper, `PeopleConflictException`, updated
     `PeopleActivity.Action` & `PeopleExceptionHandler`, and updated
     `endpoint-access.csv` + `backend/openapi.json` (`25` paths).
2. **Frontend (`frontend/src/`):**
   - Regenerated `src/api/types.gen.ts` from updated `backend/openapi.json`.
   - Implemented `Roles.tsx` (`/people/roles`), `Residents.tsx` (`/people/residents`),
     reusable `FamilyMembers.tsx`, `Household.tsx` (`/people/family`), updated
     `App.tsx` routes/navigation, `errors.ts` conflict keys, `styles.css`
     accessible checkbox targets, and `i18n/en.json` keys.
3. **Tests & Journey J1:**
   - Added backend integration suites `RolePermissionsIT` and `ResidentAndFamilyIT`.
   - Added frontend Vitest suite `tests/people_p09.test.tsx` (`4` tests) and
     Playwright Chrome Journey J1 spec `tests/browser/journey_j1.spec.ts`.

## Verification

See [2026-11-26_p09_residents_roles_j1.md](../06_TESTING_EVIDENCE/2026-11-26_p09_residents_roles_j1.md)
for backend (`151` unit/arch + `194` integration), frontend (`18` Vitest +
static/build), and live Chrome Journey J1 evidence.

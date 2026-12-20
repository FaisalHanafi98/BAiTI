# BAiTI — Current Status

## Chrome Acceptance E2E & Post-Wave-5 Visual Polish — 20 December 2026

Verified all ten synthetic-tenant Playwright Chrome acceptance specs and 12 desktop/mobile visual captures live against PostgreSQL 16.15 (`baiti_test_f0`) and Spring Boot, fixing four post-Wave-5 issues found during browser and screenshot inspection (awaiting owner commit review alongside Waves 1–5; nothing pushed):

- **Signed-in auth redirect (`src/App.tsx`, `tests/shell_auth.test.tsx`)**: added explicit `/login` and `/password` `<Navigate to="/dashboard" replace />` routes inside the signed-in router branch so signing in or finishing first-use password replacement never falls into `<NotFoundPage />`.
- **Guard surface classification (`src/shell/navigation.ts`, `tests/shell_auth.test.tsx`)**: removed `RESIDENT_READ_ALL` from `hasConsoleCapability` (retaining `RESIDENT_MANAGE`) so real `Guard` roles (which hold `RESIDENT_READ_ALL` for walk-in host lookup) render `[data-surface="guard"]` instead of the staff console sidebar.
- **Desktop navigation row, `.content` width & slot grid (`src/styles.css`, `src/facilities/BookFacilityPage.tsx`)**: added `width: 100%` to `.content`, raised CSS specificity on `.header .bt-guard-nav` and `.header .bt-resident-desktop-nav` to break cleanly onto a full-width Row 2 on desktop while keeping `<=767px` mobile nav hidden, and added `.bt-book-form` (`max-width: 56rem`) for multi-column facility slots.
- **Vitest lazy-route stability (`tests/setup.ts`)**: configured `@testing-library/react` `asyncUtilTimeout: 3500` to prevent cold `React.lazy()` dynamic import flakes under parallel workers.
- **Verification**: ESLint (`0` errors/warnings), `tsc --noEmit` (`0` errors), Vitest (`17` files, `63` tests passed in `16.97s`, `0` skips), OpenAPI parity (`0` diff), Vite production build (`6.57s`; `614.56 kB` / `201.61 kB` gzip main JS, `32.15 kB` / `9.20 kB` gzip CSS), and `10/10` Chrome Playwright specs (`4/4` Batch A in `57.1s`, `6/6` Batch B in `55.7s`); `community.spec.ts` remains excluded as it targets the rotated dev `baiti-dev-rumbia` first-use password. Standard dev servers (`55432` PostgreSQL, `8080` dev backend, `5173` Vite) left online for live inspection.
  See [session record](02_SESSION_HISTORY/2026-12-20_chrome_acceptance_e2e.md) and
  [testing evidence](06_TESTING_EVIDENCE/2026-12-20_chrome_acceptance_e2e.md).

## Frontend overhaul Waves 1–5 completed — 18 December 2026

Completed and locally committed Wave 5 (Operations workspaces, Guard gatehouse kiosk
ergonomics, complete Bahasa Melayu `ms.json` parity, and bilingual EN/BM switching),
concluding all five waves of the BAiTI frontend UI/UX recalibration on `igumi`
(local commits ready for owner review; remote unchanged):

- **Bahasa Melayu & Language Switcher (`src/i18n/{ms.json,en.json,index.ts}`,
  `src/components/LanguageSwitcher.tsx`, `src/shell/AppShell.tsx`, `src/auth/Forms.tsx`)**:
  added full `ms.json` translations with 100% leaf-key and `{{placeholder}}` parity,
  persisted selection in `localStorage` (`baiti.lang`) defaulting to English (`en`),
  synchronized `document.documentElement.lang`, and exposed `<LanguageSwitcher />` on both
  authentication and signed-in shells.
- **Guard gatehouse ergonomics (`src/visitors/{GuardConsolePage,WalkInForm}.tsx`)**:
  removed inline container styling in favour of responsive `.bt-guard-forms-grid` panels,
  added accessible `FormField` error descriptions on code/host/visitor inputs, applied
  `>=56px` `.bt-guard-action` buttons, and formatted entry timestamps in `Asia/Kuala_Lumpur`.
- **Operations workspaces (`src/complaints/*`, `src/maintenance/*`,
  `src/community/ManageEventsPage.tsx`, `src/facilities/{MyBookingsPage,BookingApprovalsPage}.tsx`)**:
  migrated `ComplaintCategories` and `ManageEventsPage` editors/deletes into
  `SlideOverDrawer` and `ConfirmDialog`, standardized all queues/details/forms on
  `SurfaceCard`, `PageHeader`, `FormField`, `Skeleton`, `EmptyState`, `Pagination`, and
  responsive mobile table cards (`.bt-responsive-cards`).
- **Verification**: ESLint (`0` errors), `tsc --noEmit` (`0` errors), OpenAPI parity (`0` diff),
  Vitest (`17` files, `62` tests passed, `0` skips, including `tier2_ops_i18n.test.tsx`), and
  Vite production build (`5.04s`; main JS `614.43 kB` / `201.61 kB` gzip across 27 lazy route
  chunks, CSS `31.75 kB` / `9.14 kB` gzip). Live Chrome E2E specs remain unexecuted offline.
  See [session record](02_SESSION_HISTORY/2026-12-18_frontend_overhaul_wave5.md) and
  [testing evidence](06_TESTING_EVIDENCE/2026-12-18_frontend_wave5.md).

## Frontend overhaul Wave 4 completed — 18 December 2026

Completed and locally committed Wave 4 (Tier 2 high-velocity staff CRUD workspaces,
modal drawers, grouped roles, and finance ergonomics) on `igumi` (Wave 5 continuing
prior to remote push):

- **Dialog stack & instant Tier 2 dismissal (`src/components/ui/Dialog.tsx`)**: added
  topmost-panel Escape gating (`openPanelStack`) so nested dialogs inside drawers dismiss
  cleanly without dismissing parent overlays, and removed exit delay on `SlideOverDrawer` /
  `ConfirmDialog` for crisp CRUD interactions and deterministic focus restoration.
- **Property, People & Facilities CRUD (`src/property/*`, `src/people/*`,
  `src/facilities/FacilitiesPage.tsx`)**: migrated Block, Unit, User, Role, Resident,
  Family Member, and Facility editors into `SlideOverDrawer` (preserving `form.editor`
  and Guard Slim read-only projections); upgraded all delete/move-out/deactivation gates
  to focus-trapped `ConfirmDialog` (replacing the untrapped `FacilitiesPage` modal and
  `Property` inline delete panel); grouped `Roles` permissions by domain module; added
  instant client search bars to `Users` and `Residents`.
- **Finance billing & resident bills (`src/finance/{Bills,MyBills,PaymentMethods}.tsx`)**:
  replaced hardcoded `'2026-11'` / `'2026-11-15'` defaults with `currentBillingMonth()` /
  `defaultDueDate()`, standardized money inputs/cells on `MoneyInput` / `MoneyText`, moved
  bill creation, bulk billing, cancellation, payment recording, payment inspection, and
  payment methods into `SlideOverDrawer` / `ConfirmDialog`, added `Bills` search, and
  styled `MyBills` as responsive mobile cards below `640px`.
- **Verification**: ESLint (`0` errors), `tsc --noEmit` (`0` errors), OpenAPI parity (`0` diff),
  Vitest (`16` files, `59` tests passed, `0` skips, including `tier2_workspaces.test.tsx`), and
  Vite production build (`4.56s`; main JS `594.66 kB` / `195.84 kB` gzip). Live Chrome E2E
  was not run offline. See
  [session record](02_SESSION_HISTORY/2026-12-18_frontend_overhaul_wave4.md) and
  [testing evidence](06_TESTING_EVIDENCE/2026-12-18_frontend_wave4.md).

## Frontend overhaul Wave 3 completed — 18 December 2026

Completed and locally committed Wave 3 (Tier 1 expressive surfaces across Dashboard,
Community, Visitors, and Facility Booking) on `igumi` (waves 4–5 continuing prior
to remote push):

- **Dashboard overhaul (`src/dashboard/Dashboard.tsx`)**: added staggered Tier 1
  KPI card reveals linked directly to permitted target routes, `MoneyText` balance
  formatting, `Asia/Kuala_Lumpur` activity timestamps, `Skeleton`/`EmptyState` states,
  and restrained semantic warning emphasis on non-zero resident balances.
- **Community feed & events (`src/community/FeedPage.tsx`, `EventsPage.tsx`,
  `ComposeAnnouncementPage.tsx`)**: flattened card-in-card nesting into clean editorial
  cards with `Asia/Kuala_Lumpur` formatting, `ConfirmDialog` delete verification on
  announcements, responsive card layout for `EventsPage`, and `FormField` validation.
- **Visitors pass & history (`src/visitors/PreRegisterPage.tsx`, `MyVisitorsPage.tsx`)**:
  added the dark forest `#142B22` single-use gate entry pass card (`bt-visitor-pass`) with
  high-contrast monospace approval code and clipboard copy action, and wired active
  pagination on both `MyVisitorsPage` tables.
- **Interactive facility slots (`src/facilities/BookFacilityPage.tsx`)**: added visual
  clickable slot tiles synchronised two-ways with the `Time slot` combobox and replaced
  duplicate static slot text.
- **Verification**: ESLint (`0` errors), `tsc --noEmit` (`0` errors), OpenAPI parity (`0` diff),
  Vitest (`15` files, `54` tests passed, `0` skips, including `tier1_surfaces.test.tsx`), and
  Vite production build (`4.64s`; main JS `599.35 kB` / `197.74 kB` gzip). Live Chrome E2E
  was not run offline. See
  [session record](02_SESSION_HISTORY/2026-12-18_frontend_overhaul_wave3.md) and
  [testing evidence](06_TESTING_EVIDENCE/2026-12-18_frontend_wave3.md).

## Frontend overhaul Wave 2 completed — 18 December 2026

Completed and locally committed Wave 2 (three-surface adaptive shell, route code-splitting,
neutral 404 boundary, and authentication UX upgrade) on `igumi` (waves 3–5 continuing
prior to remote push):

- **Three-surface adaptive navigation (`src/shell/navigation.ts`, `src/shell/AppShell.tsx`)**:
  replaced the flat header bar with permission-driven surface classification
  (`console` desktop grouped sidebar + mobile menu drawer, `resident` top bar + `<=767px`
  sticky mobile bottom tab bar with `"More"` drawer, and `guard` high-contrast gatehouse
  kiosk bar with `>=56px` touch targets), skip-to-content link, and tenant/user identity context.
- **Route code-splitting & neutral boundaries (`src/App.tsx`, `src/shell/NotFoundPage.tsx`)**:
  split all 27 feature pages via `React.lazy` + `Suspense` skeleton fallback while keeping
  `Login`, `Password`, and `Dashboard` eager; routed unknown signed-in paths to neutral
  `NotFoundPage` (`We can't find that page`).
- **Auth & onboarding UX (`src/auth/Forms.tsx`, `src/components/ui/Icons.tsx`, `src/i18n/en.json`)**:
  added accessible password visibility toggles (`class="secondary"` to preserve form submit
  selectors), live five-rule complexity feedback on `Password`, and Tier 1 entrance motion.
- **Playwright selector alignment**: updated 4 mobile `375x812` specs
  (`maintenance_flow`, `facilities_flow`, `community_flow`, `visitors_j4`) to open `"More"`
  for secondary resident modules; updated 3 static-form route tests for `Suspense`.
- **Verification**: ESLint (`0` errors), `tsc --noEmit` (`0` errors), OpenAPI parity (`0` diff),
  Vitest (`14` files, `50` tests passed, `0` skips), and Vite production build (`4.39s`; initial
  JS chunk reduced to `596.77 kB` / `196.69 kB` gzip across 27 lazy chunks). Live Chrome E2E
  was not run offline. See
  [session record](02_SESSION_HISTORY/2026-12-18_frontend_overhaul_wave2.md) and
  [testing evidence](06_TESTING_EVIDENCE/2026-12-18_frontend_wave2.md).

## Frontend overhaul Wave 1 completed — 18 December 2026

Completed and locally committed Wave 1 (tokens, utilities, primitives, and foundation bug fixes) of the
BAiTI frontend recalibration on `igumi` (`9a22465`):

- **Design tokens & typography**: added `src/theme/tokens.ts`, Warm Stone
  (`#F7F7F5`) + Deep Pandan Green (`#1D5B43`) CSS variables and Tailwind `@theme`
  mapping in `src/styles.css`, self-hosted `@fontsource-variable/plus-jakarta-sans`
  (`5.3.1`), tabular numerals, and `MotionProvider` (`motion` `15.0.3` with
  `LazyMotion` `domAnimation` + `MotionConfig reducedMotion="user"`).
- **Core utilities & UI primitives**: added `src/lib/dates.ts` (`Asia/Kuala_Lumpur`
  formatting), extended `src/finance/money.ts` (`formatMoney` supporting currency
  labels and exact `BigInt` formatting without float rounding), and created
  `src/components/ui/` (`SurfaceCard`, `PageHeader`, `StatusBadge`, `Callout`,
  `FormField`, `MoneyText`, `MoneyInput`, `Pagination`, `DataTable`, `CardList`,
  `ConfirmDialog`, `SlideOverDrawer`, `Skeleton`, `EmptyState`, `ErrorBoundary`,
  `Icons`).
- **Bug fixes & i18n parity**: repaired `ArrearsPage.tsx` (replaced `.panel` and
  `Number(...).toFixed(2)` with `SurfaceCard`/`DataTable`/`MoneyText`), repaired
  `NotificationsPage.tsx` (`.panel`/`.checkbox`/`.muted` drift and `Asia/Kuala_Lumpur`
  timestamps), added missing `en.json` keys and fixed `pageOf`/`delete`/`facilities.edit`
  across 8 screens, and wrapped all tables in `.table-wrap`.
- **Verification**: ESLint (`0` errors/`0` warnings), TypeScript (`tsc --noEmit`),
  OpenAPI client parity (`0` diff), Vite build (`7.93s`; `210.62 kB` gzip JS,
  `7.25 kB` gzip CSS), and Vitest (`npm test`: `13` files, `45` tests passed).
  Chrome E2E suite was not rerun in Wave 1 (live backend/Vite servers offline). See
  [session record](02_SESSION_HISTORY/2026-12-18_frontend_overhaul_wave1.md) and
  [testing evidence](06_TESTING_EVIDENCE/2026-12-18_frontend_wave1.md).

## Local dev boot and 8-character password policy — 16 December 2026

Local running setup is documented in the
[session record](02_SESSION_HISTORY/2026-12-16_local_dev_and_password_policy.md):
private PostgreSQL 16.15 on `127.0.0.1:55432`, dev database
`baiti_dev_local`, Flyway V1–V33, and both synthetic communities seeded.
Ignored `.vscode/` tasks start PostgreSQL, the backend, and the Vite frontend.

Chosen passwords now require at least 8 characters (not 12), at most 72 UTF-8
bytes, uppercase, lowercase, a digit and a symbol, with no whitespace. The
rule is enforced in the backend policy, first-use password change, tenant
registration, the frontend form, and the OpenAPI snapshot. Focused tests passed:
372 unit/architecture and 23 integration tests, plus frontend typecheck, 5
focused Vitest tests, OpenAPI parity and lint. See
[evidence](06_TESTING_EVIDENCE/2026-12-16_password_policy.md).

## P19 household liability design drafted — 9 December 2026

P19 is now a reviewable design and draft work order, not implemented code. The
design separates household identity, verified occupancy, effective-dated
ownership and effective-dated billing liability, then snapshots the liable party
on each bill and adds a correction path that preserves the original. The packet
directory now carries a DRAFT P19 and a PLANNED P20 transparency ledger.

Source inspection found four concrete gaps: bills have no payer, period or
replacement lineage; own-scope bill reads follow the active unit rather than the
liable party; a partially paid bill can still be cancelled; and
`payments.resident_id` prevents an absentee owner from paying. The OpenAPI money
**request** fields are JSON numbers while responses are decimal strings, and the
payment form converts `amountPaid` with `Number(...)`.

No migration, production code or test was changed, and no test was run this
session. Execution is blocked on the committee's default-liable-party decision,
mid-period rule, approval thresholds and evidence policy. See the
[design note](../plans/P19_HOUSEHOLD_LIABILITY_DESIGN_2026-12-09.md), the
[draft packet](../blueprint/08_ai_packets/PACKET_19_household_liability.md) and
the [session record](02_SESSION_HISTORY/2026-12-09_p19_household_liability_design.md).

## PR #6 passed backend and frontend CI — 2 December 2026

Both hosted checks passed on `igumi` at `76aae78` in [draft PR #6](https://github.com/FaisalHanafi98/BAiTI/pull/6). The backend applied V1–V33 on native PostgreSQL 16.16 and passed 372 unit/architecture and 212 integration tests with zero skips. The frontend passed all 38 tests on Node 22.23.5 and built the production bundle. P00–P17 have local journey evidence, including 10/10 Chrome specs. P18 has local deployment artifacts and a scratch restore. Its next technical check is to build and boot both images with a disposable database. Branch protection, target provisioning, staging journeys, scheduled backups and target recovery remain open. See the [CI evidence](06_TESTING_EVIDENCE/2026-12-02_ci_repairs.md), [session handoff](02_SESSION_HISTORY/2026-12-02_ci_repairs.md) and [go-live checklist](../deployment/GO_LIVE_CHECKLIST.md).

## First hosted verification of the P18 baseline — 1 December 2026

Draft [PR #6](https://github.com/FaisalHanafi98/BAiTI/pull/6) targets `main` from `igumi` at `c367b24`. Both hosted CI jobs ran and failed. Backend stopped during PostgreSQL 16 provisioning before Maven. Frontend passed contract regeneration, lint and type checking, then failed two multipart-form tests (36/38 passed). Container build and boot, staging and target recovery remain open. See the [job evidence](06_TESTING_EVIDENCE/2026-12-01_hosted_ci.md) and [session handoff](02_SESSION_HISTORY/2026-12-01_hosted_ci.md).

## P17 Notification Centre, Scheduled Jobs & Arrears verified (v1.x modules complete) — 28 November 2026

- **P17 Backend (`9bccac4`)**: implemented `NotificationChannel` / `LogOnlyEmailChannel`, `NotificationController` (`/api/notifications`, `/api/notifications/unread-count`, `POST /api/notifications/{id}/read`, `POST /api/notifications/read-all`), `NotificationService` (own-scope `403`, cross-tenant `404`), `OverdueBillsJob` + `ScheduledJobConfig` (multi-tenant nightly sweep via `TenantScopeRunner`), `BillService.markOverdueForCurrentTenant` + `FinanceActivity.Action.BILL_OVERDUE`, and `GET /api/bills/arrears` (`ArrearsEntryResponse`); exported `backend/openapi.json` (`73` paths).
- **P17 Frontend & E2E**: regenerated `src/api/types.gen.ts`, added `NotificationBell.tsx` (30s unread badge poll in header), `NotificationsPage.tsx` (unread-only filter, single & bulk mark read), `ArrearsPage.tsx` (`/finance/arrears`, `BILL_READ_ALL`), routes/nav/i18n/error mapping, MSW + Vitest tests (`tests/notifications.test.tsx`, `2` tests), and Chrome Playwright E2E `tests/browser/notifications_flow.spec.ts`.
- **v1.x Milestone Status**: packets P00–P17 are implemented and locally verified on branch `igumi`; unified 10-spec local acceptance Chrome E2E sweep (`dashboard_roles`, `people`, `journey_j1`–`j3`, `maintenance_flow`, `facilities_flow`, `community_flow`, `visitors_j4`, `notifications_flow`) passed (`10/10`, `2.0m`).
- **P18 Deployment Local Deliverables (Reopened — Local Artifacts & PG16 Restore Drill Verified; Remote Target Pending)**: authored `infra/Dockerfile.{backend,frontend}`, `infra/nginx.conf`, `.dockerignore`, `.github/workflows/cd.yml`, `scripts/backup/{nightly_dump.sh,restore_drill.sh}`, `.env.example` parity (`0` missing vars), and `docs/deployment/{DEPLOYMENT_GUIDE.md,BACKUP_RESTORE.md,RUNBOOK.md,GO_LIVE_CHECKLIST.md}`; verified real PG `16.15` custom dump (`0.32s`) & scratch restore drill (`2.13s` RTO, `33` Flyway migrations, `NOBYPASSRLS` + `3/3` forced RLS canary). Container daemon build (`docker info` offline on workstation), `G-PUSH` remote CI/CD execution, and hosted `D3` Fly.io SG go-live remain unexecuted pending remote target provisioning.
- Latest evidence: [2026-11-28_p18_local_artifacts.md](06_TESTING_EVIDENCE/2026-11-28_p18_local_artifacts.md), [2026-11-28_local_acceptance_e2e.md](06_TESTING_EVIDENCE/2026-11-28_local_acceptance_e2e.md), & [2026-11-28_p18_local_artifacts.md](02_SESSION_HISTORY/2026-11-28_p18_local_artifacts.md).

## P16 Visitors module & Journey J4 Chrome E2E verified — 28 November 2026

Completed the P16 Visitors Module (`PACKET_16_visitors.md`) on `igumi`: added
`PreRegistrationController` (`/api/visitor-pre-registrations`, `/my`),
`VisitorController` (`/api/visitors`, `/on-site`, `/hosts`, `/my`, `/check-in`,
`/{id}/check-out`), `VisitorCodeGenerator` (`8`-char unambiguous alphabet
excluding `0/O/1/I`), atomic single-use same-day code verification under
pessimistic lock returning non-enumerable `404 Resource not found` for invalid,
used, or wrong-date codes, slim Guard projections (`VisitorResponse` &
`HostResidentView` omitting phone/email), `TenantScopeRunner` + nightly
`PENDING -> EXPIRED` scheduled job (`@EnableScheduling` in `SchedulingConfig`),
`VisitorActivity` audit events, `backend/openapi.json` (`68` paths), and
regenerated `frontend/src/api/types.gen.ts`. Added frontend screens
(`PreRegisterPage`, `MyVisitorsPage`, `GuardConsolePage`, `WalkInForm`), `visitors`
error mapping + i18n copy, and routes in `App.tsx`.

Verified under Corretto `21.0.13` and Node `24.22.1`: Spotless clean (`343` files),
`VisitorCodeGeneratorTest` (`1`), `ArchitectureTest` (`7`), `VisitorModuleIT`
(`1` covering concurrent code check-in race, date window, slim Guard projections,
walk-in & check-out, nightly expiry, own-scope isolation, and cross-tenant `404`),
`PermissionMatrixIT` (`6`), `TenantIsolationIT` (`8`), ESLint `--max-warnings 0`,
`tsc --noEmit`, `36` Vitest tests (`11` files including `tests/visitors.test.tsx`),
Vite production build (`606.50 kB` JS / `173.66 kB` gzip), and Chrome Playwright J4
E2E (`tests/browser/visitors_j4.spec.ts`, `13.5s`) proving Resident (`375x812`,
`reducedMotion: reduce`) issues 8-char code -> Guard checks in with code & checks
out -> Resident confirms `Used` and `Checked out`. Next module: P17 Notification
Centre & Arrears Job. See the
[session record](02_SESSION_HISTORY/2026-11-27_p16_visitors.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-27_p16_visitors.md).

## P15 Community module & Chrome E2E verified — 27 November 2026

Completed the P15 Community Module (`PACKET_15_community.md`) on `igumi`: added
`AnnouncementController` (`/api/announcements`, `/api/announcements/{id}`,
`/api/announcements/{id}/attachment`) with server-side resident-type audience
predicates (`ALL`, `OWNERS`, `TENANTS`, staff see all), `StorageService`
multipart attachment upload/download (`5 MB`, jpg/png/pdf, `nosniff`),
`EventController` (`/api/events`) with `endDate >= startDate` interval
validation and `UPCOMING`/`PAST`/`ALL` phase split, `CommunityActivity` audit
events, `backend/openapi.json` (`60` paths), and regenerated
`frontend/src/api/types.gen.ts`. Added frontend screens (`FeedPage`,
`ComposeAnnouncementPage`, `EventsPage`, `ManageEventsPage`), `communityHub` i18n
copy, and routes in `App.tsx`.

Verified under Corretto `21.0.13` and Node `24.22.1`: Spotless clean (`323` files),
`CommunityAudiencePolicyTest` (`2`), `ArchitectureTest` (`7`), `CommunityModuleIT`
(`2` proving owner vs tenant targeting, disallowed `.exe` upload rejection, event
interval validation, and cross-tenant `404`), `PermissionMatrixIT` (`6`),
`TenantIsolationIT` (`8`), ESLint `--max-warnings 0`, `tsc --noEmit`, `34` Vitest
tests (`10` files including `tests/community.test.tsx`), Vite production build
(`593.78 kB` JS / `171.36 kB` gzip), and Chrome Playwright E2E
(`tests/browser/community_flow.spec.ts`, `7.0s`) proving Owner sees `OWNERS`
notice while Tenant sees `TENANTS` notice and neither sees the other. Next
modules: P16 Visitors, P17 Notification Centre. See the
[session record](02_SESSION_HISTORY/2026-11-27_p15_community.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-27_p15_community.md).

## P14 Facilities module & Chrome E2E verified — 27 November 2026

Completed the P14 Facilities Module (`PACKET_14_facilities.md`) on `igumi`:
added `FacilityController` (`/api/facilities`, `/api/facilities/{id}/slots`),
`BookingController` (`/api/facility-bookings`, `/api/facility-bookings/my`,
`POST /api/facility-bookings/{id}/approval`, `POST /api/facility-bookings/{id}/cancel`),
`BookingStateMachine`, `BookingSlotSchedule` (Asia/Kuala_Lumpur slot start cutoff),
partial-unique-index (`uq_facility_bookings_slot`) race handling returning
`409 SLOT_TAKEN` without pre-check-only guards, booker notifications on
decisions, `FacilityActivity` audit events, `backend/openapi.json` (`55` paths),
and regenerated `frontend/src/api/types.gen.ts`. Added frontend screens
(`FacilitiesPage`, `BookFacilityPage`, `MyBookingsPage`, `BookingApprovalsPage`),
error mapping, i18n keys, and routes in `App.tsx`.

Verified under Corretto `21.0.13` and Node `24.22.1`: Spotless clean (`307` files),
`BookingStateMachineTest` (`65`), `ArchitectureTest` (`7`), `FacilityModuleIT` (`2`),
`BookingRaceIT` (`1` concurrent slot race test), `PermissionMatrixIT` (`6`),
`TenantIsolationIT` (`8`), ESLint `--max-warnings 0`, `tsc --noEmit`, `31` Vitest
tests (`9` files including `tests/facilities.test.tsx`), Vite production build
(`578.12 kB` JS / `168.45 kB` gzip), and Chrome Playwright E2E
(`tests/browser/facilities_flow.spec.ts`, `25.9s`) proving Admin facility setup ->
Resident 1 (`375x812`, `reducedMotion: reduce`) book -> Manager approve ->
Resident 2 `409 SLOT_TAKEN` conflict alert round-trip. Next modules: P15 Community,
P16 Visitors, P17 Notification Centre. See the
[session record](02_SESSION_HISTORY/2026-11-27_p14_facilities.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-27_p14_facilities.md).

## P06 local CI workflows & branch protection authored — 27 November 2026

Completed local authoring and validation for the P06 CI & Branch Protection
Foundation increment (`PACKET_06_cicd.md`) on `igumi`, respecting the 27
October 2026 revision (native Ubuntu PostgreSQL `16` without Docker or
containers, zero CD stubs since P18 Deployment is deferred, zero remote
`npm audit` uploads, and local-only commits with zero push prior to `G-PUSH`):
added `.github/workflows/ci-backend.yml` (native PG 16 provisioning for
`baiti_migrator`/`baiti_app`, Corretto `21`, gitleaks, `./mvnw -B verify`,
JaCoCo XML + `openapi.json` verification and artifact upload),
`.github/workflows/ci-frontend.yml` (`gitleaks/gitleaks-action@v2`, Node `22`,
`npm ci --ignore-scripts`, `npm run generate:api` + `git diff --exit-code src/api/types.gen.ts`
freshness check, ESLint `--max-warnings 0`, `tsc --noEmit`, `npm test`,
`npm run build`), `.github/dependabot.yml` (weekly `maven`, `npm`, and
`github-actions` updates), `.gitleaks.toml` (allowlists scoped to generated
OpenAPI files and synthetic test directories), and
`docs/deployment/BRANCH_PROTECTION.md` (`main`/`dev` review rules, exact
required status checks `CI Backend / verify-backend` and
`CI Frontend / verify-frontend`, `70%` backend / `60%` frontend coverage
expectations, and `G-RLS` merge gate).

Verified locally: SnakeYAML parse validation cleanly passed on
`.github/workflows/ci-backend.yml`, `.github/workflows/ci-frontend.yml`, and
`.github/dependabot.yml`; Python `tomllib` validated `.gitleaks.toml`; and
`npm.cmd --prefix frontend run generate:api` + `git diff --exit-code frontend/src/api/types.gen.ts`
confirmed zero OpenAPI/TypeScript drift. These workflows are locally authored
and syntactically validated only — remote GitHub Actions execution remains
unexecuted pending `G-PUSH`. All non-deferred v1.0 packets (`P00`–`P13` plus
local `P06`) are complete on `igumi`; `P18` (Deployment/Docker/CD) remains
deferred pending local RA acceptance and Decision `D3`. Next decision: hold at
v1.0 local acceptance pending `P18`/`D3` or proceed into v1.x modules
(`P14` Facilities, `P15` Community, `P16` Visitors, `P17` Notification Centre).
See the [session record](02_SESSION_HISTORY/2026-11-27_p06_ci_foundation.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-27_p06_ci_foundation.md).

## P13 Dashboards & Observability verified — 27 November 2026

Completed the P13 Dashboards & Observability Hardening increment
(`PACKET_13_dashboards_observability.md`) on `igumi`: role-shaped single
dashboard endpoint (`GET /api/dashboard`) querying indexed aggregates under
RLS for `STAFF` (open complaints, pending maintenance, unpaid/overdue bills,
occupancy %, recent audit activity), `RESIDENT` (own unit outstanding balance,
open bills, open complaints, active maintenance, notifications), and `GUARD`
(occupied units count + P16 placeholder), custom Micrometer counters via
`BaitiMetrics` (`baiti_login_failures_total`, `baiti_listener_failures_total`,
`baiti_rls_missing_context_total`) exposed on `/actuator/prometheus`,
`RequestCorrelationFilter` (`X-Request-Id` generation/echoing + `requestId`,
`tenantId`, `userId` MDC propagation), `perf/k6/{load,stress,soak}.js` +
`perf/README.md`, `docs/testing/PERF_BASELINE.md`, and
`docs/deployment/OBSERVABILITY_RUNBOOK.md`. Exported updated
`backend/openapi.json` (`47` paths) and regenerated `frontend/src/api/types.gen.ts`.

Verified under Amazon Corretto `21.0.13`: Spotless (`285` files clean), `303`
unit/architecture tests (`RequestCorrelationFilterTest` + `ArchitectureTest`),
and `204` native PostgreSQL `16.15` integration tests (`DashboardAndObservabilityIT`,
`PermissionMatrixIT` with `GET /api/dashboard`, `TenantIsolationIT`). Frontend
passed ESLint (`--max-warnings 0`), `tsc --noEmit`, `28` Vitest tests (`8` files
including `tests/dashboard.test.tsx`), Vite production build (`164.27 kB` gzip
JS), live Chrome role dashboard check (`tests/browser/dashboard_roles.spec.ts`),
rehearsed `< 2 min` trace drill (`237.3 ms`), and local HTTP diagnostic
benchmark (`GET /api/dashboard` p95 `99.87 ms`, `GET /api/bills` p95 `161.26 ms`,
`0` errors). Next packets: P18 Deployment / go-live (and P06 hosted CI before
merge), followed by v1.x P14–P17. See the
[session record](02_SESSION_HISTORY/2026-11-27_p13_dashboards_obs.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-27_p13_dashboards_obs.md).

## P12 Maintenance module & E2E verified — 27 November 2026

Completed the P12 Maintenance increment (`PACKET_12_maintenance.md`) on `igumi`:
priority-aware staff queue (`/api/maintenance-requests` filterable by `status`,
`priority`, and `blockId`, default-ordered `URGENT > HIGH > MEDIUM > LOW` then
age), own-unit submission with `residentId`/`unitId` staff on-behalf support
(`POST /api/maintenance-requests`), requester own-scope reads and `404` isolation
(`/api/maintenance-requests/my`, `/{id}`), pure `MaintenanceStateMachine` guard
(`PENDING -> APPROVED -> IN_PROGRESS -> COMPLETED`, `PENDING -> REJECTED` with
mandatory message), pessimistic `FOR UPDATE` transitions (`/api/maintenance-requests/{id}/transition`),
and synchronous Manager/requester notifications via `TenantActivityWriter`.
Exported updated `backend/openapi.json` (`46` paths) and regenerated
`frontend/src/api/types.gen.ts`.

Verified under Amazon Corretto `21.0.13`: Spotless (`278` files clean), `301`
unit/architecture tests (`50` exhaustive `MaintenanceStateMachineTest` cases),
and `202` native PostgreSQL `16.15` integration tests (`MaintenanceModuleIT`,
`PermissionMatrixIT` with all `5` Maintenance endpoints classified). Frontend
passed ESLint (`--max-warnings 0`), `tsc --noEmit`, `26` Vitest tests (including
`tests/maintenance.test.tsx`), Vite production build (`163.53 kB` gzip JS), and
live Chrome round-trip verification (`tests/browser/maintenance_flow.spec.ts`)
with `375x812` + `prefers-reduced-motion: reduce` and verified notification
counts (`1` Manager, `3` Resident). Next product packet: P13 Dashboards &
Observability (plus P06 hosted CI before merge). See the
[session record](02_SESSION_HISTORY/2026-11-27_p12_maintenance.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-27_p12_maintenance.md).

## P11 Complaints & Journey J3 verified — 27 November 2026

Completed the P11 Complaints increment (`PACKET_11_complaints.md`) on `igumi`:
tenant complaint categories CRUD (`/api/complaint-categories` with referenced
`409` delete protection), complaint submission auto-deriving active resident +
unit or allowing `COMPLAINT_PROGRESS` staff on-behalf creation (`POST /api/complaints`),
exhaustive `ComplaintStateMachine` guard (`OPEN`, `IN_PROGRESS`, `RESOLVED`,
`CLOSED`, `REJECTED` including resident reopen `RESOLVED -> IN_PROGRESS` and
resident/staff close), pessimistic `FOR UPDATE` transitions writing chronological
`complaint_updates` trail entries with mandatory messages on `RESOLVED` and
`REJECTED` (`POST /api/complaints/{id}/updates`), own-scope `404` isolation,
and synchronous notification fan-out (`OPEN` -> active `Manager` users; all
other transitions -> complaint resident). Exported updated `backend/openapi.json`
(`42` paths) and regenerated `frontend/src/api/types.gen.ts`.

Verified under Amazon Corretto `21.0.13`: Spotless (`263` files clean), `251`
unit/architecture tests (`100` exhaustive `ComplaintStateMachineTest` matrix
cases), and `200` native PostgreSQL `16.15` integration tests (`ComplaintModuleIT`,
and `PermissionMatrixIT` covering all `9` new Complaints endpoints). Frontend
passed ESLint (`--max-warnings 0`), `tsc --noEmit`, `24` Vitest tests (including
`tests/complaints.test.tsx`), Vite production build (`161.84 kB` gzip JS), and
live Chrome end-to-end Journey J3 (`tests/browser/journey_j3.spec.ts`) with
`375x812` + `prefers-reduced-motion: reduce` verification and verified
notification counts (`1` Manager, `3` Resident). Next product packets: P12
Maintenance and P13 Dashboards & Observability (plus P06 hosted CI before merge).
See the [session record](02_SESSION_HISTORY/2026-11-27_p11_complaints.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-27_p11_complaints.md).

## P10 Finance & Journey J2 verified — 26 November 2026

Completed the P10 Finance increment (`PACKET_10_finance.md`) on `igumi`: tenant
payment-method CRUD (`/api/payment-methods` with referenced-method `409` delete
guard), unit bill issuance and bulk block issuance (`/api/bills`, `/api/bills/bulk`),
unpaid-only bill cancellation with reason (`/api/bills/{id}/cancel`), append-only
payment recording with `SELECT ... FOR UPDATE` bill row locking and concurrent
overpayment prevention (`/api/bills/{billId}/payments`), `5 MB` magic-byte-checked
receipt proof storage/download via `StorageService` / `LocalStorageService`
(`/api/payments/{paymentId}/proof`), resident own-scope bill & payment views
(`/api/bills/my`, `/api/payments/my`), and synchronous audit + notification
listeners. Also fixed `FinancePage.bounded` so unsorted default queries apply
`defaultSort` directly without failing sort-key whitelist mapping. Exported updated
`backend/openapi.json` (`36` paths) and regenerated `frontend/src/api/types.gen.ts`.

Verified under Amazon Corretto `21.0.13`: Spotless (`241` files clean), `151`
unit/architecture tests, and `197` native PostgreSQL `16.15` integration tests
(`FinanceModuleIT`, `PaymentConcurrencyIT`, and `PermissionMatrixIT` with all
`15` Finance endpoints classified). Frontend passed ESLint (`--max-warnings 0`),
`tsc --noEmit`, `21` Vitest tests (including `tests/finance.test.tsx`), Vite
production build (`158.39 kB` gzip JS), and live Chrome end-to-end Journey J2
(`tests/browser/journey_j2.spec.ts`) with `375x812` + `prefers-reduced-motion:
reduce` verification. Next product packets: P11+ modules (and P06 hosted CI
before merge). See the
[session record](02_SESSION_HISTORY/2026-11-26_p10_finance.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-26_p10_finance.md).

## P09 resident registration, household, role permissions & J1 verified — 26 November 2026

Completed the remaining P09 People slices on `igumi`: tenant resident
registration and unit binding (`POST`/`PUT /api/residents`), automatic unit
occupancy transitions (`VACANT` <-> `OCCUPIED` via `UnitService`), resident
move-out (`POST /api/residents/{id}/move-out`, soft `MOVED_OUT` history, linked
portal deactivation + refresh revocation), own-scope family member CRUD
(`/api/residents/{residentId}/family-members` + `GET /api/residents/me`), Guard
name+unit projection, and tenant role-permission editing + custom role CRUD
with `is_system` `409` delete protection (`/api/roles`). Exported updated
`backend/openapi.json` (`25` paths) and regenerated `frontend/src/api/types.gen.ts`.

Verified under Amazon Corretto `21.0.13`: Spotless (`214` files clean), `151`
unit/architecture tests, and `194` native PostgreSQL `16.15` integration tests
(`RolePermissionsIT`, `ResidentAndFamilyIT`, `PermissionMatrixIT` with all `15`
new endpoints classified). Frontend passed ESLint (`--max-warnings 0`),
`tsc --noEmit`, `18` Vitest tests, Vite production build (`154.14 kB` gzip JS),
and the Chrome end-to-end Journey J1 spec (`tests/browser/journey_j1.spec.ts`)
with `375x812` + `prefers-reduced-motion: reduce` verification. Next product
packets: P10 Finance (and P06 hosted CI before merge). See the
[session record](02_SESSION_HISTORY/2026-11-26_p09_residents_roles_j1.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-26_p09_residents_roles_j1.md).

## Governance reconciliation and enterprise gates verified — 26 November 2026

Reconciled BAiTI workspace tooling and deterministic quality gates on `igumi`
ahead of the remaining P09 resident-registration slice. Added `.ai/manifest.json`
(`context_mode: "shared"`), `.ai/facts.md`, `.mcp.json` (pinned
`@playwright/mcp@0.0.32`), locked `design.md` (warm-neutral semantic tokens,
WCAG 2.2 AA + `44px` target floor, EN/BM expansion, reduced-motion CSS,
`sloplint.mjs` intentionally excluded), admitted `ponytail` (`lite` mode with
non-strippable RLS/tenant/security/PDPA overrides), retained workspace-scoped
`diagram-design`, configured local Git hooks (`.hooks/secret_scan.py` +
`.hooks/unicode_scan.py` Trojan Source/zero-width blocker), and relocated the
stray root session summary into `archive/sessions/`.

Verified under Amazon Corretto `21.0.13`: Spotless (`194` files clean), `151`
unit/architecture tests, and `190` native PostgreSQL `16.15` integration tests
against `test-settings-acceptance.json` (`baiti_test_acceptance_20261029_d9a1d543`,
Flyway v33). Frontend gates passed ESLint (`--max-warnings 0`), `tsc --noEmit`,
`14` Vitest tests, and `vite build` (`149.50 kB` gzip JS). See the
[session record](02_SESSION_HISTORY/2026-11-26_governance_reconciliation.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-26_governance_gates.md).

## P09 account administration verified — 22 November 2026

On `igumi`, the account administration slice supports tenant user creation,
first-use credentials, role choices/assignment and deactivation with refresh
revocation. The Users screen handles validation, one-time password display,
confirmation, unknown write outcomes and permission gating. The final native
run passed 151 unit/architecture and 190 integration tests. Frontend checks
passed all 14 tests and the Chrome People journey. Existing OpenAPI operations,
schemas and migration bytes are preserved. See the
[session record](02_SESSION_HISTORY/2026-11-22_people_user_admin.md) for evidence,
the two commit groups and remaining P09 scope.

Next are resident registration/unit binding, automatic occupancy, family
ownership, move-out and role permission editing. P09 J1 and P06 hosted checks
remain open. The owner subsequently authorised local commits and publication
to GitHub's `igumi` branch. The account API is commit `79caf75`; the following
interface commit includes this handoff. Earlier planning edits remain unstaged.

## UI/UX, motion and accessibility skills applied — 17 November 2026

Synced canonical workspace skill pointers into `.claude/skills/` (`core@a68d4eb`)
and applied `frontend-design-aesthetics`, `impeccable` and `ui-accessibility`
to the P07 authentication/workspace shell and P08 property screens on `igumi`.
Nine frontend Vitest tests, ESLint (`--max-warnings 0`), TypeScript, the Vite
production build and a Chrome check across `375x812`, `768x1024`, `1280x800`
and `prefers-reduced-motion: reduce` passed. See the
[session record](02_SESSION_HISTORY/2026-11-17_ui_skills_implementation.md) and
[verification evidence](06_TESTING_EVIDENCE/2026-11-17_ui_skills_implementation.md).

## Single BAiTI checkout — 17 November 2026

Use the project root for planning and implementation. Use Git branches in this
checkout to separate development. The active branch is `igumi`. The P07/P08
work and planning files are in its working tree. See the
[consolidation record](02_SESSION_HISTORY/2026-11-17_single_checkout.md) and
[project overview](../PROJECT_OVERVIEW.md). P09 People is the next product packet.

## P07 shell and P08 property screens verified — 13 November 2026

The React frontend supports first-use sign-in, refresh, logout and the
role-scoped property workspace. Eight frontend tests and the real Chrome
journey passed. The backend matches the verified 330-test baseline.
See [verification](06_TESTING_EVIDENCE/2026-11-13_p07_p08_frontend.md) and
[session history](02_SESSION_HISTORY/2026-11-13_transition_fixes_frontend.md).

The blueprint now aligns planned bill cancellation, complaint reopening,
maintenance rejection and booking cancellation. P09 People owns the next
product workflow. P06 hosted verification remains open.

## State transition inventory recorded — 12 November 2026

The [inventory](../blueprint/STATE_TRANSITIONS.md) traces live workflows,
request and worker state, and planned lifecycle rules. The P07 packet links
to the existing authentication contract and client recovery guidance. The
native regression suite passed 330 tests. See the
[verification record](06_TESTING_EVIDENCE/2026-11-12_state_transition_inventory.md).

## P08 property backend verified — 12 November 2026

Block and unit APIs now support tenant-scoped CRUD, filtered and paginated unit
reads, manual occupancy and audit entries for successful writes. Guard reads
expose unit numbers. The local native suite passed 330 tests, including I1–I9
and the permission matrix. JaCoCo covered 97.4% of changed executable Java lines.

See the [session record](02_SESSION_HISTORY/2026-11-12_p08_property_backend.md)
and [test evidence](06_TESTING_EVIDENCE/2026-11-12_p08_property_backend.md).
P08 Admin screens and J1 browser acceptance depend on the P07 frontend shell.

## P05 and the local G-RLS gate verified — 8 November 2026

The full native suite passed 321 tests, including I1–I9. JaCoCo covered
91.3% of the executable Java lines changed since P04. The
[dev-profile smoke](06_TESTING_EVIDENCE/2026-11-08_dev_authentication.md)
completed first-use password replacement, sign-in, identity, refresh
and logout for two seeded communities and confirmed restart idempotency.

P08 property backend work can start locally. GitHub verification still
needs its own run before merge. Docker, hosting and deployment remain
deferred under the owner's native development direction.

## Native tenant isolation verified — 8 November 2026

The full native run passed 151 unit/architecture and 170 integration tests,
including I1–I9. Two synthetic communities use the real onboarding service.
V32 pairs all 28 domain foreign keys with the tenant ID. V33 checks legacy
rows under FORCE RLS and stops on an invalid reference. See the
[isolation evidence](06_TESTING_EVIDENCE/2026-11-08_tenant_isolation.md) and
[extension guide](../security/RLS_TEST_STRATEGY.md).

Continue with the separate dev-profile smoke and the remaining P05 exit
evidence.

## Asynchronous authentication audit verified — 8 November 2026

Successful sign-in, rejected credentials for resolved tenants, refresh,
logout and initial password replacement emit tenant activity events. The
worker restores the originating tenant before inserting through the app
pool and clears its scope afterwards. The full native run passed 151
unit/architecture and 162 integration tests. See
[verification](06_TESTING_EVIDENCE/2026-11-08_auth_audit.md).

Continue with the combined I1–I9 suite and local development seeds.

## First-use credentials verified — 8 November 2026

The first admin signs in with a restricted tenant token and replaces the
initial password at `POST /api/auth/password`. The change revokes prior
refresh tokens. A fresh sign-in then issues normal tenant credentials. The
full native suite passed 151 unit/architecture and 161 integration tests.
See [verification](06_TESTING_EVIDENCE/2026-11-08_first_use.md).

Continue with asynchronous authentication audit and P05e isolation evidence.

## Platform access and onboarding verified — 8 November 2026

P05d adds separate platform sign-in, protected tenant listing and atomic tenant
creation. The operator supplies the initial password. Creation hashes it, sets
the first admin's change flag and records `TENANT_CREATED`. The full native
suite passed 151 unit/architecture and 160 integration tests with zero failures,
errors or skips. See [verification](06_TESTING_EVIDENCE/2026-11-08_platform_onboarding.md).

Continue with first-use password enforcement, asynchronous tenant audit,
development seeds and the complete I1–I9 gate.

## Resident ownership verified — 8 November 2026

P05c ownership checks use the signed tenant principal and app-role resident
predicates. Resident record linkage supports owned history. Current unit access
requires an active association. Test-only routes exercise those predicates and
the neutral 404 problem response with real PostgreSQL. The full native suite
passed 151 unit/architecture and 156 integration tests with zero failures,
errors or skips. See [verification](06_TESTING_EVIDENCE/2026-11-08_resident_scope.md).

Continue with P05d platform authentication and transactional onboarding.
Actual product routes still need their own permission and ownership tests.

## Permissions foundation verified — 4 November 2026

Continuing implementation is authorised by the owner after the planning intake.
Branch `igumi`, based on `4ce314b`, in `backend/.local/github-publication`. Full
native verification passed **150 unit/architecture + 152 integration tests**,
zero failures/errors/skips; Maven reported 1 minute 6 seconds. See
[evidence](06_TESTING_EVIDENCE/2026-11-04_permissions.md) and the
[session record](02_SESSION_HISTORY/2026-11-04_p05_permissions.md).

The 42-code tenant catalogue and four default-role maps match the access-grid
fixture. Per-tenant sync uses the ordinary app role and a transaction-level
advisory lock, creates missing rows and preserves existing-code revocations and
custom roles. Startup discovers tenant IDs through the bounded owner directory,
then binds/clears each scoped app transaction. Test bootstrap disables automatic
sync and exercises it explicitly with rollback or fixture-owned UUID cleanup.
The seven environment keys and V1–V31 are unchanged.

Method security now denies an Admin principal without the named authority. The
HTTP matrix exercises 168 allow/deny combinations on a labelled test-only probe;
application mapping/OpenAPI enumeration requires every actual endpoint to be
classified. Future business endpoints still need their own permission/own-scope
tests. JpaConfig now supplies the authenticated matching-tenant user to actor
auditing; native persistence retains the creator and records a different editor.
Activity-log events and async propagation are not implemented by those stamps.

The earlier sandbox status reported no PG process and a bounded start attempt
timed out. Elevated status found the existing owned cluster at PID 36176; native
tests reused it. No database reset, role change, migration edit or successful
new cluster start is claimed. No app/production DB was used.

Next: resident ownership predicates/404 handling, then the separate super-admin
plane, atomic onboarding, auth audit/async propagation and complete I1–I9. Full
P05/G-RLS, dev browser/curl journeys, changed-line coverage and hosted/release
gates remain open. Local SOP/Humanizer commits are authorised; this continuation
does not authorise a new push. Keep only main/igumi/anep. Docker/hosting remain
deferred. Earlier sections are dated checkpoints.

## Workflow intake and P05c acceptance map — 4 November 2026

Planning checkpoint on `igumi`, HEAD `4ce314b`; the worktree was clean at intake.
The three local refs main/igumi/anep are aligned; live GitHub was not queried.
The new project workflow is mapped into the existing
[P05c work order](../blueprint/08_ai_packets/PACKET_05_security_tenancy.md#planning-baseline-and-acceptance-map--4-november-2026),
with source-present, missing and unresolved requirements distinguished. See the
[session record](02_SESSION_HISTORY/2026-11-04_workflow_baseline.md).

Next implementation is the permission catalogue/default-role contract fixture,
then scoped synchronisation, method/own-scope permissions and actor auditing.
Startup sync must preserve Admin-edited grants; the SRS seeds defaults at tenant
creation. Current actor auditing still returns an empty AuditorAware, and no
catalogue/sync/method-security implementation was found in the inspected source.
Platform onboarding, async propagation and complete I1–I9/G-RLS remain open.

The private PG16 server is stopped. The existing settings path and runner are
present; credentials, DB target ownership and role flags were not read/queried.
Java 21.0.11 and Maven 3.9.16 are available. No test run, DB connection, restart,
schema execution or application change occurred. The 276-test result remains
dated 3 November. No frontend directory exists in this checkout.

BT-M01 procurement, BT-A1 document retrieval and BT-A2 dues/reserve planning
remain proposed follow-ups after their actual prerequisites and RA contracts.
The new handoff does not replace the core pilot roadmap. Original-checkout
planning stays in place; its 84 local changes were left untouched. Today's
changes are uncommitted planning documentation only, with no new push or branch.
Docker, hosting/VPS and deployment remain deferred.

## Three-branch workflow — 3 November 2026

The owner replaced the five-branch review stack with exactly three branches:
`main` for production, `igumi` for Faisal and `anep` for the stakeholder. All three
share the current implementation as their starting point. Both original Git
histories and all 23 original local commits remain reachable. Draft PRs #1–#5
are closed; their branches are obsolete. See the
[owner-approved workflow](02_SESSION_HISTORY/2026-11-03_three_branch_workflow.md).

Continue in `backend/.local/github-publication` on `igumi`, tracking origin/igumi.
Use the appropriate author branch for future work and meaningful PRs to main;
do not create additional branches without owner direction. Initial alignment
does not authorise overwriting later work on either author's branch.

The original checkout and older test/runtime worktrees remain detached at their
existing commits. Their files are retained; the original checkout's 84 local
changes were verified unchanged during detachment. No reset or worktree removal
was used. Only obsolete branch references are removed.

This consolidation changes Git references and documentation. Backend, migration,
tool and infra files remain those tested earlier today: 276 tests, zero failures,
errors or skips. No test rerun is claimed for these documentation-only changes.
The production branch name does not close P05/G-RLS or establish deployment.
Next remains P05c RBAC/catalogue and actor auditing; Docker, hosting/VPS and
deployment stay deferred. Earlier sections are historical checkpoints.

## Published review stack — 3 November 2026

The owner explicitly requested pushing the existing commits. Origin now points
to `https://github.com/FaisalHanafi98/BAiTI.git`. All 23 original local commits
through `19a7dce` and the owner's initial `16d2621` remain reachable in the
published stack. No history was rewritten and no force-push occurred.

Continue in `backend/.local/github-publication` under the original project,
branch `publish/jwt-authentication`, tracking the same branch on origin. This
registered worktree supersedes `backend/.local/persistence-acceptance` as the
continuation checkout. Earlier worktrees and the original checkout's uncommitted
research/file-organisation changes are preserved.

Five draft PRs cover foundation → runtime → persistence → tenant context →
authentication. Their bases form a stack; review and merge in that order with
merge commits. Main still contains the owner's initial commit until those PRs
are merged. See the [publication record](02_SESSION_HISTORY/2026-11-03_github_publication.md).

Today's full native run passed **140 unit/architecture + 136 integration tests**,
zero failures/errors/skips; Maven reported 1 minute 23 seconds. The backend,
migration, tool and infra trees match `19a7dce`. The existing private PG16 cluster
was restarted without resetting databases or altering roles. See
[verification evidence](06_TESTING_EVIDENCE/2026-11-03_publication.md).

Next remains P05c RBAC/catalogue and actor auditing, then super-admin onboarding,
auth audit/async propagation and the complete I1–I9 gate. Draft publication does
not close G-RLS, changed-line coverage, browser journeys, hosted CI or release
readiness. Docker, hosting/VPS and deployment stay deferred. The entries below
are dated checkpoints and do not override this publication state.

## P05 authentication workflows verified — 30 October 2026

Branch `feat/jwt-authentication`, following access-token commit `a3f1e68`, in
`backend/.local/persistence-acceptance` under the original checkout. Full native
verification passes **140 unit/architecture + 136 integration tests**, zero
failures/errors/skips, in 51.630 seconds. See
[workflow evidence](06_TESTING_EVIDENCE/2026-10-30_authentication_workflows.md) and
[structured record](../audits/jwt-authentication-2026-10-29/AUTH_FLOW.json).

POST login/refresh/logout and GET me now use real native DB users, bcrypt and the
signed tenant identity. Refresh tokens are 256-bit opaque values with SHA-256
hashes stored in PostgreSQL. Rotation locks the row; replay revocation commits
before 401, including the concurrent replay case. Logout revokes every refresh
family for that user. Access tokens retain their signed expiry; logout does not
add a bearer-token denylist. Only login/refresh are anonymous routes.

Cookie refresh requires an exact allowed Origin and X-BAiTI-Refresh: true. The
cookie is Secure/HttpOnly/SameSite=Strict, host-only, path /api/auth/refresh.
Body fallback accepts an explicit token without an ambient cookie; replacement
is returned in Set-Cookie. CORS uses an explicit credentialled allowlist. Login
limits apply per IP and per (tenant,email); refresh has a separate IP budget.
The local cache is bounded, and auth bodies are capped at 8 KB before parsing.
Application auth errors now use the blueprint's RFC 7807 contract without echoing
credential values. Token TTL configuration supports shorter whole-second values
within the published 15-minute access / 7-day refresh limits.

Next: P05 5c RBAC/catalogue and actor auditing, followed by super-admin onboarding,
auth audit/async propagation and complete I1–I9. This native MockMvc/DB evidence
does not close G-RLS or establish browser/curl dev journeys, changed-line coverage,
hosted CI, production key operations or release readiness. Docker/hosting stay
deferred. An overnight native-server outage was diagnosed at preflight; the
existing owned cluster was restarted without resetting data, then reruns passed.

GitHub was checked read-only on 30 October: it still contains only the owner's
initial commit 16d2621. Local commits are not published; no remote is configured.
Explicit push authorisation remains required. Earlier sections are dated checkpoints.

## P05 access-token boundary verified — 29 October 2026

Active branch `feat/jwt-authentication`, based on tenant-context commit `91d6f61`,
in the existing `backend/.local/persistence-acceptance` worktree. Full native
verification passes **119 unit/architecture + 119 integration tests**, with zero
failures/errors/skips. See [access-token evidence](06_TESTING_EVIDENCE/2026-10-29_jwt_access.md)
and [structured record](../audits/jwt-authentication-2026-10-29/VERIFICATION.json).

HS256 access tokens carry tenant/user, roles/permissions, issuer, audience, token
purpose and jti. Required claims, algorithm and signature are checked; expiration
is strict at the 15-minute boundary. The stateless HTTP chain verifies bearer
identity against the resolved community and denies tenant tokens on platform
routes. Default generated-user/form/basic/session fallback is disabled. Main
startup now requires a Base64 JWT_SECRET containing at least 32 decoded bytes;
native tests generate a separate per-process in-memory test key.

This is the access-token portion of 5b. No password-login, refresh, logout or me
endpoint is implemented yet; tests issue synthetic signed principals directly.
Next is the real tenant-aware login/refresh flow, rate limits and cookie/CSRF
contract, followed by RBAC, actor auditing, onboarding, async propagation and
full I1–I9. Full G-RLS, changed-line coverage and hosted CI remain open. No feature
module, push, PR, Docker or hosting change. Local SOP/Humanizer commits continue.

## P05 slice 5a verified — 29 October 2026

Active worktree: `backend/.local/persistence-acceptance` in the original checkout,
branch `feat/tenant-context`, based on persistence commit `c4ffbac`. Native PG16
verification passes **95 unit/architecture + 113 integration tests** with zero
failures/errors/skips. See [slice evidence](06_TESTING_EVIDENCE/2026-10-29_tenant_context.md)
and [structured audit](../audits/tenant-context-2026-10-29/VERIFICATION.json).

Production TenantContext now feeds the primary app datasource and Hibernate.
A one-connection pool proves A/B binding and cleanup, including unfinished and
aborted transactions. Binding/reset/rollback failures are tested to evict the
connection. Header resolution (dev/test), configured subdomains (prod) and
request-finally cleanup are implemented. Global slug lookup uses an explicit
annotated owner-role pool; ordinary JPA/JDBC remain on baiti_app. No super-admin
HTTP access or onboarding is inferred from that lookup seam.

Next: P05 slice 5b, real JWT authentication and rotating refresh tokens. The
current security chain still requires authenticated users but uses the skeleton
baseline; mock-user checks are not real-login evidence. JWT tenant matching,
RBAC, actor auditing, I8/I9 and complete G-RLS remain open, as do changed-line
coverage and hosted CI. Do not start feature modules. Docker/hosting remain
deferred. Local SOP/Humanizer commits are authorised; push is not.

## Persistence acceptance verified — 29 October 2026

P03/P04 local persistence acceptance now passes **59 unit/architecture + 100
integration tests**, with zero failures, errors or skips, on both a V30→V31
upgrade and a separate fresh V1–V31 database. V31 adds the six missing FK indexes
identified by the failing catalog regression. V1–V30 bytes remain unchanged.
See [the acceptance record](../audits/persistence-acceptance-2026-10-29/P04_ACCEPTANCE.json)
and [acceptance mapping](06_TESTING_EVIDENCE/2026-10-29_persistence_acceptance.md).

All 15 authored business unique indexes, the role-grant composite key, all 16
entity enum fields and the lazy-association contract have explicit checks.
Tenant cases use baiti_app; global JPA cases use a labelled test-only owner pool.
Timestamp auditing is exercised, while actor auditing remains the explicit P05
stub. Constraint tests do not establish service transition permissions.

Next: P05 slice 5a, production tenant propagation and pool return cleanup, followed
by authentication, RBAC, platform onboarding and complete I1–I9. G-RLS,
changed-line coverage, hosted CI and deployment remain open. Docker/hosting stay
deferred. Local commits remain authorised after SOP/Humanizer and checks;
publishing is not authorised. Earlier sections are dated checkpoints.

## Platform SQL boundary verified — 29 October 2026

Active branch `test/persistence-acceptance`, based on runtime commit `781a401`.
V30 implements the bounded global owner policies from
[ADR 0003](../adr/0003-explicit-platform-table-policies.md). The full suite passes
**58 unit/architecture and 53 integration tests**, with no failures/errors/skips,
on both a V29→V30 fixture and a separate empty V1–V30 target. All prior SQL hashes
are unchanged. See [policy evidence](../audits/persistence-acceptance-2026-10-29/VERIFICATION.json)
and [session history](02_SESSION_HISTORY/2026-10-29_platform_policy.md).

The migrator can select/insert/update global tenants/admins without becoming
superuser or BYPASSRLS; DELETE remains denied. Existing-row canaries prove app
global denial and role-escalation denial. Domain RLS still binds both roles.
The test fixtures are synthetic and explicitly provisioned through the intended
owner. This SQL path does not implement P05's HTTP caller/privileged-pool boundary
or its complete onboarding transaction.

Next: finish remaining P03/P04 uniqueness/enum and privileged entity-mapping
acceptance before production tenancy/authentication. Full G-RLS, changed-line
coverage, hosted CI and release remain open. Continuing local commits follow
SOP/Humanizer and checks; no push or PR is authorised or performed.

Earlier runtime/foundation sections below are dated checkpoints.

## Supported runtime verified — 29 October 2026

Branch `chore/supported-spring-baseline` is an isolated local worktree based on
foundation commit `1aec31c`. Boot 4.1.2 and springdoc 3.2.0 pass **58 unit/architecture
and 47 integration tests**, with zero failures/errors/skips. The old runtime guard
failed on Boot 3.3.5; the documented 3.5 bridge compiled before the 4.x adaptation.
A new empty native PG16 database also applied all 29 existing migrations; its
subsequent full fixture run passed the same 105 tests in 41.635 seconds.
See [ADR 0002](../adr/0002-supported-spring-baseline.md),
[runtime evidence](../audits/runtime-upgrade-2026-10-29/VERIFICATION.json) and
[the session record](02_SESSION_HISTORY/2026-10-29_supported_runtime_upgrade.md).

All SQL bytes remain unchanged. The inherited test-only tenant fixture does not
implement production tenancy. Remaining P03/P04 constraint/enum cases, the explicit
platform policy, P05, I1–I9, changed-line coverage, hosted CI and release remain open.
The foundation branch and unrelated research/files are preserved. No push or PR
has occurred. The owner authorises continuing local commits after SOP/Humanizer
and checks; keep the runtime upgrade as its own meaningful PR after foundation.

The earlier foundation checkpoint below is retained as dated baseline evidence.

## Verified native foundation — 29 October 2026

The complete native PostgreSQL 16.15 suite passes **57 unit/architecture +
45 integration tests**, with no failures, errors or skips. Source commits
`3c78d92`, `cb2399d`, `e2bb68c`, `aa126eb` and `2602fc4` cover the actor
correction, native harness, permission persistence, V29 and history protection.
See [the acceptance mapping](06_TESTING_EVIDENCE/2026-10-27_native_harness.md),
[structured audit](../audits/foundation-2026-10-29/VERIFICATION.json) and
[session record](02_SESSION_HISTORY/2026-10-29_foundation_checkpoint.md).

The owner authorises continuing local commits after the shared SOP, Humanizer
and relevant checks. Group related commits into meaningful PRs. No push or PR
has occurred; explicit publication authorisation remains required. Earlier
unrelated local research/file-organisation work is preserved.

P03/P04 acceptance still has explicit gaps. Test-only tenancy is not P05;
platform provisioning, complete constraint/enum coverage, all I1–I9, changed-line
coverage and hosted CI remain open. The next bounded step is the isolated
[supported-runtime upgrade](../adr/0002-supported-spring-baseline.md) before
production tenancy/authentication. Docker, hosting/VPS and deployment stay deferred.

The sections below are historical checkpoints and do not override this result.

> **Last Updated**: 2026-08-24 (P04 completed and committed at `9e6e22d`, `2b5cd7c` — compile & Spotless GREEN across 55 Java classes).
> **Updated By**: Antigravity AI (Reviewed manually by Faisal)
> **Evidence Basis**: Direct repository inspection, `cmd /c mvnw.cmd spotless:apply test-compile` (BUILD SUCCESS in 11.7s), and Git commit log.
> **Project name**: BAiTI (multi-tenant condominium management platform)

---

## Current Goal

Proceed to **Packet 05 (Security & Tenancy Wiring)**: implement JWT authentication filter, `TenantContext`, `@TenantId` multi-tenancy resolver, and Spring Security RBAC chain.

## What Changed 2026-08-23 (P03 Database Migrations V1–V28)

Authored all 28 Flyway SQL database migrations in `backend/src/main/resources/db/migration/` covering all 26 relational entities, tenant row-level security (RLS) enforcement, and append-only grants (commits `4e7e257`, `807e560`, `f82927c`).

## What Changed 2026-08-24 (P04 Core Domain Entities & Repositories)

Mapped all 26 relational tables to JPA entities extending `TenantAwareBaseEntity` with Hibernate 6 `@TenantId` and Spring Data JPA repositories across all 11 domain packages. Fixed `mvnw.cmd` single-quote path handling. Verified with `mvn spotless:apply test-compile` (BUILD SUCCESS, 55 classes) (commits `9e6e22d`, `2b5cd7c`).

## What Changed This Session (2026-07-07)

**The complete engineering blueprint now exists at `docs/blueprint/`** — nine documents + 19 AI implementation packets. It supersedes `MyComunity_PLAN.txt` and all older planning facts where they conflict (`docs/blueprint/00_REPOSITORY_INVENTORY.md §2`). Discovery corrected several defects in the old plan:

| Finding | Where fixed |
|---|---|
| PDF holds **23** tables, not 22; final schema = **26 relations** | blueprint 00 §3.1, 04 §2 |
| 8 additional PDF typos (incl. `premission_id`, `submitted at`, `update_at`, singular `block`/`notification`) | 04 §9 deviation register (complete list) |
| Migration ordering defect (`refresh_tokens` after RLS; numbering conflict §5.4 vs §8) | corrected sequence V1–V28, 04 §6 |
| **RLS would not have bound the table owner** — no migrator/app role split existed in any doc | 03 §6.2 dual roles + FORCE RLS + CI canary |
| `SET LOCAL` interceptor design was a no-op outside transactions | 03 §6.3 pool-safe `TenantAwareDataSource` |
| `payments.payment_method` free text vs `payment_methods` table | 04 §4.5 FK normalization |
| Missing SRS / use cases / access matrix / threat model / UAT / DR plans (2026-05-19 audit gaps) | blueprint docs 01, 02, 05, 06 |

## What Changed This Session (2026-07-08, session 2 — P02 authoring)

P02 (backend skeleton) was **authored and compile-verified**, but not yet committed (pending Faisal's
approval) and not yet runtime-verified (Docker daemon unavailable). Full detail in
`docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md`.

| Item | Status |
|---|---|
| `backend/` Maven project (Spring Boot 3.3.5 / Java 17) + wrapper (Maven 3.9.9) | CREATED |
| `DataSourceConfig` dual-role wiring (`baiti_app` pool + Flyway `baiti_migrator` via props) | CREATED |
| `SecurityConfig` (`/actuator/health` permitAll until P05) + `StartupDiagnostics` (logs current_user) | CREATED |
| `application.yml` + dev/test/prod profiles (ddl-auto validate, prod no secret defaults) | CREATED |
| `HealthIT` (singleton PG16 Testcontainer, dual-role, health UP) | CREATED (not executed) |
| `mvn test-compile` = BUILD SUCCESS; Spotless clean; 5 classes compiled | **VERIFIED** |
| `./mvnw verify` (HealthIT) + `spring-boot:run` boot proof + compose role checks | **UNVERIFIED — Docker-gated** |

## What Changed 2026-07-25 (frontend strategy session — paper only)

`docs/plans/FRONTEND_FOUNDATION_v1.md` (DRAFT) now exists: IA (one SPA, three
role-shaped surfaces), five journey wireflows, design-system/token + tenant
theming architecture, RN-portability guardrails, phased roadmap gated behind
G-RLS + Anep ratification, and a sign-off register (D-A1…A7 for Anep;
D-F1…F3 for Faisal — note **D-F2: BigDecimal must serialise as JSON string
before the first frozen OpenAPI contract**). No code, no commits. Details:
`02_SESSION_HISTORY/2026-07-25_frontend_foundation_strategy.md`.

## Current Blockers (updated 2026-07-08, session 2)

| Blocker | Gate | Status |
|---|---|---|
| Dev environment | P00 | **DONE with one deferral** — Java 21 ✓, Maven 3.9.16 installed ✓, Node 24 ✓, git ✓, gh (FaisalHanafi98) ✓; **Docker daemon not starting — deferred by user (installation problem)**; required again now for P02 DoD (Testcontainers) and P01 residue (compose role checks). Evidence: `docs/audits/PHASE0_VERIFICATION.md` |
| P02 DoD (HealthIT + boot proof) | P02 | **BLOCKED on Docker** — `./mvnw verify` and `spring-boot:run` need the daemon; compile + Spotless already GREEN |
| Folder rename → `baiti` | G-NAME | **APPROVED**; physical rename blocked by the running session's file lock — run after closing the session: `Rename-Item "...\Anep's Project (Baiti)" -NewName "baiti"` |
| Anep alignment | G-ANEP | **CLEARED** — `meeting/05_OUTCOME.md` (user confirmation) |
| GitHub repo location | G-PUSH | **DECIDED** — `FaisalHanafi98/baiti` private; actual push still needs explicit instruction |
| Deployment target | D3 | **DECIDED** — Fly.io SG (used at P18) |

## Current Code / Database / Testing State

**P02 backend skeleton exists** (untracked, uncommitted): `backend/` Maven project with 4 main
classes + `HealthIT`; `mvn test-compile` = BUILD SUCCESS; Spotless clean. **No runtime verification
yet** — `HealthIT` not executed (Docker down). **No database** has ever run (Docker never came up).
`infra/docker-compose.yml` + `infra/db-init/01_roles.sh` still unverified. No migrations yet (P03).

## SDLC Phase Status (blueprint milestones)

| Milestone | Status |
|---|---|
| Blueprint (this package) | **DONE 2026-07-07** |
| M0 environment (P00) | **DONE** (Docker deferred) |
| M1 foundation (P01–P03) | **IN PROGRESS** — P01 done (commit `467d574`); P02 authored (compile-verified, Docker-gated DoD open, uncommitted); P03 not started |
| M2 security core (P04–P05, G-RLS) | NOT STARTED |
| M3 rails (P06–P07) | NOT STARTED |
| M4 v1.0 modules (P08–P12) | NOT STARTED |
| M5 hardening · M6 go-live · M7 v1.x | NOT STARTED |

## Next 5 Recommended Actions

1. **User**: resolve the Docker daemon (installation problem) — it unblocks the P02 DoD and the P01 compose role checks.
2. **Agent**: once Docker is up, run U1–U4 (`docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md §5`): `./mvnw verify` (HealthIT) → `spring-boot:run` boot proof (current_user=baiti_app) → compose role checks; append results to the evidence file.
3. **Faisal**: review the P02 files + evidence; approve the commit message; then commit (per CREAMS SOP — no auto-commit).
4. Execute **P03** — all 28 migrations V1–V28 with `MigrationIT` (closes the `fail-on-missing-locations` relaxation).
5. Execute **P04–P05** — entities + the security/tenancy core, exiting at **G-RLS** with the isolation suite green.

## Do-Not-Repeat List (updated)

Everything from the previous list still applies (no PDF typos, no `git add -A`, no pushes, no auto-commits, no editing applied migrations, TDD always, no code in P00/P01) **plus**:
- Do NOT treat `MyComunity_PLAN.txt` migration numbering as current — `docs/blueprint/04_DATABASE_DESIGN.md §6` is the only sequence.
- Do NOT run the app and Flyway as the same DB role — dual-role rule (blueprint 03 §6.2).
- Do NOT start any feature module before gate G-RLS evidence exists.
- Do NOT create new artifacts under the MyComunity name.

# P19 — Household verification, ownership and effective-dated billing liability

> **Status: DRAFT — NOT EXECUTABLE.** This packet is a work order for owner
> review. It must not be executed until the owner ratifies the blueprint changes
> listed in the design note and answers the decisions in §11 of
> [P19_HOUSEHOLD_LIABILITY_DESIGN_2026-12-09.md](../../plans/P19_HOUSEHOLD_LIABILITY_DESIGN_2026-12-09.md).
> The executor protocol in this directory still applies.

**Objective**: A committee clerk can verify who lives at a landed unit, record
who owns it, approve who is liable for a charge on a date, issue a bill with an
immutable payer snapshot, correct a wrong bill without deleting history, and let
each payer read back only their own statement.

**Scope**
- In: evidence-backed self-service residency verification; a retained
  `STAFF_OFFLINE` clerk entry; effective-dated ownership;
  effective-dated billing accounts and enrollments; bill payer/period snapshot;
  cancel/replace for unpaid bills; credit request and approval; payer-scoped
  read-back; payment by a party without a resident row; exact-string money
  requests; the six new permissions and their default grants.
- Out: proration/split billing; payment reversal, refunds and paid-bill credit
  balances; bank reconciliation; gateway checkout; recurring billing; reserve
  planning; WhatsApp/email delivery; canonical address master data; bulk
  enrollment import; the transparency ledger (P20).

**Dependencies**: P08, P09, P10. P18 remains separate release work and is not a
blocker for P19. **Requirements**:
FR-PROP-04; FR-RES-01…04 plus the new verification/ownership requirements;
FR-FIN-01…07 plus the new liability/correction requirements; FR-FIN-06 exact
money. **Matrix rows**: `RESIDENCY_SUBMIT_OWN`, `RESIDENCY_VERIFY`,
`OWNERSHIP_MANAGE`, `BILLING_ENROLLMENT_MANAGE`,
`BILLING_ENROLLMENT_APPROVE`, `BILL_CORRECTION_APPROVE`, plus the existing
`BILL_MANAGE`, `BILL_READ_ALL`, `BILL_READ_OWN`, `PAYMENT_RECORD`,
`PAYMENT_READ_OWN`.

## 1. Baseline and stop conditions

Baseline: canonical `baiti` checkout on `igumi` at `ab027a0`; Flyway V1–V33;
PostgreSQL 16; Corretto 21; Node 22/24 as provided by the local runner. The
working tree may contain unrelated modified and untracked planning material.
Never stage it with `git add -A`.

Stop and return to the owner if any of these is unresolved:

1. The committee has not decided the default liable party (owner, occupant, or
   named party). Implement no default enrollment; do not guess.
2. The committee wants a mid-period split. P19 implements the next-period rule
   only. Split billing needs its own design and rounding rule.
3. The committee rejects the `SETTLED` status. Do not add V39/V40 until a
   replacement status or balance-only rule is approved.
4. Evidence types, consent, access or retention are unresolved. Keep
   self-upload disabled in production; staff-only evidence may proceed.
5. The existing `POST /api/residents` behaviour must remain available. P19 keeps
   it as the labelled `STAFF_OFFLINE` path and adds the self-service
   verification flow beside it. If the owner wants to remove the clerk path,
   stop and re-scope the migration and browser journeys.

## 2. Migration plan V34–V40

Every new table follows the existing tenant pattern: `tenant_id`, audit columns,
`UNIQUE (tenant_id, id)`, same-tenant composite foreign keys, indexes leading
with `tenant_id`, `ENABLE`/`FORCE` row-level security and a `tenant_isolation`
policy. Do not edit V1–V33.

| Version | Contents |
|---|---|
| **V34** | `document_objects`, RLS, indexes. Reuse `StorageService`; JPG/PNG/PDF, 5 MB, magic bytes, SHA-256. |
| **V35** | `billing_parties`; `residents.party_id`, `occupancy_started_on`, `occupancy_ended_on`; backfill one party per distinct user plus one per resident without a user, then link every resident. RLS. |
| **V36** | `unit_ownerships`, RLS, current-ownership partial unique index. |
| **V37** | `residency_verifications`, RLS, pending-claim partial unique index. |
| **V38** | `billing_accounts`, `billing_enrollments`, RLS, overlap exclusion constraint; `CREATE EXTENSION btree_gist`. |
| **V39** | `bills` account/enrollment/party/period/replacement columns; backfill `period_start`/`period_end` from `billing_month`; replace the old unit/month/type unique constraint with a partial unique index on non-cancelled bills; add `SETTLED` to the status CHECK; `payments.payer_party_id`, nullable `resident_id`, backfill from `residents.party_id`, party-or-resident CHECK. |
| **V40** | `bill_credit_requests`, `bill_credits`, RLS, append-only grant on `bill_credits`. |

Schema details, column types and constraint names are in §5 of the design note.
Do not improvise names: the constraint tests will assert them.

Backfill rules:

- `billing_parties`: one party per distinct `user_id`, plus one per resident
  without a user, copying name/email/phone; link every resident with that user
  to the same party. This respects `uq_billing_parties_user`.
- Existing bills keep `liable_party_id NULL`, `billing_account_id NULL`,
  `billing_enrollment_id NULL` and `payer_resolved_on NULL`. They remain
  unit-scoped legacy rows. Do **not** fabricate an enrollment.
- Existing `resident_type = 'OWNER'` rows do not create `unit_ownerships`.
  Ownership must be recorded and verified for each unit before an owner-basis
  enrollment can be approved.
- Existing residents keep `occupancy_started_on NULL`. A tenant-basis
  enrollment must ask the operator to confirm the start date and write it once;
  the service must not infer it from `created_at` or `updated_at`.
- Existing payments set `payer_party_id` from the linked resident's party and
  keep `resident_id`.
- No account or enrollment is auto-created for existing units. The committee
  enrolls units explicitly before the first P19 billing run.

## 3. Backend slices

### Slice A — Evidence and identity

**Files to create**
- `backend/src/main/java/my/baiti/household/`:
  `DocumentObject`, `DocumentObjectRepository`, `DocumentService`,
  `DocumentController`, `BillingParty`, `BillingPartyRepository`,
  `BillingPartyService`, `BillingPartyController`,
  `UnitOwnership`, `UnitOwnershipRepository`, `UnitOwnershipService`,
  `UnitOwnershipController`,
  `ResidencyVerification`, `ResidencyVerificationRepository`,
  `ResidencyVerificationService`, `ResidencyVerificationController`,
  and request/response records.
- `backend/src/main/java/my/baiti/system/HouseholdActivity.java` and an
  `append(HouseholdActivity)` listener in `TenantActivityWriter`.

**Files to modify**
- `PermissionCatalog.java`: `RESIDENCY_SUBMIT_OWN`, `RESIDENCY_VERIFY`,
  `OWNERSHIP_MANAGE`.
- `DefaultRoleGrants.java`: Admin gets all three; Manager gets
  `RESIDENCY_VERIFY` and `OWNERSHIP_MANAGE`; Resident gets
  `RESIDENCY_SUBMIT_OWN`.
- `Resident.java`, `ResidentResponse.java`, `ResidentService.java` for
  `partyId` and occupancy dates.
- `backend/src/test/resources/fixtures/permission-matrix.csv`.

**Rules**
- Upload a document first, then submit a verification referencing its id.
- The document purpose must match the record (`RESIDENCY_PROOF`,
  `OWNERSHIP_PROOF` or `ENROLLMENT_PROOF`); a mismatched reference is `400`.
- Self-submission requires `RESIDENCY_SUBMIT_OWN`; staff submission requires
  `RESIDENT_MANAGE`.
- Submission creates or reuses a `billing_parties` row for the subject; a
  self-service submission uses the caller's `user_id`, and a second party for
  the same user is `409`.
- A reviewer with `RESIDENCY_VERIFY` decides a self-service claim;
  reviewer ≠ submitter.
- A self-service `OWNER` approval requires a current verified `unit_ownerships`
  row for the same party and unit.
- Approval creates exactly one active resident with `occupancy_started_on` and
  links `resident_id`; rejection creates none.
- A decided verification is immutable.
- Approval writes no billing enrollment.
- Evidence access is uploader or a verification permission; foreign ids are a
  neutral `404`.
- `POST /api/residents` remains the clerk path: it writes a
  `source = STAFF_OFFLINE` verification and the resident in one transaction,
  records the actor as submitter and reviewer, allows a missing uploaded
  document, creates or reuses the `billing_parties` row, sets
  `occupancy_started_on`, and writes no billing enrollment. It is visibly
  labelled in the UI.
- Updating a resident's linked user also updates the party's `user_id` when
  that party has no other user link; a duplicate party-user link is `409`.

### Slice B — Liability and billing

**Files to create**
- `backend/src/main/java/my/baiti/finance/`:
  `BillingAccount`, `BillingAccountRepository`, `BillingAccountService`,
  `BillingAccountController`,
  `BillingEnrollment`, `BillingEnrollmentRepository`,
  `BillingEnrollmentService`, `BillingEnrollmentController`,
  `BillCreditRequest`, `BillCreditRequestRepository`,
  `BillCredit`, `BillCreditRepository`, `BillCreditService`,
  `BillCorrectionService`, and request/response records.

**Files to modify**
- `Bill.java`, `BillResponse.java`, `BillService.java`, `BillController.java`,
  `BillRepository.java`, `ArrearsEntryResponse.java`.
- `Payment.java`, `PaymentResponse.java`, `PaymentService.java`,
  `PaymentController.java`, `PaymentRepository.java`.
- `CreateBillRequest.java`, `BulkBillRequest.java`, `BulkBillResponse.java`,
  `CreatePaymentRequest.java`: money fields become strings with a
  `^\d{1,10}(\.\d{1,2})?$` pattern and a service parse to `BigDecimal`.
- `PermissionCatalog.java`: `BILLING_ENROLLMENT_MANAGE`,
  `BILLING_ENROLLMENT_APPROVE`, `BILL_CORRECTION_APPROVE`.
- `DefaultRoleGrants.java`: Admin gets all three; Manager gets
  `BILLING_ENROLLMENT_MANAGE` only.
- `FinanceActivity.Action`: add `BILL_REPLACED`, `BILL_CREDIT_REQUESTED`,
  `BILL_CREDIT_APPROVED`, `BILL_CREDIT_REJECTED`.
- `Bill.Status`: add `SETTLED`.
- `backend/src/main/java/my/baiti/system/jobs/OverdueBillsJob.java` and the
  overdue sweep: skip fully credited bills and notify only the liable party.
- `frontend/src/api/types.gen.ts` only through `npm run generate:api`.

**Rules**
- A bill resolves the active enrollment covering `period_start`; no enrollment
  is `409 BILLING_ENROLLMENT_REQUIRED`.
- The bill stores `liable_party_id`, `billing_enrollment_id`, `period_start`,
  `period_end`, `payer_resolved_on` and `replaces_bill_id`.
- `period_start = billing_month` (first day); `period_end` is the last day of
  that month.
- Cancel/replace is allowed for `UNPAID` or `OVERDUE` bills with no payments and
  no approved credits. The original becomes `CANCELLED` with a reason; the
  replacement links through `replaces_bill_id`.
- A payer override on a replacement requires
  `BILL_CORRECTION_APPROVE` and an active enrollment for the new party covering
  the period.
- A credit request is `PENDING`; approval inserts one append-only
  `bill_credits` row and flips the request in one transaction under a bill lock.
- A credit cannot exceed `amount - payments - approved credits`.
- A payment cannot exceed `amount - payments - approved credits`; the existing
  overpayment guard must include credits.
- A fully credited bill transitions to `SETTLED`; it is not `PAID`.
- A payment names `payerPartyId`; `residentId` is optional. The payer need not
  be a resident of the unit.
- Payer read-back is by party user, not by active unit. Legacy rows with
  `liable_party_id NULL` remain visible to active unit residents until the
  committee migrates them.
- Notifications go to the liable party's linked user only, never to every
  resident of the unit.

### Slice C — API and OpenAPI

| Method | Path | Authority | Notes |
|---|---|---|---|
| `POST` | `/api/documents` | authenticated tenant user | Multipart evidence; returns id. |
| `GET` | `/api/documents/{id}` | uploader or verifier permission | `nosniff`; no public URL. |
| `GET` | `/api/billing-parties` | `BILLING_ENROLLMENT_MANAGE`, `PAYMENT_RECORD` or `BILL_READ_ALL` | Paged search for the enrollment/payment picker. |
| `POST` | `/api/billing-parties` | `RESIDENT_MANAGE` or `BILLING_ENROLLMENT_MANAGE` | Create an absent owner/company party without a user. |
| `POST` | `/api/residency-verifications` | `RESIDENCY_SUBMIT_OWN` or `RESIDENT_MANAGE` | JSON referencing a document. |
| `GET` | `/api/residency-verifications` | `RESIDENCY_VERIFY` | Paged queue. |
| `GET` | `/api/residency-verifications/my` | `RESIDENCY_SUBMIT_OWN` | Own claims only. |
| `POST` | `/api/residency-verifications/{id}/decision` | `RESIDENCY_VERIFY` | Verify/reject with reason. |
| `GET` | `/api/units/{unitId}/ownerships` | `UNIT_READ_ALL` or `OWNERSHIP_MANAGE` | Current and history. |
| `POST` | `/api/units/{unitId}/ownerships` | `OWNERSHIP_MANAGE` | Pending claim. |
| `POST` | `/api/ownerships/{id}/decision` | `OWNERSHIP_MANAGE` | Recorder ≠ verifier. |
| `POST` | `/api/units/{unitId}/billing-accounts` | `BILLING_ENROLLMENT_MANAGE` | Create one account per unit/purpose. |
| `GET` | `/api/billing-accounts/{id}/enrollments` | `BILLING_ENROLLMENT_MANAGE` or `BILL_READ_ALL` | History. |
| `POST` | `/api/billing-accounts/{id}/enrollments` | `BILLING_ENROLLMENT_MANAGE` | Creates `DRAFT`. |
| `POST` | `/api/billing-enrollments/{id}/decision` | `BILLING_ENROLLMENT_APPROVE` | Approve/reject; approver ≠ requester. |
| `POST` | `/api/bills/{id}/replace` | `BILL_MANAGE`; payer override needs `BILL_CORRECTION_APPROVE` | Unpaid only. |
| `POST` | `/api/bills/{id}/credit-requests` | `BILL_MANAGE` | Amount ≤ outstanding. |
| `GET` | `/api/bills/{id}/credit-requests` | `BILL_READ_ALL` or the payer | Payer sees approved only. |
| `POST` | `/api/bill-credit-requests/{id}/decision` | `BILL_CORRECTION_APPROVE` | Approver ≠ requester. |
| `GET` | `/api/bills/my` | `BILL_READ_OWN` | Party-scoped, legacy fallback. |
| `GET` | `/api/payments/my` | `PAYMENT_READ_OWN` | Party/resident-scoped. |
| `POST` | `/api/bills/{billId}/payments` | `PAYMENT_RECORD` | `payerPartyId`; optional resident. |

OpenAPI must be regenerated from the authenticated `/v3/api-docs` with the
request-specific servers entry omitted. Commit the frozen snapshot and the
generated TypeScript client together.

## 4. Frontend slices

**Files to create**
- `frontend/src/people/ResidencyVerification.tsx` — applicant submit/status.
- `frontend/src/people/VerificationQueue.tsx` — staff review with evidence.
- `frontend/src/finance/Ownership.tsx` — unit ownership history/claim.
- `frontend/src/finance/Enrollments.tsx` — account and effective-dated
  enrollment, approver/status.
- `frontend/src/finance/MyStatement.tsx` or an equivalent payer statement view.
- Tests: `frontend/tests/household.test.tsx`,
  `frontend/tests/liability.test.tsx`,
  `frontend/tests/browser/household_liability.spec.ts`.

**Files to modify**
- `frontend/src/finance/Bills.tsx`:
  - send `amount`/`amountPaid` as the validated trimmed string, never
    `Number(...)`;
  - show payer, period, enrollment, replacement lineage and credits;
  - add the `SETTLED` chip and i18n copy;
  - replace the resident-only payment selector with a party selector;
  - add the credit request/approval and replacement flows.
- `frontend/src/finance/BillStatusChip.tsx`, `ArrearsPage.tsx` and
  `frontend/src/finance/money.ts` for `SETTLED`, credits and exact strings.
- `frontend/src/App.tsx` routes and navigation.
- `frontend/src/api/errors.ts` for new error codes.
- i18n dictionaries (BM/EN) for all new keys.
- `frontend/src/people/Residents.tsx` if registration now goes through
  verification; keep the existing clerk path labelled `STAFF_OFFLINE`.

WCAG 2.2 AA and MyDS patterns apply: labelled fields, keyboard operation,
visible focus, `role="alert"` errors, reduced-motion-safe transitions, no
color-only status.

## 5. Failing tests first

Write these tests and watch them fail before production code. Names are
normative.

### Backend integration

| Test | Red reason |
|---|---|
| `HouseholdVerificationIT.pendingClaimCreatesNoResidentOrPortalAccess` | No verification table or endpoint. |
| `HouseholdVerificationIT.selfReviewIsRejectedForSelfServiceClaims` | No submitter/reviewer distinction. |
| `HouseholdVerificationIT.selfServiceOwnerClaimRequiresVerifiedOwnership` | Ownership is only a resident type. |
| `HouseholdVerificationIT.approvalCreatesOneActiveResidencyWithStartDate` | Residents have no dates or party link. |
| `HouseholdVerificationIT.decidedClaimIsImmutable` | No decided-state guard. |
| `HouseholdVerificationIT.staffOfflineEntryIsLabelledAndCreatesNoDebt` | No source label or verification row. |
| `BillingLiabilityIT.activeEnrollmentsCannotOverlap` | No enrollment table or exclusion constraint. |
| `BillingLiabilityIT.billSnapshotsPayerAtPeriodStart` | Bills have no payer or period. |
| `BillingLiabilityIT.midPeriodChangeDoesNotMoveIssuedBill` | No snapshot. |
| `BillingLiabilityIT.billWithoutEnrollmentIs409` | Bills can be issued to any unit. |
| `BillingLiabilityIT.replacementKeepsOriginalAndLinks` | Old unique constraint and no replacement column. |
| `BillingLiabilityIT.cancelBlockedWhenPaymentExists` | Current cancel only checks `UNPAID`. |
| `BillingLiabilityIT.cancelBlockedWhenCreditExists` | No credits. |
| `BillingLiabilityIT.overdueBillWithoutPaymentsCanBeReplaced` | Current cancel only accepts `UNPAID`. |
| `BillingLiabilityIT.creditCannotExceedOutstanding` | No credit ledger. |
| `BillingLiabilityIT.creditApproverMustDifferFromRequester` | No approval rule. |
| `BillingLiabilityIT.fullyCreditedBillIsSettled` | No `SETTLED` status or balance rule. |
| `BillingLiabilityIT.absenteeOwnerCanPayWithoutResidentRow` | `payments.resident_id` is `NOT NULL`. |
| `BillingLiabilityIT.payerSeesOnlyOwnBills` | Own-scope is unit-based. |
| `BillingLiabilityIT.legacyBillRemainsVisibleToActiveUnitResident` | No legacy compatibility rule. |
| `BillingLiabilityIT.overdueJobSkipsFullyCreditedBill` | Overdue transition does not consider credits. |
| `BillingLiabilityIT.moneyRequestAcceptsExactStringAndRejectsExtraDecimals` | Request money fields are numbers. |
| `BillingLiabilityIT.legacyResidentStartDateMustBeConfirmedBeforeEnrollment` | Existing residents have no occupancy start date. |

### Existing suites to extend

| Test | Change |
|---|---|
| `TenantIsolationIT` | I2 probes for documents, verifications, ownerships, enrollments, bills and credit requests; positive same-tenant controls. |
| `PermissionMatrixIT` | New rows for the six permissions and own-scope allow/deny. |
| `MigrationIT` | Fresh V1→V40 and V33→V40 upgrade; V1–V33 hashes unchanged. |
| `PersistenceConstraintIT` | New named constraints: `uq_billing_parties_user`, `uq_unit_ownerships_current_party`, `uq_residency_verifications_pending`, `ex_billing_enrollments_no_overlap`, `uq_bills_active_unit_month_type`, `uq_bills_replacement`, `ck_payments_party_or_resident`, `ck_bill_credit_requests_self_approval`, `uq_bill_credits_request`, `bills_status_check`. |
| `ResidentAndFamilyIT` | Existing `POST /api/residents` still works and now writes a `STAFF_OFFLINE` verification; move-out writes `occupancy_ended_on`; family scope unchanged. |
| `ResidentAndFamilyIT.partyUserLinkFollowsResidentUpdate` | Party and resident user links can diverge. |
| `ArchitectureTest` | New packages stay within the module boundaries; no controller-to-repository shortcut. |

### Frontend

| Test | Red reason |
|---|---|
| `household.test.tsx` | No verification form, queue or permission gate. |
| `liability.test.tsx` | No ownership/enrollment form or approval status. |
| `bills.test.tsx` | Number conversion, no payer/period/replacement/credit controls, no `SETTLED` chip. |
| `household_liability.spec.ts` | No Chrome journey for owner + tenant + enrollment + bill + correction + payer read-back. |
| `journey_j1.spec.ts`, `people.spec.ts`, `facilities_flow.spec.ts` | Existing clerk resident creation must keep working through the retained `STAFF_OFFLINE` path. |

## 6. Acceptance criteria

| ID | Criterion |
|---|---|
| AC1 | A resident can submit an evidence-backed self-service claim; a different reviewer can verify or reject it; the submitter cannot decide it. |
| AC2 | A pending or rejected claim creates no active residency and no portal access. |
| AC3 | A self-service `OWNER` claim cannot be verified without current verified ownership for the same party and unit. |
| AC4 | A verified residency records a start date; move-out records an end date; existing rows remain backward-compatible. |
| AC4a | The existing clerk `POST /api/residents` path still works, is labelled `STAFF_OFFLINE`, records the actor, and creates no billing enrollment. |
| AC5 | An enrollment has an account, a liable party, a basis, effective dates and an approver; active enrollments cannot overlap. |
| AC6 | A bill resolves and snapshots the active enrollment covering its period start; an unenrolled unit returns `409`. |
| AC7 | A later enrollment change does not alter an issued bill's payer. |
| AC8 | An unpaid or overdue bill with no payments/credits can be cancelled and replaced; the original remains `CANCELLED` and the replacement links to it. |
| AC9 | A bill with any payment or approved credit cannot be cancelled. |
| AC10 | A credit request needs a different approver and cannot exceed outstanding; approval is append-only and the balance nets correctly. |
| AC11 | A fully credited bill becomes `SETTLED`, is not payable, and is skipped by the overdue job. |
| AC12 | An absentee owner can pay without a resident row; the payment records the payer party. |
| AC13 | A payer sees only their own bills, payments and approved credits; staff with `BILL_READ_ALL` see all; cross-tenant is `404`. |
| AC14 | Legacy bills with no payer remain visible to active unit residents until migrated; the fallback is explicit and tested. |
| AC15 | Money request fields are exact strings; the UI sends the validated text, not a JavaScript number; OpenAPI and the generated client match. |
| AC16 | Notifications for a bill or overdue transition go only to the liable party's linked user. |
| AC17 | V1→V40 and V33→V40 both migrate cleanly; V1–V33 bytes are unchanged; all new tables are FORCE-RLS and composite-FK bound. |
| AC18 | The existing isolation, permission, architecture, frontend and browser suites remain green. |

## 7. Verification commands

Run from the canonical checkout. The native settings file must already exist per
`docs/testing/NATIVE_POSTGRES.md`; never use a dev database as fallback.

```powershell
git status --short --branch

# Focused backend red/green
$tests = @(
  'HouseholdVerificationIT',
  'BillingLiabilityIT',
  'TenantIsolationIT',
  'PermissionMatrixIT',
  'MigrationIT',
  'PersistenceConstraintIT'
)
./tools/testing/Invoke-NativeTests.ps1 -IntegrationTests $tests

# Full backend regression and changed-line coverage
./tools/testing/Invoke-NativeTests.ps1

# Frontend contract and checks
npm.cmd --prefix frontend run generate:api
git diff --exit-code -- frontend/src/api/types.gen.ts
npm.cmd --prefix frontend run lint
npm.cmd --prefix frontend run typecheck
npm.cmd --prefix frontend test
npm.cmd --prefix frontend run build

# Browser journey (supply the current fixture credentials outside Git)
$env:BAITI_DEV_API = '<dev backend URL>'
$env:BAITI_BROWSER_INITIAL_PASSWORD = '<first-use password>'
$env:BAITI_BROWSER_REPLACEMENT = '<replacement password>'
$env:BAITI_BROWSER_OTHER_PASSWORD = '<second tenant password>'
npm.cmd --prefix frontend run test:browser -- tests/browser/household_liability.spec.ts

git diff --check
```

Expected evidence to file under
`docs/ai-context/06_TESTING_EVIDENCE/<date>_p19_household_liability.md`:
commands, exit codes, test counts, zero failures/skips, coverage for changed
Java lines, the OpenAPI path diff, the browser result and the synthetic
reconciliation from §7 of the design note.

## 8. Evidence and session duties

At completion:

1. Update `docs/ai-context/01_CURRENT_STATUS.md`.
2. Add `docs/ai-context/02_SESSION_HISTORY/<date>_p19_household_liability.md`.
3. File the testing evidence above.
4. Update `docs/ai-context/04_DATABASE_STATE/` with V34–V40.
5. Update `docs/ai-context/08_DOC_ALIGNMENT/docs_vs_code_alignment.md`.
6. Update the packet index and the implementation roadmap.
7. Stage explicit paths only. Draft commit messages with the shared SOP and
   Humanizer. Do not push without explicit instruction.

## 9. Rollback considerations

- Migrations are forward-only; never edit an applied migration.
- All new columns on existing tables are nullable, so the previous application
  can read the schema. The old application will not understand `SETTLED` rows;
  do not roll back after credits are used unless those rows are cleared by an
  approved forward repair, not by a destructive reset.
- The partial unique index preserves the old duplicate guard for all
  non-cancelled bills. A cancelled original no longer blocks its replacement.
- Keep the legacy unit-scoped fallback until the committee has enrolled every
  billed unit and the existing bills have an approved payer backfill.
- Document uploads are stored under the tenant key; deleting a row without the
  file would orphan it. Use the existing `deleteQuietly` on failed transactions
  and never expose a key.

## 10. Suggested staging groups

1. Documentation only: this packet, the design note, blueprint changes,
   ai-context updates.
2. Schema V34–V40 plus `MigrationIT` and `PersistenceConstraintIT`.
3. Household verification backend plus `HouseholdVerificationIT`.
4. Billing liability, correction and read-back backend plus
   `BillingLiabilityIT`.
5. Frontend verification/enrollment/statement plus Vitest.
6. Browser journey and evidence.

Do not combine the documentation ratification with the first migration commit
unless the owner explicitly asks.

## 11. Decisions required before execution

Copy the ten questions from §11 of the design note into the owner review. The
minimum blocking set is:

1. Default liable party per unit (or “no default; explicit enrollment only”).
2. Mid-period rule: next period, or a specific split/proration method.
3. Who may verify a claim, and whether the submitter may ever verify it.
4. Who may approve an enrollment, credit or replacement, and the thresholds.
5. Whether an occupant may see the owner's charges for the same unit.
6. Evidence types, access and retention.
7. `SETTLED` versus another label for a fully credited bill.
8. The enrollment cut-off for the first P19 billing run.

If the owner answers “no default”, the packet is still executable: every unit
must be enrolled before it can be billed, and bulk billing reports unenrolled
units as skipped. If the owner answers “split the period”, stop; that is a
different packet.

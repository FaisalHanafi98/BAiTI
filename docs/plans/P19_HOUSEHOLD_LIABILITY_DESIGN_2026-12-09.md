# P19 — Household identity, ownership and effective-dated billing liability

> **Status:** DRAFT design and work order for owner review. Not executable until
> the blueprint changes in §8 are ratified. This pass changed documentation only;
> no migration, production code or test was altered, and no test was run.
>
> **Date:** 2026-12-09
> **Checkout:** canonical `baiti` checkout on `igumi` at `ab027a0`. The 18
> modified tracked files and 189 untracked files present at handoff were left
> untouched.
> **Companion packet:** [PACKET_19_household_liability.md](../blueprint/08_ai_packets/PACKET_19_household_liability.md)

## 0. Bottom line

BAiTI can register a resident against a unit and issue a bill against that unit.
It cannot yet answer the three questions a landed residents' association must
answer for every household:

1. Who lives at this address?
2. Who owns it?
3. Who owes this particular charge on this particular date?

The current schema answers none of them with evidence or history. A residency is
a mutable row with no start date. An owner can only be represented as an
occupant, so an absentee owner cannot be billed. A bill belongs to a unit and has
no payer snapshot, no service period and no replacement lineage. A payment must
name a resident of that unit, so an owner without a residency cannot pay. Every
active portal account in the unit can see every bill for that unit.

P19 separates **identity**, **occupancy**, **ownership** and **liability**. It
adds evidence-backed residency verification, effective-dated ownership, an
effective-dated billing enrollment, an immutable payer snapshot on each bill,
party-scoped read-back, and a correction path that keeps the original bill.

The most constraining decision is a business decision, not a technical one: the
committee must decide, per unit, whether the owner or the occupant is liable for
the maintenance charge, and whether a mid-period change is prorated. P19 can
encode either answer, but it must not invent one. Until that decision exists,
P19 should create no default enrollment and should block billing for an
unenrolled unit rather than guess a debtor.

## 1. Resume report

| Item | Current position |
|---|---|
| Current goal | Turn the landed-RA and effective-dated liability research into a reviewable P19 work order. |
| Current blocker | The committee has not stated the default liable party, the mid-period rule, or the approval thresholds. These are product decisions, not engineering gaps. |
| Current repo state | `igumi` at `ab027a0`; working tree already carried unrelated modified and untracked planning material. |
| Current database state | PostgreSQL 16.15 locally; Flyway V1–V33 applied. No P19 migration exists. |
| Docs/code alignment | P00–P17 are implemented with dated local evidence; P18 is partly verified; the packet directory ends at P18. The consolidated ERD and readiness plan are proposals, not schema authority. |
| Known deviations | The current bill model has no payer, period or correction lineage. The current payment request requires a resident. The current OpenAPI request money fields are numbers while responses are strings. These are documented below, not silently fixed. |
| Immediate safe next action | Ratify or reject the P19 domain decisions in §10, then implement the first failing tests named in the packet. |
| Actions requiring user confirmation | Default liable party per unit; proration rule; credit approval threshold; whether an occupant may see the owner's charges; evidence types and retention; `SETTLED` status wording. |

## 2. What is implemented and independently verified

| Area | Evidence available at handoff | What this design may rely on |
|---|---|---|
| P09 resident registration, move-out and J1 | Dated local Chrome acceptance run, 10/10 specs; source inspection in this pass | The existing `Resident`, `ResidentService`, `ResidentController` and occupancy hook. |
| P10 finance | Dated finance evidence; hosted CI | Existing bills, payments, methods, arrears, audit events and OpenAPI snapshot. |
| P18 release readiness | Local container/runbook artifacts and a scratch restore; hosted CI green on `ab027a0` | No P19 dependency on deployment. |
| P19 | None | This document and the draft packet only. |

This pass inspected source and documentation. It did **not** rerun the Java,
frontend or Chrome suites, and it did not connect to the database.

## 3. Current behaviour verified in source

| Fact | Source | Consequence for P19 |
|---|---|---|
| A resident belongs to exactly one unit and has only `ACTIVE` or `MOVED_OUT` | `backend/src/main/resources/db/migration/V11__residents.sql`; `backend/src/main/java/my/baiti/people/Resident.java` | No occupancy dates, no verification status, no evidence. Move-out is a status flip with no effective date. |
| A resident may link to a user or exist without one | `V11__residents.sql`; `CreateResidentRequest.java` | The model supports residents without portal accounts, but not absent owners. |
| Unit status is derived from whether any active resident exists | `backend/src/main/java/my/baiti/people/ResidentService.java:146`, `:192`; `V10__units.sql` | Occupancy and ownership are conflated. A vacant owner-occupied unit and an absentee-owned unit look the same. |
| Bills belong to a unit, not a party | `backend/src/main/resources/db/migration/V14__bills.sql`; `backend/src/main/java/my/baiti/finance/Bill.java` | No payer identity, no service period, no enrollment. A bill cannot say who owes it. |
| Bill uniqueness is `(tenant, unit, billing_month, bill_type)` | `V14__bills.sql` | A replacement bill for the same month and type violates the constraint. |
| `listMine` uses the caller's active units | `backend/src/main/java/my/baiti/finance/BillService.java:97`; `ResidentService.java:79` | Every active portal account in a unit sees every bill for that unit, regardless of who is liable. |
| Bill creation notifies every active portal user in the unit | `BillService.java:179` | The owner's bill can be announced to the tenant, and vice versa. |
| Cancelling a bill only checks `status == UNPAID` | `BillService.java:150` | A partially paid bill remains `UNPAID`, so it can be cancelled, orphaning its payments. |
| A payment must name a resident of the bill's unit | `backend/src/main/java/my/baiti/finance/PaymentService.java:102`; `CreatePaymentRequest.java` | An absentee owner cannot pay without a fabricated resident row. |
| Payments are append-only at the database grant level | `backend/src/main/resources/db/migration/V28__enable_rls.sql` | Corrections must be new rows; nothing may rewrite a payment. |
| `payments.resident_id` is `NOT NULL` | `V15__payments.sql` | The ERD already flags this as needing a future nullable/payer change. |
| Request money fields are JSON numbers; responses are strings | `backend/openapi.json` (`CreateBillRequest.amount`, `CreatePaymentRequest.amountPaid`); `frontend/src/api/types.gen.ts` | The contract is asymmetric and contradicts the string-money convention. |
| The payment form converts the amount to a JavaScript number | `frontend/src/finance/Bills.tsx:316`; bill creation at `:128` | The exact decimal text is discarded at the client boundary. |
| Audit rows are written by a best-effort listener with only a resource id | `backend/src/main/java/my/baiti/system/TenantActivityWriter.java` | Activity logs are not a reliable record of a verification or credit decision. The decision row must carry the history. |
| New permissions are added to existing system roles on sync | `backend/src/main/java/my/baiti/people/PermissionSyncService.java`; `DefaultRoleGrants.java` | New permission constants can be granted to Admin/Manager/Resident without a data migration. |

## 4. Current versus proposed

| Capability | Current | Proposed in P19 | Why |
|---|---|---|---|
| Identify a person | `users` for login; `residents` for every person | `billing_parties` is the household person/company record; `users` is linked optionally | An owner may have no portal account; a user may be an owner, an occupant, or both. |
| Record occupancy | Mutable `residents.unit_id` with no dates | `residents` gains `party_id`, `occupancy_started_on`, `occupancy_ended_on`; a `residency_verifications` decision creates or ends the residency. Staff offline entry stays available and is recorded as `STAFF_OFFLINE`. | Occupancy becomes effective-dated and evidence-backed, while the existing clerk workflow and browser journeys keep working. |
| Record ownership | `resident_type = OWNER` on an occupant row | `unit_ownerships` with effective dates, evidence, verifier and status | An absentee owner is an owner, not a resident. Ownership can be verified independently. |
| Decide who owes | None; bills are unit-scoped | `billing_accounts` per unit and `billing_enrollments` with `valid_from`/`valid_to` and an approver | The liable party is an explicit, approved, effective-dated record. |
| Issue a bill | Bill on a unit, no payer | Bill snapshots `liable_party_id`, `billing_enrollment_id`, `period_start`, `period_end` and `payer_resolved_on` | The payer is immutable once issued; later enrollment changes do not rewrite history. |
| Mid-period payer change | Undefined | New charges use the enrollment covering the charge date; an issued bill keeps its snapshot; the next bill uses the new enrollment | Deterministic and auditable. No silent proration. |
| Correct a wrong bill | Cancel if `UNPAID`; no replacement link; partial payments not checked | Cancel/replace `UNPAID` or `OVERDUE` only when no payments or credits exist; original stays `CANCELLED` with a reason and `replaces_bill_id` on the replacement | Preserves the original and the correction lineage. |
| Correct an amount after issue | No mechanism | `bill_credit_requests` → approval → append-only `bill_credits`; outstanding is `amount - payments - approved credits` | A credit is not a fictional payment, and the audit trail is explicit. |
| Fully credited bill | Would remain `UNPAID` with zero balance | New `SETTLED` status (proposed) | `PAID` must mean cash received; `SETTLED` means no cash is due after credits. |
| Record a payment | Requires a resident of the unit | `payer_party_id` required; `resident_id` optional; append-only | An absentee owner or a third-party payer can pay. |
| Resident read-back | All bills for the caller's active unit | Only bills where the caller's party is the snapshot payer; legacy bills remain unit-scoped until backfilled | The payer sees their own debt. The tenant no longer sees the owner's charge by default. |
| Notifications | All active portal users in the unit | The liable party's linked user, when one exists | No cross-party disclosure. Owners can be given a portal account without a residency. |
| Verification | `RESIDENT_MANAGE` creates an active resident directly | Self-service claims use submit → review → decision; the reviewer cannot be the submitter; owner claims require verified ownership. A staff offline entry is recorded as `STAFF_OFFLINE` and is clearly labelled. | Evidence and separation of duties before self-service access, without breaking the existing clerk workflow. |

## 5. Proposed domain model

### 5.1 Four separate facts

| Fact | Table | Lifecycle |
|---|---|---|
| Identity | `billing_parties` (optional `user_id`) | Active/inactive; one party per user per tenant. |
| Occupancy | `residency_verifications` → `residents` | Pending → verified/rejected; verified residency has start/end dates. |
| Ownership | `unit_ownerships` | Pending → verified → ended; effective dates. |
| Liability | `billing_accounts` + `billing_enrollments` → `bills` snapshot | Draft → active → ended; bill snapshots the payer. |

Verification of occupancy or ownership must never create a billing enrollment.
Liability is a separate, approved decision. This preserves the readiness rule
“verification does not establish debt”.

### 5.2 New tables (DDL sketch, not applied)

All tenant tables follow the existing pattern: `tenant_id`, audit columns,
`UNIQUE (tenant_id, id)`, composite same-tenant foreign keys, `ENABLE`/`FORCE`
row-level security and a `tenant_isolation` policy.

#### `document_objects`

```sql
CREATE TABLE document_objects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    uploaded_by_user_id UUID NULL,
    storage_key TEXT NOT NULL,
    purpose TEXT NOT NULL CHECK (purpose IN
        ('RESIDENCY_PROOF','OWNERSHIP_PROOF','ENROLLMENT_PROOF')),
    content_type TEXT NOT NULL,
    byte_size BIGINT NOT NULL CHECK (byte_size > 0 AND byte_size <= 5242880),
    sha256 CHAR(64) NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE'
        CHECK (status IN ('ACTIVE','SUPERSEDED','DELETED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_document_objects_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT uq_document_objects_storage_key UNIQUE (tenant_id, storage_key),
    CONSTRAINT fk_document_objects_uploader
        FOREIGN KEY (tenant_id, uploaded_by_user_id) REFERENCES users (tenant_id, id)
        ON DELETE RESTRICT
);
```

Upload reuses `StorageService`: JPG/PNG/PDF only, 5 MB maximum, magic-byte
check, tenant-scoped key, SHA-256 recorded. Access is limited to the uploader or
a caller holding a verification/enrollment permission for that tenant. No public
URL is exposed.

#### `billing_parties`

```sql
CREATE TABLE billing_parties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    user_id UUID NULL,
    name TEXT NOT NULL,
    email CITEXT NULL,
    phone TEXT NULL,
    party_type TEXT NOT NULL DEFAULT 'INDIVIDUAL'
        CHECK (party_type IN ('INDIVIDUAL','COMPANY')),
    status TEXT NOT NULL DEFAULT 'ACTIVE'
        CHECK (status IN ('ACTIVE','INACTIVE')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_billing_parties_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT fk_billing_parties_user
        FOREIGN KEY (tenant_id, user_id) REFERENCES users (tenant_id, id)
        ON DELETE RESTRICT
);

CREATE UNIQUE INDEX uq_billing_parties_user
    ON billing_parties (tenant_id, user_id)
    WHERE user_id IS NOT NULL;
```

#### `unit_ownerships`

```sql
CREATE TABLE unit_ownerships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    unit_id UUID NOT NULL,
    party_id UUID NOT NULL,
    ownership_share NUMERIC(5,2) NULL
        CHECK (ownership_share IS NULL OR (ownership_share > 0 AND ownership_share <= 100)),
    valid_from DATE NOT NULL,
    valid_to DATE NULL,
    status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING','VERIFIED','REJECTED','ENDED')),
    evidence_document_id UUID NULL,
    verified_by_user_id UUID NULL,
    verified_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_unit_ownerships_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT ck_unit_ownerships_dates
        CHECK (valid_to IS NULL OR valid_to > valid_from),
    CONSTRAINT ck_unit_ownerships_ended
        CHECK (status <> 'ENDED' OR valid_to IS NOT NULL),
    CONSTRAINT ck_unit_ownerships_decision
        CHECK (status NOT IN ('VERIFIED','REJECTED')
            OR (verified_by_user_id IS NOT NULL AND verified_at IS NOT NULL)),
    CONSTRAINT ck_unit_ownerships_verified_evidence
        CHECK (status <> 'VERIFIED' OR evidence_document_id IS NOT NULL),
    CONSTRAINT fk_unit_ownerships_unit
        FOREIGN KEY (tenant_id, unit_id) REFERENCES units (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_unit_ownerships_party
        FOREIGN KEY (tenant_id, party_id) REFERENCES billing_parties (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_unit_ownerships_evidence
        FOREIGN KEY (tenant_id, evidence_document_id) REFERENCES document_objects (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_unit_ownerships_verifier
        FOREIGN KEY (tenant_id, verified_by_user_id) REFERENCES users (tenant_id, id)
        ON DELETE RESTRICT
);

CREATE UNIQUE INDEX uq_unit_ownerships_current_party
    ON unit_ownerships (tenant_id, unit_id, party_id)
    WHERE status <> 'REJECTED' AND valid_to IS NULL;
```

Joint owners are allowed: two different parties may hold current verified
ownership of the same unit. The same party cannot hold two overlapping current
rows for one unit.

#### `residency_verifications`

```sql
CREATE TABLE residency_verifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    unit_id UUID NOT NULL,
    party_id UUID NOT NULL,
    subject_user_id UUID NULL,
    submitted_by_user_id UUID NOT NULL,
    source TEXT NOT NULL DEFAULT 'SELF'
        CHECK (source IN ('SELF','STAFF_OFFLINE')),
    claimed_type TEXT NOT NULL CHECK (claimed_type IN ('OWNER','TENANT')),
    occupancy_start DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING','VERIFIED','REJECTED','WITHDRAWN')),
    evidence_document_id UUID NULL,
    reviewed_by_user_id UUID NULL,
    decided_at TIMESTAMPTZ NULL,
    decision_reason TEXT NULL,
    resident_id UUID NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_residency_verifications_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT ck_residency_verifications_decision
        CHECK (status NOT IN ('VERIFIED','REJECTED')
            OR (reviewed_by_user_id IS NOT NULL AND decided_at IS NOT NULL)),
    CONSTRAINT ck_residency_verifications_self_review
        CHECK (source = 'STAFF_OFFLINE'
            OR reviewed_by_user_id IS NULL
            OR reviewed_by_user_id <> submitted_by_user_id),
    CONSTRAINT ck_residency_verifications_evidence
        CHECK (source = 'STAFF_OFFLINE' OR evidence_document_id IS NOT NULL),
    CONSTRAINT fk_residency_verifications_unit
        FOREIGN KEY (tenant_id, unit_id) REFERENCES units (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_residency_verifications_party
        FOREIGN KEY (tenant_id, party_id) REFERENCES billing_parties (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_residency_verifications_subject
        FOREIGN KEY (tenant_id, subject_user_id) REFERENCES users (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_residency_verifications_submitter
        FOREIGN KEY (tenant_id, submitted_by_user_id) REFERENCES users (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_residency_verifications_evidence
        FOREIGN KEY (tenant_id, evidence_document_id) REFERENCES document_objects (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_residency_verifications_reviewer
        FOREIGN KEY (tenant_id, reviewed_by_user_id) REFERENCES users (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_residency_verifications_resident
        FOREIGN KEY (tenant_id, resident_id) REFERENCES residents (tenant_id, id)
        ON DELETE RESTRICT
);

CREATE UNIQUE INDEX uq_residency_verifications_pending
    ON residency_verifications (tenant_id, unit_id, party_id)
    WHERE status = 'PENDING';
```

An approved self-service `OWNER` claim additionally requires a current verified
`unit_ownerships` row for the same party and unit. An approved self-service
`TENANT` claim requires tenancy evidence but not ownership. Approval creates one
active `residents` row and sets `resident_id`; rejection creates none. A decided
row is immutable in the service.

`STAFF_OFFLINE` is the retained clerk path behind `POST /api/residents`. It
records the actor as submitter and reviewer, allows a missing uploaded document,
and is labelled as an administrative assertion in the UI and audit. It does not
create a billing enrollment, so it cannot by itself create debt. The committee
may later require evidence for this path; P19 keeps the current J1 and property
journeys working.

#### `billing_accounts`

```sql
CREATE TABLE billing_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    unit_id UUID NOT NULL,
    account_ref TEXT NOT NULL,
    purpose TEXT NOT NULL DEFAULT 'MAINTENANCE'
        CHECK (purpose IN ('MAINTENANCE','OTHER')),
    status TEXT NOT NULL DEFAULT 'ACTIVE'
        CHECK (status IN ('ACTIVE','CLOSED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_billing_accounts_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT uq_billing_accounts_unit_purpose UNIQUE (tenant_id, unit_id, purpose),
    CONSTRAINT uq_billing_accounts_ref UNIQUE (tenant_id, account_ref),
    CONSTRAINT fk_billing_accounts_unit
        FOREIGN KEY (tenant_id, unit_id) REFERENCES units (tenant_id, id)
        ON DELETE RESTRICT
);
```

#### `billing_enrollments`

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE billing_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    billing_account_id UUID NOT NULL,
    liable_party_id UUID NOT NULL,
    basis TEXT NOT NULL CHECK (basis IN ('OWNER','TENANT','OTHER')),
    fee_amount NUMERIC(12,2) NULL CHECK (fee_amount IS NULL OR fee_amount > 0),
    valid_from DATE NOT NULL,
    valid_to DATE NULL,
    status TEXT NOT NULL DEFAULT 'DRAFT'
        CHECK (status IN ('DRAFT','ACTIVE','ENDED','REJECTED')),
    evidence_document_id UUID NULL,
    approved_by_user_id UUID NULL,
    approved_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_billing_enrollments_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT ck_billing_enrollments_dates
        CHECK (valid_to IS NULL OR valid_to > valid_from),
    CONSTRAINT ck_billing_enrollments_ended
        CHECK (status <> 'ENDED' OR valid_to IS NOT NULL),
    CONSTRAINT ck_billing_enrollments_approval
        CHECK (status <> 'ACTIVE'
            OR (approved_by_user_id IS NOT NULL AND approved_at IS NOT NULL)),
    CONSTRAINT fk_billing_enrollments_account
        FOREIGN KEY (tenant_id, billing_account_id)
        REFERENCES billing_accounts (tenant_id, id) ON DELETE RESTRICT,
    CONSTRAINT fk_billing_enrollments_party
        FOREIGN KEY (tenant_id, liable_party_id)
        REFERENCES billing_parties (tenant_id, id) ON DELETE RESTRICT,
    CONSTRAINT fk_billing_enrollments_evidence
        FOREIGN KEY (tenant_id, evidence_document_id)
        REFERENCES document_objects (tenant_id, id) ON DELETE RESTRICT,
    CONSTRAINT fk_billing_enrollments_approver
        FOREIGN KEY (tenant_id, approved_by_user_id) REFERENCES users (tenant_id, id)
        ON DELETE RESTRICT
);

ALTER TABLE billing_enrollments
    ADD CONSTRAINT ex_billing_enrollments_no_overlap
    EXCLUDE USING gist (
        tenant_id WITH =,
        billing_account_id WITH =,
        daterange(valid_from, COALESCE(valid_to, 'infinity'::date), '[)') WITH &&
    ) WHERE (status = 'ACTIVE');
```

`valid_to` is the first day **not** covered. A row `[2026-01-01, 2027-04-15)`
covers 1 January through 14 April. This avoids inclusive-end ambiguity in the
database and is stated on every API DTO.

#### `bill_credit_requests` and `bill_credits`

```sql
CREATE TABLE bill_credit_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    bill_id UUID NOT NULL,
    amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
    reason_code TEXT NOT NULL
        CHECK (reason_code IN ('GOODWILL','SERVICE_FAILURE','FEE_CORRECTION','OTHER')),
    reason TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING','APPROVED','REJECTED','WITHDRAWN')),
    requested_by_user_id UUID NOT NULL,
    decided_by_user_id UUID NULL,
    decided_at TIMESTAMPTZ NULL,
    decision_reason TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_bill_credit_requests_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT ck_bill_credit_requests_self_approval
        CHECK (decided_by_user_id IS NULL OR decided_by_user_id <> requested_by_user_id),
    CONSTRAINT fk_bill_credit_requests_bill
        FOREIGN KEY (tenant_id, bill_id) REFERENCES bills (tenant_id, id)
        ON DELETE RESTRICT
);

CREATE TABLE bill_credits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    bill_id UUID NOT NULL,
    credit_request_id UUID NOT NULL,
    amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
    approved_by_user_id UUID NOT NULL,
    approved_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL,
    CONSTRAINT uq_bill_credits_tenant_id_id UNIQUE (tenant_id, id),
    CONSTRAINT uq_bill_credits_request UNIQUE (tenant_id, credit_request_id),
    CONSTRAINT fk_bill_credits_bill
        FOREIGN KEY (tenant_id, bill_id) REFERENCES bills (tenant_id, id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_bill_credits_request
        FOREIGN KEY (tenant_id, credit_request_id)
        REFERENCES bill_credit_requests (tenant_id, id) ON DELETE RESTRICT
);

REVOKE UPDATE, DELETE ON bill_credits FROM baiti_app;
```

`bill_credit_requests` is the mutable workflow row. `bill_credits` is the
append-only accounting row. Approval inserts one credit and flips the request,
in one transaction, under a lock on the bill.

### 5.3 Extensions to existing tables

```sql
-- residents
ALTER TABLE residents
    ADD COLUMN party_id UUID NULL,
    ADD COLUMN occupancy_started_on DATE NULL,
    ADD COLUMN occupancy_ended_on DATE NULL;

-- bills
ALTER TABLE bills
    ADD COLUMN billing_account_id UUID NULL,
    ADD COLUMN billing_enrollment_id UUID NULL,
    ADD COLUMN liable_party_id UUID NULL,
    ADD COLUMN period_start DATE NULL,
    ADD COLUMN period_end DATE NULL,
    ADD COLUMN payer_resolved_on DATE NULL,
    ADD COLUMN replaces_bill_id UUID NULL;

ALTER TABLE bills DROP CONSTRAINT uq_bills_unit_month_type;
CREATE UNIQUE INDEX uq_bills_active_unit_month_type
    ON bills (tenant_id, unit_id, billing_month, bill_type)
    WHERE status <> 'CANCELLED';
CREATE UNIQUE INDEX uq_bills_replacement
    ON bills (tenant_id, replaces_bill_id)
    WHERE replaces_bill_id IS NOT NULL;

-- payments
ALTER TABLE payments
    ALTER COLUMN resident_id DROP NOT NULL,
    ADD COLUMN payer_party_id UUID NULL,
    ADD CONSTRAINT ck_payments_party_or_resident
        CHECK (resident_id IS NOT NULL OR payer_party_id IS NOT NULL);

ALTER TABLE residents
    ADD CONSTRAINT fk_residents_party
        FOREIGN KEY (tenant_id, party_id) REFERENCES billing_parties (tenant_id, id)
        ON DELETE RESTRICT,
    ADD CONSTRAINT ck_residents_occupancy_dates
        CHECK (occupancy_ended_on IS NULL
            OR (occupancy_started_on IS NOT NULL
                AND occupancy_ended_on >= occupancy_started_on));
CREATE INDEX idx_residents_tenant_party ON residents (tenant_id, party_id);

ALTER TABLE bills
    ADD CONSTRAINT fk_bills_account
        FOREIGN KEY (tenant_id, billing_account_id)
        REFERENCES billing_accounts (tenant_id, id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_bills_enrollment
        FOREIGN KEY (tenant_id, billing_enrollment_id)
        REFERENCES billing_enrollments (tenant_id, id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_bills_liable_party
        FOREIGN KEY (tenant_id, liable_party_id)
        REFERENCES billing_parties (tenant_id, id) ON DELETE RESTRICT,
    ADD CONSTRAINT fk_bills_replaces
        FOREIGN KEY (tenant_id, replaces_bill_id) REFERENCES bills (tenant_id, id)
        ON DELETE RESTRICT;

ALTER TABLE payments
    ADD CONSTRAINT fk_payments_payer_party
        FOREIGN KEY (tenant_id, payer_party_id)
        REFERENCES billing_parties (tenant_id, id) ON DELETE RESTRICT;
```

The `bills.status` CHECK is dropped and recreated to include `SETTLED`:

```sql
ALTER TABLE bills DROP CONSTRAINT bills_status_check;
ALTER TABLE bills ADD CONSTRAINT bills_status_check
    CHECK (status IN ('UNPAID','PAID','OVERDUE','CANCELLED','SETTLED'));
```

### 5.4 Invariants

| Invariant | Enforcement |
|---|---|
| A decided verification cannot be edited | Service rejects updates unless `status = PENDING`; test. |
| A self-service reviewer cannot decide their own submission | CHECK constraint plus service check; test. |
| A self-service `OWNER` residency requires verified ownership | Service check before approval; test. |
| Staff offline entry is labelled and cannot create liability | `source = STAFF_OFFLINE`; no enrollment write; test. |
| Verification does not create liability | No enrollment write in the verification service; test. |
| Active enrollments on one account cannot overlap | `EXCLUDE USING gist`; test. |
| An `ACTIVE` enrollment has an approver and approval time | CHECK constraint. |
| An owner-basis enrollment requires verified ownership at `valid_from` | Service check; test. |
| A tenant-basis enrollment requires an active verified residency at `valid_from` | Service check; test. |
| A legacy resident without `occupancy_started_on` blocks a tenant-basis enrollment until the operator confirms the date | Service check; no inference from audit timestamps; test. |
| A bill must resolve an active enrollment covering its period start | Service check; `409 BILLING_ENROLLMENT_REQUIRED`; test. |
| A bill's payer snapshot is immutable | No update path; service test. |
| A bill with any payment or approved credit cannot be cancelled | Service check under bill lock; test. |
| A replacement preserves the original and links to it | `replaces_bill_id`, unique; test. |
| Only one non-cancelled bill per unit/month/type | Partial unique index. |
| A credit cannot exceed the current outstanding principal | Service check under bill lock; test. |
| A credit approver is not the requester | CHECK constraint plus service check; test. |
| `bill_credits` rows are append-only | Database grant revoke; test. |
| A fully credited bill is `SETTLED`, not `PAID` | Status transition in service; test. |
| A payer sees only their own bills and payments | Repository predicate by party user; test. |
| Legacy unit-scoped bills stay visible until migrated | Explicit fallback on `liable_party_id IS NULL`; test. |
| Cross-tenant access is a neutral `404` | Existing RLS plus scope predicates; isolation test. |

### 5.5 The liability date

For a **new charge**, the liable party is the party on the `ACTIVE` enrollment
covering the charge date. For a **monthly bill**, the charge date is
`period_start` (the first day of the billing month). If no active enrollment
covers that date, the bill cannot be issued.

For an **issued bill**, the payer is the snapshot on the bill. It does not
change when a later enrollment starts, ends or is corrected. A mid-period
enrollment change therefore affects the next bill whose period start is covered
by the new enrollment. It does not move an already-issued bill.

If the committee wants a mid-period split, P19 does **not** prorate. The
committee must issue an explicit correction (cancel/replace or credit) under its
approval rule. A future packet can add split billing with an agreed rounding
method. This is the main open rule in §10.

## 6. Who can do what

| Action | Default role/permission | Additional rule |
|---|---|---|
| Submit own residency verification | Resident with `RESIDENCY_SUBMIT_OWN` | Evidence required; one pending claim per unit/party. |
| Submit on behalf (self-service flow) | Admin/Manager with `RESIDENT_MANAGE` | Subject user optional; submitter cannot decide. |
| Staff offline entry | `RESIDENT_MANAGE` | Retains the current `POST /api/residents`; creates or reuses the party; records `STAFF_OFFLINE`; sets occupancy start; no debt. |
| Review/decide verification | `RESIDENCY_VERIFY` (Admin, Manager) | Reviewer ≠ submitter for self-service claims; reason required for rejection. |
| Record/verify ownership | `OWNERSHIP_MANAGE` (Admin, Manager) | Evidence required; recorder cannot verify their own pending claim. |
| Request/create enrollment | `BILLING_ENROLLMENT_MANAGE` (Admin, Manager) | Must not overlap; dates and basis required. |
| Approve enrollment | `BILLING_ENROLLMENT_APPROVE` (Admin) | Approver ≠ requester. Manager may be granted this explicitly. |
| Issue a bill | `BILL_MANAGE` (Admin, Manager) | Active enrollment must cover the period start. |
| Record a payment | `PAYMENT_RECORD` (Admin, Manager) | Payer party required; payer may differ from the liable party. |
| Request a credit | `BILL_MANAGE` (Admin, Manager) | Amount ≤ outstanding; reason code required. |
| Approve/reject a credit | `BILL_CORRECTION_APPROVE` (Admin) | Approver ≠ requester. |
| Cancel/replace an unpaid bill | `BILL_MANAGE` | No payments or credits; reason required. |
| Override the payer on a replacement | `BILL_CORRECTION_APPROVE` | Replacement party must have an active enrollment covering the period. |
| View own bills/payments | `BILL_READ_OWN`, `PAYMENT_READ_OWN` | Party-scoped, not unit-scoped. |
| View all bills/payments | `BILL_READ_ALL` | Treasurer/Manager. |
| View evidence | Uploader or a verification/enrollment permission | No public URL; neutral `404` for foreign records. |
| Guard view | `RESIDENT_READ_ALL` | Active verified residents, name and unit only. |

The default split between `BILLING_ENROLLMENT_MANAGE` and
`BILLING_ENROLLMENT_APPROVE`, and between `BILL_MANAGE` and
`BILL_CORRECTION_APPROVE`, is deliberately conservative. A small committee may
want the same treasurer to do both. That is an owner decision, not something the
code should assume.

## 7. Worked household

### 7.1 Synthetic fixture

| Item | Value |
|---|---|
| Tenant | Taman Melati RA (synthetic) |
| Unit | L12, Jalan Melati 3 |
| Owner | Aisyah binti Omar, party `P-A`, absentee, no portal account |
| Occupant | Rahman bin Ismail, party `P-R`, portal account, tenant |
| Fee | RM120.00/month, reduced to RM100.00/month from 1 April 2027 |
| Account | `A-L12`, purpose `MAINTENANCE` |

### 7.2 Timeline

| Date | Event | Resulting record |
|---|---|---|
| 2026-01-01 | Ownership verified | `O-1`: P-A owns L12, 100%, verified. |
| 2026-01-01 | Account opened | `A-L12`. |
| 2026-01-01 | Enrollment E-1 approved by Admin | P-A liable, basis `OWNER`, RM120.00, `[2026-01-01, ∞)`, `ACTIVE`. |
| 2026-06-01 | Tenancy verification V-1 approved | P-R is an active resident of L12; party `P-R`; user linked. |
| 2027-03-18 | Committee resolves RM100.00 fee from 2027-04-01 | E-1 `valid_to = 2027-04-01`; new E-1b approved: P-A, basis `OWNER`, RM100.00, `[2027-04-01, 2027-04-15)`, `ACTIVE`. |
| 2027-04-01 | April bill B-1001 issued to P-A | Period 2027-04-01…2027-04-30, amount RM120.00 (data-entry error; E-1b says RM100.00), payer snapshot P-A, enrollment E-1b, `payer_resolved_on = 2027-04-01`. |
| 2027-04-10 | Enrollment E-2 approved by Admin, effective 2027-04-15 | E-1b `valid_to = 2027-04-15` (covers through 14 April); E-2 P-R liable, basis `TENANT`, RM100.00, `[2027-04-15, ∞)`, `ACTIVE`. |
| 2027-04-12 | B-1001 is wrong: April should have been RM100.00 | B-1001 cancelled with reason `FEE_CORRECTION`; B-1002 for the same period, same payer P-A, RM100.00, `replaces_bill_id = B-1001`. B-1001 remains `CANCELLED`; B-1002 is `UNPAID`. |
| 2027-04-22 | Credit CR-1 approved | RM20.00 credit on B-1002, reason `SERVICE_FAILURE`; approved by Admin, requested by Manager. B-1002 principal outstanding falls to RM80.00. |
| 2027-04-25 | Payment PM-1 recorded | RM80.00, payer party P-A, method bank transfer, receipt `TRX-2027-0425`. B-1002 becomes `PAID`. No resident row is required. |
| 2027-05-01 | May bill B-1003 issued | Period 2027-05-01…2027-05-31, payer snapshot P-R (E-2 covers the period start), RM100.00, due 2027-05-15. |
| 2027-05-05 | Payment PM-2 recorded | RM100.00, payer party P-R. B-1003 becomes `PAID`. |

### 7.3 Reconciliation as at 31 May 2027

| Bill | Period | Payer | Amount | Cash | Approved credit | Outstanding | Status |
|---|---|---:|---:|---:|---:|---:|---|
| B-1001 | April | P-A | 120.00 | 0.00 | 0.00 | 0.00 | CANCELLED (retained, excluded from balances) |
| B-1002 | April | P-A | 100.00 | 80.00 | 20.00 | 0.00 | PAID |
| B-1003 | May | P-R | 100.00 | 100.00 | 0.00 | 0.00 | PAID |
| **Total active** | | | **200.00** | **180.00** | **20.00** | **0.00** | |

The cancelled original is not deleted. It appears on the treasurer's history and
on P-A's statement, with its reason and the link to B-1002. The RM20.00 credit is
not a payment: cash received is RM180.00, credits granted are RM20.00, and the
active receivable is zero.

### 7.4 Date-based answers

| Question | Answer |
|---|---|
| Who owns L12 on 2027-04-20? | P-A (O-1 is verified and still current). |
| Who lives at L12 on 2027-04-20? | P-R (V-1 is active). |
| Who is liable for a new charge dated 2027-04-10? | P-A: E-1b covers through 2027-04-14. |
| Who is liable for a new charge dated 2027-04-20? | P-R: E-2 covers from 2027-04-15. |
| Who owes B-1001? | P-A. The snapshot is not re-derived. |
| Who owes B-1002? | P-A. The replacement was approved for the same period and payer. |
| Who owes B-1003? | P-R. The May period start falls under E-2. |
| What does P-A see? | B-1001 (cancelled history), B-1002 (credit and payment), total due 0. |
| What does P-R see? | B-1003 (paid), total due 0. P-R does not see the owner's April charge by default. |
| What does the treasurer see? | Every bill, cancellation, replacement, credit request, approval, payment and evidence reference. |

## 8. Exact blueprint sections requiring change

| Document | Section | Change required |
|---|---|---|
| `01_SRS.md` | §4.4 Property, FR-PROP-04 | Occupancy status is derived only from verified active residents. |
| `01_SRS.md` | §4.5 Residents, FR-RES-01…04 | Separate party, occupancy verification, ownership and effective dates; add FR-RES-05 (verification), FR-RES-06 (ownership), FR-RES-07 (no debt from verification). |
| `01_SRS.md` | §4.6 Finance, FR-FIN-01…07 | Bill payer snapshot, enrollment, period, replacement lineage, credit approval, payer-scoped read-back; add FR-FIN-09…11. |
| `01_SRS.md` | §8 Unknowns | Add the committee decisions in §10. |
| `02_SYSTEM_ANALYSIS.md` | §2 Module map | Add household verification and billing liability boundaries. |
| `02_SYSTEM_ANALYSIS.md` | §3 Use cases | Amend UC-P2/P4; add verification, ownership, enrollment, correction use cases. |
| `02_SYSTEM_ANALYSIS.md` | §4.3 Bill → payment lifecycle | Add payer resolution, cancel/replace, credit request/approval, payment-without-residency, `SETTLED`. |
| `02_SYSTEM_ANALYSIS.md` | §5 User journeys | Amend J1 read-back; add the household liability journey. |
| `02_SYSTEM_ANALYSIS.md` | §8 Access-control matrix | Add the six new permissions and default role grants. |
| `02_SYSTEM_ANALYSIS.md` | §9 Risks | Add self-approval, cross-party disclosure, legacy-bill visibility and unenrolled-unit billing. |
| `03_ARCHITECTURE.md` | §4 API strategy | Money fields are strings in requests and responses; add party-scoped statement endpoints. |
| `03_ARCHITECTURE.md` | §6 Multi-tenancy | New tables use the same FORCE RLS, composite FK and pool-safe tenant context. |
| `03_ARCHITECTURE.md` | §7.3 AuthZ | New permissions and own-scope predicates. |
| `04_DATABASE_DESIGN.md` | §2 Relation inventory | 26 → 34 relations (eight new tables). |
| `04_DATABASE_DESIGN.md` | §3 ERD | Add the new relations and the bill/payment columns. |
| `04_DATABASE_DESIGN.md` | §4.3 Units | Optional address fields remain a separate decision; do not add them silently. |
| `04_DATABASE_DESIGN.md` | §4.4 Residency | Party link, occupancy dates, verification lifecycle. |
| `04_DATABASE_DESIGN.md` | §4.5 Finance | Parties, accounts, enrollments, bill snapshot, credits, nullable resident on payments. |
| `04_DATABASE_DESIGN.md` | §5 RLS | New tables use the standard policy; document any append-only grants. |
| `04_DATABASE_DESIGN.md` | §6 Migration sequence | V34–V40 as listed in the packet, with fresh and V33→V40 upgrade checks. |
| `04_DATABASE_DESIGN.md` | §7 Integrity summary | Add the invariants in §5.4. |
| `04_DATABASE_DESIGN.md` | §9 Deviation register and a new §10 post-P18 extension register | Record the intentional extension and the `SETTLED` status without rewriting the PDF-deviation history. |
| `05_QUALITY_ATTRIBUTES.md` | §3 Security | Evidence purpose limitation, access and retention; no public document URL. |
| `06_TESTING_STRATEGY.md` | §3 Integration tests | Household verification, liability, correction and legacy compatibility. |
| `06_TESTING_STRATEGY.md` | §5 Isolation suite | New-resource I2 probes and own-scope positive/negative cases. |
| `06_TESTING_STRATEGY.md` | §5.3 Matrix | New permission rows in `permission-matrix.csv`. |
| `07_IMPLEMENTATION_ROADMAP.md` | §1–§2 | P19/P20 entries and dependency on the committee decisions. |
| `08_ai_packets/README.md` | §2 Packet index | P19 draft and P20 planned. |
| `docs/ai-context/08_DOC_ALIGNMENT/docs_vs_code_alignment.md` | New dated section | Record what this pass verified. |

`04_DATABASE_DESIGN.md` still says 26 relations, and the executable packet index
ended at P18 before this pass. Those are not defects; they are the pre-P19
baseline. They become stale only when the owner ratifies this extension.

## 9. Smallest useful release

The smallest release that a committee can use with one real household is
**Slice A + Slice B** below. Slice C can follow without changing the contract.

| Slice | Content | Why it is needed |
|---|---|---|
| **A. Household record** | `document_objects`, `billing_parties`, `unit_ownerships`, `residency_verifications`, `billing_accounts`, `billing_enrollments`; verified owner and tenant; effective dates; read-only staff screens. | Answers who lives there, who owns it and who is liable on a date, with evidence. |
| **B. Bill identity and correction** | Bill snapshot, period, enrollment; payer-scoped read-back; cancel/replace for unpaid bills; credit request/approval; `SETTLED`; payment by party. | Makes the first real bill correctable without erasing history. |
| **C. Operator screens and acceptance** | Verification queue, ownership form, enrollment form, bill payer display, replacement/credit flows, payer statement; browser journey. | Makes the workflow usable by a clerk and auditable by a treasurer. |

Deliberately out of P19:

- Automatic proration or split billing for a mid-period change. P19 enforces the
  next-period rule and records an explicit correction if the committee wants a
  different allocation.
- Reversing a recorded payment, refunds, or paid-bill credit balances. Payments
  remain append-only. A paid-bill correction needs a separate compensating
  ledger packet.
- Bank reconciliation, FPX/DuitNow, WhatsApp/email delivery, recurring billing,
  reserve planning and the transparency ledger.
- Address master data beyond the existing unit number and block. Evidence can
  carry the asserted address; a canonical address table is a later decision.
- Bulk enrollment import. The committee must enroll units explicitly before
  bulk billing resumes.

### 9.1 P20 — transparency ledger (dependent)

Split P20 out because it needs decisions and data that P19 does not create:
opening balances, the as-of date, fund allocation, expense approval and
redaction. P20 should include:

- `funds` with `opening_balance` and `opening_as_of`;
- `payment_fund_allocations`, `expenses`, `expense_payments`,
  `fund_transfers`, `fund_reconciliations`;
- `document_objects` links for paid receipts;
- an approved expense is not a cash outflow until paid;
- a resident projection shows fund totals, approved expenses and the
  reconciliation status, with payee/evidence redaction;
- opening balances are entered once, dated, evidenced and approved; they are not
  inferred from the first month's cash.

P20 must not start until P19's party, bill and credit rows are stable. It also
needs the committee's approval thresholds and the opening-balance evidence. A
full P20 packet should be drafted only after those answers exist.

## 10. Findings and defects to fix in P19

| Finding | Severity | Required action |
|---|---|---|
| `CreatePaymentRequest.amountPaid` and the bill `amount` are JSON numbers while every response is a decimal string | Contract defect | Change the request records and OpenAPI schema to strings; pass the validated trimmed string from the form, never `Number(...)`. |
| `BillService.cancel` only checks `UNPAID`; a partially paid bill is still `UNPAID` | Data-integrity defect | Block cancellation when any payment or approved credit exists. |
| Own-scope bill reads use the active unit, not the liable party | Privacy/correctness defect | Party-scoped predicates, with an explicit legacy fallback. |
| `payments.resident_id` is `NOT NULL` | Schema defect for absent owners | Nullable with `payer_party_id`; backfill existing rows. |
| The old unique constraint blocks a replacement bill | Schema defect | Replace with a partial unique index on non-cancelled bills. |
| Activity logs are best-effort and carry only a resource id | Audit weakness | The decision/credit rows must carry the durable history; do not rely on activity logs alone. |
| The owner's bill is notified to every active unit resident | Privacy defect | Notify the liable party's linked user only. |

The `amountPaid` finding is real but its current blast radius is bounded: the Zod
regex allows at most 12 significant digits, so the values the current screen can
produce usually round-trip through a double. The defect is the asymmetric
contract and the discarded exact text, not observed corruption of today's
fixtures. It still must be fixed before new money fields are added.

## 11. Questions a committee operator can answer to unblock P19

1. For a landed house, who is liable for the monthly maintenance charge by
   default: the owner, the occupant, or a named party in the tenancy agreement?
2. If liability changes on the 15th, does the current month stay with the old
   payer, or is it split? If split, is the method daily proration, a fixed
   half-month, or a manual amount?
3. Who may approve an ownership or tenancy claim? Can the same clerk who
   submitted it approve it?
4. Who may approve an enrollment change, a credit, or a replacement bill? Is
   there a threshold below which one officer may act alone?
5. May a tenant see the owner's charges for the same house? May an owner see the
   tenant's charges? What should a household statement contain?
6. What evidence is acceptable for ownership (title, sale and purchase
   agreement, assessment bill) and for occupancy (tenancy agreement, utility
   bill, committee confirmation)? How long is it kept, and who may view it?
7. When ownership changes, on what date does the old owner's liability end and
   the new owner's begin? What happens to an unpaid bill issued before that
   date?
8. Should a fully credited bill be shown as `SETTLED`, `PAID`, or `WRITTEN_OFF`?
9. Before P19 goes live, every unit that will be billed needs an explicit
   enrollment. Who will enter them, and what is the cut-off for the first
   billing run?
10. Are there units with joint owners or a management company? How should the
    statement be addressed?
11. May a clerk keep the current `POST /api/residents` entry path without an
    uploaded document? P19 keeps it as a labelled `STAFF_OFFLINE` assertion and
    creates no debt from it; if the owner wants evidence mandatory, that is a
    later tightening.

Until questions 1–4 are answered, the implementation must not create a default
enrollment, auto-approve a claim, or auto-prorate a period.

## 12. Verification plan

The packet contains the full commands. The expected evidence after
implementation is:

- a focused red/green run for `HouseholdVerificationIT` and
  `BillingLiabilityIT`;
- `TenantIsolationIT`, `PermissionMatrixIT`, `MigrationIT` and
  `PersistenceConstraintIT` still green;
- a fresh V1→V40 migration and a V33→V40 upgrade on the owned native PostgreSQL
  target;
- OpenAPI regenerated with only additive paths/schemas, and the generated
  TypeScript client matching;
- frontend lint, typecheck, Vitest and production build;
- one Chrome journey covering owner + tenant + enrollment + bill + replacement +
  credit + payment + payer-scoped read-back;
- a session record and testing evidence file under `docs/ai-context/`.

No P19 completion claim is valid until those commands have run in the session
that makes the claim.

## 13. Draft packet

The executable work order is
[PACKET_19_household_liability.md](../blueprint/08_ai_packets/PACKET_19_household_liability.md).
It is marked DRAFT and must not be executed until the owner ratifies §8 and the
decisions in §11. The transparency ledger is reserved for a dependent P20 and is
not part of PACKET_19.

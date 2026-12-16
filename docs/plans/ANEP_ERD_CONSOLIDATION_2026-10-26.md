# Anep's ERD: improvements and consolidated BAiTI summary

**26 October 2026 · Proposal for discussion, before development.**

Follow-up, 27 October: [consolidated ERD pack](../database/consolidated-erd/README.md)
and [actor-driven readiness plan](IMPLEMENTATION_READINESS_2026-10-27.md) are now
available. They preserve this review's staged scope; diagrams are proposals,
not applied schema or evidence of completed workflows.

**Recommendation:** use Anep's diagrams as the product view and extend BAiTI's
existing model. Keep one landed-RA platform combining community management and
later neighborhood commerce; do not replace the current schema with six tables.

## 1. What was reviewed

All four Markdown sources: [ERD](<../../anep/md file/erDiagram.md>),
[classes](<../../anep/md file/classDiagram.md>),
[flowchart](<../../anep/md file/flowchart.md>) and
[sequences](<../../anep/md file/sequeence diagram.md>).
The three PDF exports and sequence image were visually cross-checked against
those sources; the recommendations below are grounded in the Markdown.

The ERD has six entities: TAMAN, USERS, INVOICE, TRANSACTION_LEDGER, SOS_ALERT
and MARKETPLACE_ITEM. It communicates the concept, but does not yet model all
the workflows shown in the other diagrams. These mostly restate the October
stakeholder scope; they do not settle fee liability, verification evidence,
provider arrangements or safety operations.

Current source inspection finds 28 SQL migrations, 25 JPA entities and 24
repositories, with no business controllers/services or frontend. These are
foundation artifacts, not working resident journeys; no runtime checks were
performed for this review.

## 2. Brief ERD improvement summary

| Area | Proposed improvement | Why it matters |
|---|---|---|
| Community isolation | Map TAMAN to existing `tenants`; retain UUIDs, `tenant_id`, audit timestamps and same-community relationship constraints for domain records. | Avoid a second community hierarchy and cross-taman links. Adding a parent user FK alone is insufficient isolation. |
| Users and roles | Reuse `users`, `roles`, `permissions`; keep platform `super_admins` separate. Treat RAAdmin/Resident as scoped capabilities, not mutually exclusive subclasses. | An AJK can also be a resident. SuperAdmin should not need a dummy taman. A multi-role table is a design option, not an automatic requirement. |
| House and verification | Store addresses on street/phase and house/unit records, link occupants through `residents`, and add verification requests/decisions with reviewer, reason and dates. | A user address string plus `is_verified` cannot explain rejection, revocation, household moves or verification history. Verification is not a role. |
| Billing | Reuse unit-linked `bills`; define an accountable billing enrollment with liable party/effective dates. Keep payments separate; retain period, due date, currency and balance/state rules. | Billing each login risks duplicate household charges. Verified occupancy does not itself establish debt; one invoice may have multiple payments. |
| Transparency | Add funds/opening balances, paid expenses, receipt evidence, allocations and distinct correction records linked to financial sources. | An unlinked In/Out row cannot establish a reconciled balance. `activity_logs` is an audit trail, not an accounting ledger. Approved expense is not necessarily cash paid. |
| Missing community records | Reuse announcements with an explicitly safe applicant/public audience; add required verification evidence references. | The flowchart allows unverified announcements, but the ERD has no announcement entity. Current `ALL` must not silently become public. |
| Commerce | Extend listings with seller/status/description; add preorder slots, orders/items, quantity, price snapshots, pickup details and fulfillment states. Link vouches to identified neighbors and an eligible interaction. | An item alone cannot reserve capacity, preserve an agreed price, handle cancellation or substantiate an endorsement. Services can use typed listings; carpool remains separate/deferred. |
| Safety and patrol | If later approved, add SOS recipients/delivery/acknowledgments and patrol checkpoints/sessions/scans, with restricted location access. | Active/Resolved alone cannot show who was notified or responded. QR patrol is absent entirely; coordinates alone do not prove responder availability or patrol presence. |
| Promotions and SaaS | Later, model subscription terms and promotions with start/end dates, payment/approval references and disclosure. | `is_pinned` alone cannot represent a purchased placement or its expiry. An external advert is not a resident sale. |
| Integrity and access | Use constrained states, exact `NUMERIC(12,2)` money/BigDecimal, unique billing/provider keys, retention rules and current authorization checks. | Prevent duplicate charges/events and ambiguous states. Verified status must not grant every committee or patrol permission. |

## 3. How to consolidate with our implementation

Reuse the existing `tenants`, property (`blocks`/`units`), identity/RBAC,
`residents`, `bills`, `payments`, `payment_methods`, `announcements`,
`notifications` and audit foundations. Adapt property terminology for landed
streets/houses while preserving current IDs. Add verification, billing
responsibility and finance extensions through explicit contracts, rather than
duplicating these domains under Anep's table names. Phone contact already
exists on `Resident`; phone-based login would be a separate authentication
decision.

SuperAdmin manages platform communities/settings and subscription administration;
RA financial management stays with explicitly authorized committee members.
The class diagram's “selia” link must not imply unrestricted tenant-finance access.

Treat `BillingModule` as service orchestration over financial records, with
separate gateway and notification adapters. Marketplace, safety and patrol
remain separate feature modules inside the same Spring/PostgreSQL monolith.
They share tenancy and authorization, not unrestricted access to each other's
tables. No existing module is considered complete merely because its entity
or table exists.

Two sequence corrections are essential:

1. **Preorder:** authorize buyer/seller and community, atomically reserve slot
   capacity, store order/price snapshot, then return a reservation confirmation.
   A Pending order is not proof of payment. Define cancellation and pickup;
   retain the proposed direct buyer-to-seller payment boundary for the first
   commerce slice.
2. **RA payment:** backend validates the bill and creates a payment intent;
   frontend opens the provider flow. Backend authenticates and deduplicates
   the callback, matches merchant/amount/currency and reconciles the result.
   Payment, bill balance and financial posting update consistently, with
   durable notification intent. The frontend fetches confirmed status; it
   cannot infer payment success from a redirect or expect an unsolicited HTTP
   response to a completed request. Failures, retries and reversals need paths.

## 4. Brief consolidated product version

**BAiTI is a multi-tenant landed-neighborhood platform.** Residents join a
taman, receive appropriate general announcements and request address
verification. Authorized AJK review residency and manage association
operations. Billing follows explicit household/account liability, with monthly
invoices, supported payments, controlled reminders and redacted, reconciled
financial views. Verification unlocks only the resident capabilities that are
enabled and permitted; it does not automatically create debt or committee
powers.

Later, verified neighbors can discover local services, reserve home-food
preorders, collect from real permitted pickup points and give accountable
endorsements. A guard post is offered only where one exists and its operator
agrees. SOS and patrol require separate operating pilots. Carpool, paid pins
and external advertising remain deferred; the new diagrams do not override
those earlier consolidation recommendations. Hosting budget remains undecided.

**Delivery order:** foundation evidence/repairs → P05 tenancy/security and
G-RLS → landed property, verification and announcements → finance, billing,
gateway, reminders and transparency in separate slices → commerce → separately
approved safety/patrol experiments. Keep existing complaints/maintenance and
other useful foundations; do not delete them because the compact ERD omits them.

Before feature-schema work, settle four groups of rules: who is liable for
fees; what proves residency and how rejection/revocation works; who owns
payments, messaging and expense approval; and commerce cancellation/pickup
responsibilities. The next engineering step remains the existing F0 work order.

Basis: [normative database design](../blueprint/04_DATABASE_DESIGN.md),
[architecture](../blueprint/03_ARCHITECTURE.md),
[Bill mapping](../../backend/src/main/java/my/baiti/finance/Bill.java),
[Resident mapping](../../backend/src/main/java/my/baiti/people/Resident.java)
and [October consolidation/F0](STAKEHOLDER_RECONCILIATION_2026-10-22.md).
All entity additions above are proposals, not applied migrations or an approved
replacement ERD. Anep's eight original files, application and blueprint remain
unchanged; this review does not start development.

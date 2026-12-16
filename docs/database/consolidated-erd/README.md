# BAiTI consolidated ERDs

**Logical design proposal / 27 October 2026.** These diagrams combine Anep's product view with the existing BAiTI foundation. They are not applied migrations, a replacement normative schema or proof that a workflow works.

Open the [offline visual viewer](index.html) to switch sheets, zoom and download. The SVGs remain sharp when enlarged. [Mermaid source collection](MERMAID_DIAGRAMS.md) is editable; [MODEL.json](MODEL.json) is the common model; [data dictionary](DATA_DICTIONARY.md) records fields and unresolved rules.

![Consolidated system map](00-overview.png)

## Diagram index

| Sheet | Scope | Visual | Editable source |
|---|---|---|---|
| 01 | Community, identity and address verification | [SVG](01-identity-property.svg) / [PNG](01-identity-property.png) | [Mermaid](01-identity-property.mmd) / [DOT](01-identity-property.dot) |
| 02 | Billing responsibility and confirmed collections | [SVG](02-billing-collections.svg) / [PNG](02-billing-collections.png) | [Mermaid](02-billing-collections.mmd) / [DOT](02-billing-collections.dot) |
| 03 | Funds, expenses and financial corrections | [SVG](03-funds-corrections.svg) / [PNG](03-funds-corrections.png) | [Mermaid](03-funds-corrections.mmd) / [DOT](03-funds-corrections.dot) |
| 04 | Complaints, maintenance, facilities and visitors | [SVG](04-community-operations.svg) / [PNG](04-community-operations.png) | [Mermaid](04-community-operations.mmd) / [DOT](04-community-operations.dot) |
| 05 | Announcements, notifications and audit boundaries | [SVG](05-comms-audit.svg) / [PNG](05-comms-audit.png) | [Mermaid](05-comms-audit.mmd) / [DOT](05-comms-audit.dot) |
| 06 | Neighborhood commerce and preorder reservations | [SVG](06-marketplace.svg) / [PNG](06-marketplace.png) | [Mermaid](06-marketplace.mmd) / [DOT](06-marketplace.dot) |
| 07 | SOS response and patrol evidence | [SVG](07-safety-patrol.svg) / [PNG](07-safety-patrol.png) | [Mermaid](07-safety-patrol.mmd) / [DOT](07-safety-patrol.dot) |
| 08 | Platform subscription and future promotions | [SVG](08-platform-commercial.svg) / [PNG](08-platform-commercial.png) | [Mermaid](08-platform-commercial.mmd) / [DOT](08-platform-commercial.dot) |

## Read the status correctly

- **EXISTING / green:** table is authored in the current SQL files; runtime and mapping correctness remain unproved.
- **EXTEND / blue:** an existing table has a proposed addition or contract change.
- **NEW / amber:** a proposed logical entity; not a committed requirement to create a table now.
- **REFERENCE / grey:** the same shared entity shown again for context, not a duplicate table.
- `PK` / `FK` / `UK`: key roles. `?`: nullable in the proposed view. `+`: proposed field on an existing entity. `*`: proposed nullability change. The existing payment-to-resident link is still required in current SQL.
- Crow's-foot means many; circle means zero allowed; bar means one. Mermaid sources use documented ER notation.
- Selected attributes only. All TENANT tables carry `tenant_id -> tenants`; most repeated tenant links and audit fields are hidden for readability. Scope labels matter: proposed PLATFORM tables require narrow privileged/self-service policies, not a tenant-RLS exemption.

## Boundaries and decisions

All 26 authored relations are retained across the sheets. The 41 new logical entities include later/deferred alternatives; they are not an MVP table-count target or an implementation mandate. Existing same-tenant FK, GUC/pool, pivot, actor and history defects still require the F0/P05 evidence gates.

Billing account liability is independent of verification. One payment intent has at most one accepted receipt in the proposed model; merchant/event idempotency and reconciliation require explicit constraints/tests. Credits, reversals and refunds have different effects. Fund balances need accepted posting/correction rules and dated reconciliation; this is not a certified accounting ledger.

Single-seller marketplace reservations use direct seller settlement, not BAiTI escrow. Seller disclosure/food requirements and private evidence records remain a gate; these diagrams do not certify compliance. SOS/patrol are separate operational pilots. Subscription tables are platform revenue, separate from RA funds. The last sheet models future placement/subscription concepts only: ad/promotion charging/refund contracts remain unresolved. Carpool, child routing and a parent bulletin are excluded.

No price, hosting budget, universal retention duration or safety radius/timer is selected. No business owner is invented.

## Notes by sheet

### 01. Community, identity and address verification

- Committee and resident permissions can coexist in the existing composite-role model; a user-role pivot is not assumed.
- Verification belongs to a residency record, not an RA membership or debt obligation.
- Platform SuperAdmin stays separate; absence of a line does not imply unrestricted access.

### 02. Billing responsibility and confirmed collections

- Keep existing unit/month/type bill uniqueness; do not invoice every household login.
- A payment intent or webhook is not a confirmed payment. Validate provider account, amount, currency and event identity.
- payments.resident_id is currently NOT NULL; allowing nonresident payers is a proposed future change, shown with a star.

### 03. Funds, expenses and financial corrections

- Credit note reduces receivable; reversal invalidates a receipt; refund records cash returned. Never blindly subtract all three.
- Expense approval is not expense payment. Transfers leave aggregate cash unchanged.
- Refund/reversal overlap, fund splits, provider fees and correction posting must be specified and tested before DDL.
- Transparency is a redacted projection with as-of/reconciliation dates, not an automatically verified live bank balance.

### 04. Complaints, maintenance, facilities and visitors

- Retained source models are not implemented controller/service workflows.
- Complaint update actor uses the preserved local V18 user_id correction, not the duplicate updated_by name.
- Guard and facility workflows stay capability-gated for a landed guardless pilot.

### 05. Announcements, notifications and audit boundaries

- Extend the existing target_audience contract for applicant/public content; never create two competing audience authorities.
- Outbox aggregate_id and tenant audit user_id are correlations/audit stamps where no DB FK exists; no false relationship is drawn.
- Event created_by is the current required domain/audit field. Actor semantics remain an open repair; no second actor column is invented here.
- Platform logs and private object evidence require narrowly scoped authorization and retention.

### 06. Neighborhood commerce and preorder reservations

- One order belongs to one seller; all lines/slots must match that seller and listing.
- Capacity reservation, duplicate order requests and cancellation require atomic service/DB controls.
- Order confirmation is a reservation acknowledgement, not gateway payment proof. No marketplace payment ledger is implied.
- Seller disclosure/compliance records, food rules and private evidence policies must be finalized before launch.
- Starter vouches are linked to eligible completed orders; non-order service endorsements need a separate interaction contract.

### 07. SOS response and patrol evidence

- Delivery attempts use the shared outbox/delivery module; human acknowledgement remains in sos_recipients.
- No fixed neighbor radius, responder count, delay, cooldown or patrol-size rule is approved by this ERD.
- QR/GPS and uploaded device timestamps are evidence inputs, not proof of patrol presence.
- No child/carpool or continuous neighbor-location tracking tables are introduced.

### 08. Platform subscription and future promotions

- Subscription tables are proposed PLATFORM scope with customer references; RA dues/funds stay separate.
- Platform self-service and privileged policies require their own reviewed design; no automatic cross-tenant bypass.
- Promotion/advertising entities model placement only. Their charging, tax, refund and payment-reference contracts are intentionally unresolved.
- Carpool remains excluded, including the previously suggested parent bulletin.

## Basis and regeneration

Source authorities: [database blueprint](../../blueprint/04_DATABASE_DESIGN.md), [Anep consolidation brief](../../plans/ANEP_ERD_CONSOLIDATION_2026-10-26.md), [October consolidation](../../plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md), [current state](../../ai-context/01_CURRENT_STATUS.md) and [actor-driven readiness plan](../../plans/IMPLEMENTATION_READINESS_2026-10-27.md). The existing field inventory is read from working-tree SQL, including the preserved local V18 correction.

[Rendering verification](../../audits/consolidated-erd-2026-10-27/RENDER_VERIFICATION.json) records coverage and source preservation. The [generator](../../../tools/diagrams/build-consolidated-erd.cjs) uses local Graphviz WASM and sharp to render SVG/PNG. Mermaid is exported from the same model; it was not executed through a separate Mermaid runtime. Type aliases such as `numeric(12_2)` in Mermaid mean SQL `NUMERIC(12,2)`; the dictionary retains actual types.

The crow's-foot syntax follows [Mermaid's official ER reference](https://mermaid.js.org/syntax/entityRelationshipDiagram.html). No schema data was uploaded to an online diagram service.

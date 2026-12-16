# BAiTI: Codex independent planning and implementation research

**Date:** 22 October 2026, Asia/Kuala_Lumpur. **Report:** CX-BAITI-2026-10-22-v1.
**Input:** BAITI-2026-10-22-v1 common briefing, user-supplied preliminary stakeholder draft, current local repository and public primary sources.
**Status:** proposals for reconciliation. Gemini's new report has not been received or incorporated. No product implementation or schema change was made.

## 1. Recommendation and rationale

**Adapt the existing foundation for one RA-first pilot, preserving the option to support strata communities later.** Retain a modular monolith, PostgreSQL and the existing Java investment, subject to a separately verified supported-framework upgrade. Reprioritize resident verification, safe announcements, an accountable dues workflow and clear finance reporting ahead of the original guard/facility roadmap. Introduce commerce in a small, moderated slice after the RA workflow is useful. Treat SOS, patrol and school carpool as distinct operating services with explicit pilot conditions.

This is a recommendation, not a confirmed change of market or an approved MVP. The first pilot's organizational identity, fee rules, users, money flow, response capability and budget are unknown. The recommendation would change if the stakeholder primarily needs a working condominium management office, already has a commercial gateway arrangement, or has a staffed safety operation that makes SOS the first measurable outcome.

The source shows 55 main Java files, 28 migrations and a limited skeleton. It also shows no frontend, business service/controller, JWT/tenant context implementation, gateway or neighborhood module. Existing work is worth preserving, but its size does not prove the old domain design fits the new customer. A reliable architecture must satisfy the new business rules, not inherit them from table names.

The core product hypothesis should be stated and tested: **an RA with limited staff can establish trusted membership, collect/reconcile dues and communicate clear financial information without operating a guardhouse or replacing every neighborhood WhatsApp conversation.** That is narrower and easier to validate than delivering a commerce, school-transport and emergency-response platform simultaneously.

## 2. Evidence and practical limits

Direct local observations: HEAD `ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`, dirty scope captured before work; 25 entity classes and 24 repository interfaces; one HealthIT source; zero business services/controllers; no frontend or workflows. `mvn -o test-compile` returned BUILD SUCCESS in 11.813 s and Spotless check reported 56 Java sources clean. Tests were **compiled, not executed**. Docker client 29.5.3 could not contact the Linux engine. No DB schema/application boot/RLS tests, live provider integrations or customer interviews ran.

The source appendix and per-file manifest distinguish working-tree changes from committed history. Applied Flyway status is unknown. The pre-existing V18 change must be preserved. These limits prevent claims of secure isolation, completed billing, production readiness, legal compliance, or successful deployment.

Public sources were consulted on this review date. Provider policies/prices and maintained framework versions can change. Some regulator PDFs were discoverable through indexed primary-source excerpts but failed direct opening; those limits appear in section 15. Design recommendations below are Codex's reasoning unless explicitly described as a source fact.

## 3. Product direction alternatives

| Direction | Reuse and cost | Benefit | Main risk | My disposition |
|---|---|---|---|---|
| A. RA-first adaptation | Keep tenancy, exact-money conventions and much entity structure; add verified membership, landed address interpretation, dues rules and communication | Focused pilot aligned to current draft | Strata assumptions may survive accidentally | **Recommend**, after first-customer confirmation. |
| B. RA + strata with explicit capabilities | Shared core; community type/capabilities control optional block, guard, visitor and finance workflows | Preserves wider market path | Designing every variant before one pilot increases state combinations/testing | **Design seams now, implement second profile later** when there is a real customer. |
| C. Rewrite backend in Node.js or Python | Rebuild source, security tests, SQL/ORM mapping and operating knowledge; React/PostgreSQL can remain | Potentially appropriate if the maintaining team has materially better skills/tooling there | Rewrite does not solve undefined membership, money or response rules | **Insufficient evidence to justify** now. |

Do not create a universal configurable workflow engine. A few explicit community capabilities can be sufficient: address shape, guardhouse availability, enabled modules and approved dues basis. RA/JMB/MC/KRT are organizational/legal distinctions, not freely interchangeable marketing labels. JPPM's FAQ states that association spending limits and membership conditions depend on the association's constitution. That supports obtaining the actual constitution and authorized decisions, rather than inferring RA obligations from condominium bills. [JPPM FAQ](https://www.ros.gov.my/portal-main/faq?keyword=persatuan+pendudu&page=3&per-page=5).

## 4. Complete stakeholder requirement assessment

Effort labels are relative for this repository, not time estimates: S = bounded addition, M = several tested workflows, L = substantial domain/integration work, XL = product plus operating service. All feature work depends on a proven tenancy foundation.

| ID | Disposition | Justification and proposed boundary | Effort / decisive acceptance evidence |
|---|---|---|---|
| ST01 Super Admin | **Retain/adapt** | Manage community metadata and lifecycle with a distinct platform principal. Support access to resident data must be explicit, auditable and scoped; platform ownership alone should not grant casual browsing. | M; tenant admin denied platform actions; authorized platform onboarding succeeds and rolls back on failure. |
| ST02 RA Admin | **Adapt** | Separate address-review, treasurer, payment-recording, expense-approval and safety capabilities. One all-powerful committee login would lose accountability. A reviewer cannot approve their own address claim by default. | L; allowed/denied action matrix and conflict-of-interest cases. |
| ST03 Verified Resident | **Adapt** | Verification is a revocable state of the person's community membership, separate from role, association membership and dues status. Check current membership on sensitive actions. | L; approved user gains scoped access; revocation/move/stale token denies access; no cross-community leakage. |
| ST04 Unverified Resident | **Retain/improve** | Publish a deliberately safe announcement projection and verification status/help. Public content excludes resident lists, exact addresses, finance/receipts and safety incidents. | M; fresh/unverified/logged-out/verified cases tested independently. |
| ST05 Monthly invoices + QR/FPX | **Adapt, high priority** | Automatic invoicing is distinct from automatic debit. Use an approved fee schedule and liability basis, idempotent first-of-month run, payment intents, authenticated provider events and reconciliation. One provider initially. | L; replay/concurrent monthly runs produce one invoice; callback duplicates create one posting; wrong amount/account cannot settle a bill. |
| ST06 WhatsApp reminders | **Adapt, conditional integration** | Official Business Platform with permission records, approved templates where required, opt-out, quiet hours and spend control. Stop reminders after confirmed payment, dispute or exclusion. | L; paid-before-send race suppressed; duplicate/retried reminder bounded; opting out prevents future sends. |
| ST07 Transparency ledger | **Adapt, high priority** | Show defined balances with freshness and reconciliation labels. Add approved expense entries and redacted receipts; distinguish fees owed, cash recorded, provider-cleared and bank-reconciled cash. | L; reports reproduce ledger totals and opening balance; residents cannot fetch raw private receipts. |
| ST08 SOS to 10 nearest | **Revise and pilot separately** | Prefer up to 10 eligible, consenting community responders, ranked by an agreed location basis, plus designated safety committee. Track acknowledgement/escalation. Exact nearest live phones are not available by assumption. | XL; actual device delivery/ack/failure drills, consent withdrawals, insufficient responders and location-denied cases. |
| ST09 QR patrol | **Adapt, later pilot** | Treat a QR as a checkpoint identifier, not proof a person physically patrolled. Record route/shift/member/timestamp, replay/anomaly handling and offline sync semantics. Confirm organization and physical permission. | L; copied QR, repeated/out-of-order scan, wrong patrol team and duplicate offline upload tests. |
| ST10 Zero-courier pickup | **Adapt** | Default to seller porch or agreed community point. Guard post is an optional real facility with permission/custody rules. Reveal detailed pickup information only to authorized participants at the appropriate stage. | L with orders, M for listings only; wrong buyer denied address; pickup/no-show/cancel states tested. |
| ST11 Food preorders | **Adapt/defer until commerce basics** | Bounded daily menu, capacity, cutoff/time slot, order acceptance and cancellation. Reserve capacity atomically; review food-operator requirements before onboarding. | L; last-unit concurrent orders, cutoff timezone, cancellation/capacity release and refund decisions. |
| ST12 Service directory | **Adopt as first commerce experiment** | Moderated local listings with clear scope and contact consent can test demand with less payment/dispute complexity. A listing badge states exactly what was checked. | M; provider controls visibility; rejected/suspended listings hidden; reporting and moderation work. |
| ST13 School carpool | **Defer; narrow discovery first** | A parent-introduction directory is already sensitive; paid booking/transport is much broader. Do not expose children's exact school routes or home locations in a public match list. | XL if transport; consent/safeguarding/insurance and applicable local requirements unresolved. |
| ST14 Neighbor-vouched | **Adapt** | Separate address verification from transaction/service reviews. Prefer attributable, permission-scoped endorsements with evidence type, appeal and anti-abuse rules. A neighbor is not automatically an independent reviewer. | L; self-review, duplicate identities, collusion reports, revocation and retaliation moderation cases. |
| ST15 RA SaaS | **Adopt business hypothesis** | Quote a transparent subscription after measuring RA willingness to pay and support load. Avoid a suspension policy that suddenly removes financial records or misleads residents about emergency support. | M; billing entitlements, grace/read-only/export behavior and committee turnover tested. |
| ST16 Transaction fees | **Conditional/defer marketplace take rate** | Keep provider costs, platform charges, seller payouts and refunds separate. Low-value transactions can make a small flat charge materially expensive. Provider approval and fund flow govern feasibility. | L; fee disclosure, gross/net reconciliation, refund and settlement invariants. |
| ST17 Paid pins | **Defer until moderation/adoption** | Clearly labeled sponsored placements with duration, audience and refund rules. Official and urgent communications retain priority. | M; expiry, moderation rejection, payment reversal and priority behavior. |
| ST18 3-5 km outside ads | **Defer/experiment** | Business-location relevance can use declared/validated business position and community centroid; no resident tracking is needed. Define radius as a setting, not a proven optimal distance. | M; outside advertiser denied resident data; radius/audience rules and ad approval tested. |
| ST19 Stack/integrations | **Retain architecture; update supported baseline deliberately** | Generic Node/Python examples do not establish a rewrite requirement. Preserve real PostgreSQL isolation tests and existing Java knowledge; evaluate provider adapters behind interfaces. | M-L; characterized upgrade and integration contracts pass on supported versions. |

No stakeholder item is silently dropped. Deferred items remain in the roadmap with a reopening condition. The first release would not claim full compliance with this entire draft.

## 5. Trust, geography and membership model

### 5.1 Keep five concepts distinct

1. **Authenticated identity:** control of an account and its authentication methods.
2. **Community membership/residency:** a relationship to a specific community/address over time.
3. **Verification:** an authorized reviewer has accepted defined evidence for that relationship, for an effective period.
4. **Association membership/fee liability:** a separately governed obligation or participation state.
5. **Permission:** authority to perform a specific action now.

Conflating these would produce incorrect dues, overbroad access or stale rights. A treasurer can also be a resident. A verified resident may have dues waived. An owner living elsewhere can differ from an occupant. An address reviewer need not see all receipts. Account activation and family records do not establish consent from every person in a household.

### 5.2 Proposed minimal state model

Use a membership/address-verification state such as PENDING -> APPROVED / REJECTED, with APPROVED -> REVOKED / EXPIRED / MOVED_OUT. Retain actor, reason, timestamps, evidence reference and effective period. The exact state names and retention periods remain proposals. Avoid collecting identity-card images by default; first determine the least intrusive evidence the RA can legitimately and practically verify.

Review and approval must run in a transaction, prohibit self-approval where appropriate, and write an attributable event. Changing address invalidates or reopens verification under an explicit policy. Appeal/re-review should preserve prior decisions. A revocation must affect sensitive API actions even if an access token still carries old claims; use current membership checks or an authorization-version mechanism rather than trusting a 15-minute status snapshot everywhere.

Retain tenant-local identities initially if one community is sufficient for the pilot. If the stakeholder requires one login across multiple communities, record a separate identity/membership ADR. Do not introduce a global-user bypass into every RLS policy just to simplify sign-in. Multi-community support changes login, token scope, membership uniqueness, consent and own-record rules.

### 5.3 Geography

The W3C API describes device position, requires permission, and includes timeout/error/privacy behavior. It does not attest property ownership or lawful residence. Consequently, GPS can support navigation or an optional check, but cannot replace RA verification. [W3C Geolocation](https://www.w3.org/TR/geolocation/).

For landed homes, a community->property/address relationship should not require an invented condominium tower. Evaluate optional real groupings such as street/block, preserve stable property IDs, and add structured address data only as needed. Home coordinates, current device location, community boundary and business-ad radius have different purposes and access rules. An address-based nearest-neighbor query answers “which registered homes are nearby,” not “who is nearby and available now.”

PostGIS is an option if actual boundary/distance queries justify it; it is not required merely because the heading says geofencing. Start by defining the query, precision/accuracy tolerance, permitted location sources and expected volume. Never fetch all residents' coordinates into a browser to compute neighbors.

## 6. Finance, billing and gateway design

### 6.1 Establish the billable agreement first

Obtain the RA constitution/approved fee resolution and identify the liable billing account. The current unit/month/type unique key is useful only if “one invoice per property” is correct. Association membership, occupancy, owner status and willingness to contribute must not be treated as equivalent. Rules needed: amount, effective month, due date, waiver, vacancy/move, proration, late charges if authorized, disputed amounts, opening arrears and payment allocation.

For a pilot, a clearly approved fixed monthly schedule with explicit exceptions is preferable to a general tariff engine. Run at the first of the month in Asia/Kuala_Lumpur, record the billing period, provide preview/dry-run, and rerun missed periods safely after outages. A unique business key and per-community job-run record must protect retries and concurrent execution. Do not depend on one in-memory scheduler invocation at midnight.

### 6.2 Separate obligations, attempts, receipts and settlement

Proposed chain:

```text
approved fee schedule -> issued invoice -> payment intent/attempt
                     -> authenticated provider event -> posted payment allocation
                     -> fee/settlement records -> bank reconciliation
```

Track intent states such as CREATED, PENDING, SUCCEEDED, FAILED, EXPIRED and UNKNOWN independently from invoice balance. Browser closure/timeout is an unknown outcome, not a reason to create another successful payment. Persist unique provider-account/event/transaction identifiers; constrain one allocation per effective payment; match expected merchant, currency, bill and amount. Handle callbacks before/after browser redirects and after an invoice is already settled. An additional genuine payment needs an explicit excess-payment/refund process rather than silently discarding money received.

Billplz documents server callbacks, independent callback/redirect ordering, signature verification and sandbox separation. For a production candidate, require X Signature verification and durable idempotent processing; don't mark an invoice paid from untrusted browser parameters. Use bounded reconciliation for missed events. This is a design inference from the provider contract, not evidence an integration exists. [Billplz API](https://support.billplz.com/api).

DuitNow QR is a payment scheme with static/dynamic flows and issuer/acquirer roles. A displayed QR image alone does not give BAiTI a reliable paid event or identify which household paid. Use an onboarded provider/acquirer path with an appropriate transaction reference, or label a static-QR workflow as manually reconciled. [PayNet domestic QR](https://docs.developer.paynet.my/docs/duitNow-QR/integration/merchant-presented-QR/domestic-QR), [PayNet QR data object](https://docs.paynet.my/docs/duitnow-qr/merchant-presented-qr/qr-data-object).

A payment gateway is required for the fully automated collection proposal. A payment gateway SDK is not inherently required; a documented HTTPS API adapter can suffice. Billplz is a candidate, not a selected provider. Obtain evidence of actual RA/nonprofit onboarding, merchant-account ownership, accepted rails, callback/sandbox capability, refund support, payout schedules, fees and terms. Platform-wide collection followed by redistributing RA/seller funds is a different commercial arrangement; do not implement it by assumption. Start with direct settlement to the appropriate organization/seller where supported and approved.

### 6.3 Money and accounting invariants

Keep NUMERIC(12,2)/BigDecimal and decimal JSON strings for existing MYR amounts until a justified field-specific requirement changes them. Validate scale, positivity, range and canonical format at boundaries. Provider integer-minor-unit conversion must be exact and reject fractional sen. Never use floating point or an LLM to approve payments, compute official balances or decide fees.

For a bill, lock the bill/allocation aggregate during recording; correctly serialize concurrent partial payments and manual/gateway races. Preserve original postings. Model refunds/reversals/credits explicitly, with linkage, reason and approval rather than relying on negative rows that the current payment CHECK rejects. Define whether receipts represent receipt of money, invoice settlement or bank settlement.

### 6.4 Transparency without a misleading bank balance

The draft's real-time balance is currently underspecified. Separate:

- **Outstanding receivables:** issued obligations minus valid allocations/credits.
- **Recorded cashbook balance:** opening balance plus posted inflows minus posted outflows.
- **Provider-cleared funds:** confirmed provider amounts, with fees/refunds and settlement status.
- **Bank-reconciled funds:** matched bank movements as of a displayed reconciliation timestamp.
- **Fund commitments/available budget:** a separate policy calculation if spending is earmarked.

A cashbook can be a bounded first release if its limitations are explicit. Do not label it full audited accounting. Introduce balanced journal/fund structure when transfers, accruals, restricted funds or full accounting reports make that necessary. Before publishing, define reconciler/approver duties and opening-balance evidence. Expense states should distinguish draft, submitted, approved, paid and voided/reversed. A receipt upload alone is not proof of payment or approval.

Residents should see approved summary/report versions and redacted documents. Raw bank account numbers, identity details, household arrears and unrelated vendor personal information need not be public to create transparency. Verify access on the download endpoint and storage object, not only the UI link. Refunds/corrections should remain visible as attributable history.

## 7. WhatsApp and durable notifications

Use official WhatsApp Business Platform if automated WhatsApp reminders are accepted. The current policy requires appropriate permission/opt-in and honoring opt-outs; outside the 24-hour customer-service window, approved message templates are required. Category and pricing depend on Meta's rules and message contents. Do not promise free or unlimited reminders, or assume every arrears notice qualifies for a specific category. [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy).

Proposed implementation:

1. Store channel purpose, consent source/time/version, destination validation and withdrawal.
2. Commit a notification/outbox event atomically with the business transition when delivery matters.
3. Use a worker with per-event idempotency, bounded retry/backoff and a failed-delivery state.
4. Recheck invoice balance, disputes, user eligibility and consent immediately before sending.
5. Record provider message ID and delivery outcome with limited retained personal content.
6. Give the RA a preview, quiet hours, frequency cap, manual pause and spend limit.

One sender for every RA versus a sender per RA is an onboarding/governance decision; it affects branding, consent, account ownership and provider setup. It must be resolved before implementing credentials and webhook routing. Do not log full reminder messages and phone numbers merely for convenience.

In-app notifications can be the first working channel. An in-app-only release must be labeled as not yet satisfying ST06. Link-out/manual WhatsApp drafting can support an explicitly manual pilot, but it cannot be called automated delivery. Browser/chat-session scraping is not an appropriate substitute for the documented business interface.

## 8. SOS and patrol operating design

### 8.1 Reframe the promise

Sending an alert is different from ensuring assistance. The feature must have a named operating owner, trained/briefed responders, opt-in, a test mode and actual device drills. Do not tie emergency assistance eligibility to dues payment. The draft restricts the app feature to verified residents; unverified users should still have clear access to public emergency/help information, with the exact assisted path decided by the operator.

Proposed flow: deliberate activation -> server acknowledgement with incident ID -> selected recipients and safety committee -> durable dispatch -> responder acknowledgement -> escalation/continued status -> cancellation/resolution -> restricted incident record. Preserve an explicit “not sent/offline,” “received by server,” “delivery pending,” and “acknowledged” distinction. Retry must not create a second incident. A cancelled incident can need an all-clear update; acknowledgement is not evidence someone arrived.

Recommend **up to 10 consenting eligible responders**, not a guaranteed fixed ten. Rank by agreed registered-home distance initially, within the same community and an approved boundary; exclude the caller and ineligible/revoked users, and define household deduplication. Address-based ranking avoids default continuous tracking but does not establish availability. If only three responders are enrolled, tell the operator and user the real coverage. Safety committee notification is an explicit path, not an eleventh fallback that silently disappears.

Do not block urgent activation while waiting indefinitely for GPS. An incident can reference a confirmed home address, optional user-entered description and separately labeled device coordinates/accuracy/age when available. Precision is shared only with authorized responders. Add abuse management, accidental-trigger cancellation and a silent mode where a loud alarm could worsen an incident; the exact UX needs operator/user validation.

### 8.2 PWA versus mobile scope

An accessible web/PWA pilot can test normal RA workflows. It does not establish the reliability of a background SOS receiver. WebKit documents Home Screen web-app requirements, permission prompts and Focus interaction for iOS Web Push. These conditions require testing on the actual target devices/settings; no promise of bypassing mute/Focus follows. A native app also requires real delivery tests and operating procedures. [WebKit Web Push](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

Choose native delivery only if a pilot shows a concrete requirement the web path cannot meet and the team can maintain it. Keep the API/channel seams reusable, while acknowledging React web components do not automatically become React Native screens.

### 8.3 Patrol

Confirm whether the stakeholder means registered KRT/Skim Rondaan Sukarela or an informal RA patrol. They should not share an official label without confirmation. JPNIN publishes separate Rukun Tetangga/SRS instructions; obtain the pilot organization's actual authority and procedures. [JPNIN circulars and administrative directions](https://www.jpnin.gov.my/web/pekeliling-surat-pekeliling-arahan-pentadbiran).

A basic model needs authorized patrol members, shifts, routes, checkpoint IDs, scan observations, synchronization and supervisor review. Static QR codes can be copied; a successful scan is a recorded claim, not proof of physical presence. Optional location/time consistency checks should carry uncertainty and privacy limits. Rotating tokens or hardware verification raise cost/maintenance and need a real fraud problem to justify them. Avoid publicly revealing patrol routes, unattended periods or exact personnel locations. Physical signs on lamp posts need permission from the relevant owner/operator; approval is not implied by the app proposal.

## 9. Commerce, services, reputation and carpool

### 9.1 Start with a useful, limited marketplace

Test a moderated service directory or local listings before introducing payment custody, checkout and dispute handling. This can validate whether enough trusted residents want to buy/sell locally. It is a commercial experiment, not evidence that marketplace revenue will fund the RA service.

For actual orders, define seller/listing moderation, stock/capacity reservation, acceptance, pickup readiness, collection confirmation, expiry/no-show, cancellation, refund and dispute ownership. Use a seller-specific pickup location and access scope; exact home coordinates should not be broadly exposed in search or ads. An order pickup code can help confirmation but is not a guarantee of product quality. A guard post needs explicit staffing/custody permission; a guardless community should work without it.

Food preorders need a clear cutoff and local time slot, per-menu capacity, atomic reservation and cancellation capacity-release rules. Document ingredient/allergen information and seller representations appropriate to the service, without generating an unsupported “safe,” “halal,” licensed or certified badge. MOH's food-safety FAQ and registration material identify obligations relevant to home food businesses; seller onboarding should use the applicable current requirements and any local-authority rules. [MOH food safety FAQ](https://hq.moh.gov.my/fsq/xs/faq.php), [MOH Penang registration guidance](https://jknpenang.moh.gov.my/jknpenang/index.php/bahagian-keselamatan-kualiti-makanan/1080-pendaftaran-premis-makanan).

If BAiTI operates a marketplace, it must assess supplier disclosures, prices/fees, order acknowledgements/corrections, complaints and retention obligations under the applicable electronic-trade rules. The KPDN-hosted 2024 regulations were found through an indexed primary PDF, but direct retrieval timed out. This report therefore treats exact scope, current amendments/enforcement and language/disclosure details as a required legal verification task before marketplace launch. Do not assume the existing EN-only baseline is adequate. [KPDN 2024 regulations PDF](https://repositori.kpdn.gov.my/bitstream/123456789/5299/1/PERATURAN%20URUSNIAGA%20PERDAGANGAN%20DALAM%20ELEKTRONIK%202024.pdf).

### 9.2 Reputation

“Verified neighbor” means the address/membership check specified by the system. It does not establish trade competence, criminal clearance or product safety. Distinguish a vouch for knowing someone from a review tied to a completed transaction or service. Keep review eligibility and publication rules explicit; prevent self-review and duplicates, rate-limit abusive reports, retain moderation reasons and allow correction/appeal. Avoid assuming a closed community eliminates harassment or collusion. Consider qualitative tags and evidence labels before an aggregate star score that hides sparse data.

### 9.3 Carpool

The school-matching idea changes the threat model: child relationships, routine travel, school/location information and interpersonal trust. Start with parent-led discovery and a clear opt-in boundary only after safeguarding and operating responsibilities are resolved. Do not silently turn `family_members.age` into a child profile directory. Separate voluntary cost-sharing from paid transport; applicable insurance, licensing and consent questions require current local evidence. No such clearance was established in this review. Until then, defer the matching feature and retain it as a discovery track, not an unfinished button in the launch UI.

## 10. Technical issues to resolve before feature expansion

The security-review verdict for this **static foundation scope is Review needed**. The following findings are concrete review leads or design contradictions, not evidence of a live breach. No runtime exploit claim is made.

| Finding | Source path within `projects/baiti` | Failure path / impact | Smallest useful settling work |
|---|---|---|---|
| CX01 Required pivot tenant missing from ORM join | `people/Role.java` under main Java; V6 | ManyToMany association insert supplies role/permission IDs, while tenant_id is NOT NULL without default; likely assignment failure. Read isolation on joins also needs proof. | Explicit tenant-aware join mapping/design; same-tenant assignment positive test and raw cross-tenant pivot denied test. |
| CX02 Privileged owner assumption conflicts with FORCE | V28; `infra/db-init/01_roles.sh`; architecture 6.5/P05d | FORCE subjects owners to policies; ordinary migrator lacks BYPASSRLS, tenants is SELECT-only and super_admins has no policy. Ownership alone cannot implement planned platform auth/onboarding. | Precisely designed admin functions/policies/privilege boundary with real positive and rollback tests; keep baiti_app non-owner/NOBYPASSRLS. |
| CX03 Pool context not implemented | `config/DataSourceConfig.java`; `TenantAwareBaseEntity.java` | No runtime GUC wrapper/resolver/filter; SQL and annotation existence cannot establish tenant isolation. Empty/invalid/reset contexts need explicit handling. | P05a with A/B positive controls, reuse/exception/reset-failure tests. |
| CX04 Same-tenant FK integrity not explicit | V7/V10-V27 FKs | The referencing row can carry tenant A while a plain FK points to B's ID. RLS on the row is not the same invariant as composite tenant equality. | Choose service+DB integrity strategy; add direct SQL negative controls and tenant-qualified composite references where justified. |
| CX05 V18 history/document mismatch | local V18, HEAD version, ComplaintUpdate | Current local user_id avoids actor/audit name collision; checksum/application unknown. Resetting it could restore invalid DDL; editing applied history could break validation. | Preserve both versions and provenance; inspect only an authorized DB ledger later; choose forward correction or justified pre-application repair. |
| CX06 INET mapping needs runtime proof | `system/ActivityLog.java`, V27 | Java String without an explicit INET mapping may conflict with schema validation/binding, depending on actual Hibernate/dialect behavior. | Real PG/Hibernate validate and insert/read test; do not overstate a static suspicion as executed failure. |
| CX07 Audit authority and completeness | JpaConfig, Event, activity_logs; SRS FR-AUD | Empty auditor cannot provide event creator; global actions lack a global audit representation; best-effort async audit can lose required records. | Define actor/global event/durability contract and transaction/worker tests. |
| CX08 Skeleton auth and health exposure | SecurityConfig and application.yml | JWT/RBAC/admin not present; anonymous detailed health is a bootstrap setting. | Implement documented auth state/authorization tests and production health projection before external exposure. |
| CX09 Financial correction gap | Bill/Payment, V14/V15, P10 | Positive-only append-only rows are insufficient as a defined refund/reversal model. | Explicit correction/allocation model and concurrent/manual/provider race tests. |
| CX10 Gate/status drift | README/CLAUDE/status/module state, sole HealthIT | Authored/compiled marked complete alongside runtime blockers; dependency order may have been crossed without proof. | Dated current evidence pointer; run migration/boot/isolation gates before progressing. |

PostgreSQL documentation confirms that FORCE binds owners and that referential-integrity checks bypass row security; these facts support CX02/CX04. The exact application outcomes remain to be tested in this project. [PostgreSQL 16 row security](https://www.postgresql.org/docs/16/ddl-rowsecurity.html).

Additional design work: same-tenant own-record authorization; stale membership revocation; current-setting empty-string semantics; cookie refresh/logout/CSRF consistency; booking interval overlap beyond identical slot labels; production-safe logs; actual coverage gates. Do not weaken tests, disable RLS or use a privileged app connection to make bootstrap pass.

## 11. Proposed architecture and schema concepts

Maintain one backend deployment and one React application initially. Keep the established exact-money and three-layer tenancy direction, while repairing the actual contract issues. Use explicit module interfaces and a small durable outbox/worker for accepted delivery requirements. No Kafka, Kubernetes, vector store, microservice split or local LLM is justified by this draft.

Proposed modules: community/platform; identity/authorization; property and membership verification; dues/collections; finance transparency; communication/consent; optional neighborhood commerce; optional incidents/patrol; later monetization. These are logical boundaries, not necessarily new top-level repositories.

Candidate schema additions, subject to accepted requirements and a reviewed migration plan:

| Need | Candidate records | Critical invariants |
|---|---|---|
| Community fit | community profile/capabilities, address/property attributes | No fake block requirement; no automatic legal/fee assumption from profile label. |
| Trust | membership verification events/evidence references | Scoped reviewer, effective period, immutable reasons, no self-approval. |
| Dues | approved fee schedules, billing accounts/run records | Explicit liability; unique period/job outcome; old invoices retain original terms. |
| Gateway | payment intents/attempts/provider events/allocations/settlements | Merchant+transaction uniqueness; authenticated callback; exact currency/amount; idempotent posting. |
| Money transparency | opening balances, expense/approval/receipt/reconciliation records; journal/fund records if needed | Posted history, no silent edits; report freshness and redaction. |
| Notifications | purpose-specific consent, subscriptions, outbox, delivery attempts | Tenant context, dedupe/retry bounds, opt-out and send-time rechecks. |
| SOS | responder enrollment, incidents, recipients, acknowledgements | Eligible recipients only, limited precise data, real state and test mode. |
| Patrol | teams/shifts/routes/checkpoints/scan observations | Authorized teams, replay tracking, uncertain physical-presence claims explicit. |
| Marketplace | seller profile/listing/slot/order/pickup/review/dispute | Own-scope and stock/capacity concurrency; terms snapshots and address privacy. |
| Monetization | RA subscription/entitlement, approved campaign/placement | Clear service charge, expiry/refund, moderation and official-message priority. |

This table is not proposed executable DDL and does not establish the final table count. Existing 26 relations are a starting point, not a limit or product checklist. Avoid creating all candidates before validating a slice.

Illustrative APIs for a future contract review: `POST /api/residency-requests`, scoped review/decision subresources, `GET /api/public-announcements`, billing-run preview/execute, `POST /api/bills/{id}/payment-intents`, a provider-authenticated webhook, scoped finance reports/receipt downloads, and an incident create/acknowledge flow. These names are examples, not routes present in code. An unscoped webhook must recover the intended merchant/community from a server-owned mapping; it must never trust tenant IDs supplied by a payer.

### Framework maintenance

Keep language/framework choice separate from maintenance. Spring's release announcement states 3.3.x open-source support ended with 3.3.13 in June 2025; this project declares 3.3.5. That warrants a bounded supported-baseline migration before external release, not an assertion that every dependency is exploited or that a rewrite is necessary. [Spring Boot 3.3 support announcement](https://spring.io/blog/2025/06/19/spring-boot-3-3-13-available-now/).

Select a supported target against current Spring requirements, the actual JDK, Hibernate tenant APIs, Flyway, PostgreSQL, springdoc, tests and tooling. Capture existing failing/passing behavior, upgrade in a reviewable slice, and rerun real PostgreSQL security tests on the target. Do not copy a previously recommended intermediate version after its support period has ended. [Current Spring Boot requirements](https://docs.spring.io/spring-boot/system-requirements.html).

## 12. Privacy, organizational responsibility and compliance research

The draft expands sensitive data: home addresses, membership evidence, financial history, incidents, patrol movements, sellers and children's travel. Conduct a purpose/access/retention assessment before collecting each. Community data isolation remains necessary; within-community authorization and document redaction are equally important.

Indexed excerpts from the Malaysian regulator's FAQ distinguish ordinary data-protection obligations from registration and describe DPO triggers, including regular/systematic monitoring as well as volume thresholds. The FAQ itself returned 404 on direct opening, so the excerpt is a primary-source research lead with a current-access limitation. A small pilot should not assume every obligation disappears below a numeric threshold. Obtain the current official instruments and assess exact controller/processor roles and applicability for the RA, BAiTI operator and providers. [JPDP FAQ](https://www.pdp.gov.my/ppdpv1/en/faq/).

Required practical work: identify processing purposes and accountable organizations; provide notices and real consent controls where applicable; minimize evidence collection; segregate financial/legal retention from general deletion; set restricted support access; document provider/cross-border processing; redact logs/downloads; rehearse incident response and data export/exit. Obtain current regulator guidance before fixing legal notification deadlines into a runbook. The DBN PDFs were indexed but returned 404 on direct opens during this review, so no fully verified deadline/compliance claim is made here.

Commercial marketplace rules, food seller obligations, transport/insurance, advertiser restrictions, tax/e-invoice treatment and association billing powers are separate scope questions. Do not represent technical controls or model agreement as legal certification. The needed evidence should be requested from the actual RA/provider/qualified reviewer as appropriate, rather than invented as app defaults.

## 13. Competition, adoption and monetization

i-Neighbour's own feature page advertises billing/payment, incident reporting, panic alerts, merchant/community features and optional gateway/accounting integration. Its emergency guide also describes recipient acceptance, testing and offline distinctions. Those are provider statements, not independently measured effectiveness. They establish that feature overlap exists; they do not establish BAiTI's market price or an outcome benchmark. [i-Neighbour features](https://www.i-neighbour.com/features), [panic-button guide](https://www.i-neighbour.com/user_guide_panic_btn).

Potential differentiation to test: a simpler RA/guardless onboarding experience, transparent reconciled money reports, local service discovery with limited disclosure, and predictable support/cost. Do not claim any of these is unique or demanded. Interview actual committee members and residents; observe the current manual workflow before replacing it.

Pilot evidence should cover completed address approvals, time/steps to issue and reconcile a dues period, resident understanding of amount/payment status, committee effort, reasons for non-adoption, actual support volume, and willingness to pay. Record denominators and dates. A claim that reminders reduced arrears requires a baseline and comparable period, not a count of messages sent. A safety outcome is not measured by successful API dispatch.

### Cost and fee model

Use this total monthly cost model:

```text
app compute + database + storage/backups + bandwidth/IP/domain
+ messaging/provider plan fees + per-transaction fees + monitoring
+ support/moderation/operations + tax/FX where applicable
```

The old Fly.io US$5-10 assumption is not a verified current app+managed-DB budget. Its current documentation lists Managed Postgres starting at US$38/month and a small example app+managed-DB total around US$44; advertised low compute prices in that table use US regions and vary by region. Singapore is listed, but Malaysian latency and a BAiTI-specific quote were not measured. This materially challenges any RM30 total assumption for that managed topology. Self-managed/external PostgreSQL is a different operating/cost arrangement. [Fly resource pricing](https://fly.io/docs/about/pricing/), [Fly regions](https://fly.io/docs/reference/regions/).

Billplz's published page lists free Basic membership, FPX B2C at RM1.25, and RM999 annual membership with RM0.75 B2C; it lists wallet/QR pricing separately and application requirements. Confirm actual merchant quote, taxes and rail eligibility. Illustrative arithmetic: 100 successful RM30 dues payments cost RM125 at RM1.25 each, **4.17% of RM3,000 gross**, before any platform fee. RM999/12 divided by RM0.50 savings is about **167 transactions/month** to offset that annual membership alone. This is scenario arithmetic, not a commercial recommendation. [Billplz pricing](https://www.billplz.com/pricing).

The stakeholder's “small fee” therefore needs a percentage-impact check at actual ticket sizes. Prefer a transparent subscription hypothesis for core RA value, with optional provider charges clearly allocated, rather than assuming marketplace commissions and ads will subsidize everything. Paid pins and external ads should follow demonstrated traffic, approval and moderation capacity.

The prior workspace RM30/month ceiling is context, not newly confirmed commercial authorization. If retained for BAiTI, cost the entire deployment and service model before committing to a live pilot. No complete within-RM30 hosting configuration was verified. Do not use expiring credits, idle/sleep behavior or untested native-image memory estimates to make the budget appear proven.

## 14. Bounded release sequence and acceptance gates

These are proposed work orders for consolidation, not instructions to implement all phases now. Time estimates require actual capacity and first-customer scope; relative sequencing is more defensible at this stage.

| Stage | Outcome | Entry/exit evidence | Preserve/defer |
|---|---|---|---|
| R0 Product/baseline decisions | Confirm RA-first pilot and resolve critical liability/verification/money ownership questions | Written actor/requirement map; current counts/dirty state; authorized disposable test target | Preserve existing source/local V18; no schema execution during research. |
| R1 Prove and repair foundation | Fresh migrations + JPA boot, privilege paths, tenancy, auth and same-tenant integrity | Real PG16 positive/negative tests; actual runtime non-owner role; G-RLS I-1-I-9; fresh/upgrade/retry evidence as applicable | No feature delivery claim before this gate. |
| R1b Supported stack | Characterized supported Spring baseline | Full selected unit/PG integration/tenancy checks on chosen target; compatibility record | Avoid combining major upgrade with multiple new domains. |
| R2 Trusted membership + announcements | RA review workflow and safe unverified entry | Self-approval denied; verified/revoked/moved/foreign-tenant cases; authorized public content only; accessible phone journey | No marketplace payment or SOS promise. |
| R3 Dues and finance pilot | Approved billing schedule, monthly idempotent run, exact recorded payments/reporting | Concurrent runs/payments, actor approvals, disputed/waived rules, receipts/redaction, reconciliation | Manual recording may be an explicitly labeled intermediate pilot. |
| R4 One live payment candidate + reminders | Authenticated sandbox integration, direct merchant settlement contract, official notification channel | Duplicate/out-of-order/missing callbacks, wrong merchant/amount, signed payloads, safe retry, consent and send-time suppression | Production credentials/real collection require their own authority and readiness. |
| R5 Small commerce experiment | Moderated local directory/listing; later bounded preorder/pickup | Real pilot demand, seller policy, abuse handling; capacity/order concurrency if checkout is added | Defer take-rate assumptions and broad ad inventory. |
| R6 Safety/patrol pilot | Named response operation and tested device/scan workflows | Actual delivery/ack/offline/abuse drills; minimum enrolled coverage; permission and operating evidence | Remains separate from ordinary notification success. |
| R7 Expansion | Subscriptions/ads, second community profile, deeper commerce; carpool only if cleared | Measured adoption/support/cost and accepted scoped work orders | No automatic procurement/LLM/statutory module inclusion. |

For R1, fix migration-history policy only after identifying application history. Test a fresh empty owned schema; if prior installations exist, test upgrade with representative synthetic data and unrelated sentinels. Prove that recovery preserves prior records; a Flyway command exit alone is insufficient. Never run these against an unidentified production/local database or reset someone else's volume.

For ordinary feature slices, use failing behavior tests first, then implementation and meaningful permitted/denied cases. No test should succeed merely because RLS returns zero rows for everyone. For UI work, verify actual task journeys, keyboard/focus, errors, denied/empty/loading/partial states, money formatting and Malay/English layouts as chosen. Screenshots alone do not prove backend permissions.

Financial/notification acceptance cases to retain: same-community authorized success; another user's private receipt denied; foreign-tenant resource hidden; parallel partial payments and provider/manual race; month boundary and missed-run catch-up; timeout remains unknown; invalid signature denied; wrong merchant/amount quarantined; duplicate refund/notification suppressed; stale/revoked consent checked before send.

Recovery: use append-only schema changes after approval; keep app/DB compatibility during releases; preserve originals and dirty work; store safe configuration; maintain backup/restore evidence before live money collection. Research does not authorize deployment, account creation, vendor messages, real collections or notification campaigns.

## 15. Sources, uncertainties and consolidation instructions

Primary web sources supporting narrow claims are linked next to those claims. Local evidence uses the paths/numbered excerpts in `BAITI_CONTEXT_FOR_GEMINI.md`, the complete source appendix and captured logs. No external source is authority for the local application's execution state.

Access limitations recorded:

- JPDP general-practice page, FAQ and DBN PDF URLs returned 404 in direct opens, despite indexed primary excerpts. Their excerpts are discovery leads with limited current verification; retrieve current official instruments before adopting legal thresholds or deadlines.
- KPDN regulations PDF was located in the official repository and indexed, but direct open timed out. Exact obligations/current enforcement remain to verify; secondary reproductions were not used as technical/legal authority.
- JPNIN circular directory was discovered as a primary source pointer; a pilot-specific SRS procedure was not obtained.
- Malaysia.gov's KRT page presented a JavaScript/bot check; it was not treated as a fully read authority.
- JaGaApp website was inaccessible through the tool; its current site claims were not used to establish feature completeness or pricing. The competition conclusion only requires the accessible official i-Neighbour material.
- No provider account/merchant contract, actual WhatsApp rate card quote, live gateway sandbox, tax determination, association constitution or device pilot was supplied.
- Current hosting documentation supports cost caution, not a complete provider selection or measured latency recommendation.

When Gemini's report arrives, preserve its original and record its date/model/access limits. Compare every ST requirement and every material recommendation against local evidence and these uncertainties. Resolve differences through primary sources or targeted synthetic tests. A justified change can supersede this recommendation; do not let prior wording become an artificial constraint.

The next useful human decisions are: first pilot organization and property type; the meaning of “hybrid”; who is liable for dues and owns merchant accounts; the RA's verification/expense authority; who responds to incidents; and the actual recurring/support budget. These decisions would materially narrow the implementation. The remaining details can be settled incrementally within accepted work orders.

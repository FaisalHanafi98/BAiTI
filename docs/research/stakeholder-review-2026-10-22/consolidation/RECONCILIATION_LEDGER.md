# BAiTI reconciliation ledger

Date: 22 October 2026. All 164 source units are accounted for below; units are paragraphs, code blocks or non-header table rows, not a claim that every sentence is a separate recommendation. Multi-claim units can have several dispositions. The full source text and explicit decision mappings are preserved in [DECISION_REGISTER.json](DECISION_REGISTER.json). Adoption means a consolidator recommendation, not owner approval or implemented behavior.

## Decisions

### CD01 — Preserve independent inputs

**ADOPT**. Gemini is a rendered shared report, not a local repository audit. Preserve the DOM capture, expanded citation cards, original Codex research and frozen source appendix separately. Source presence does not establish source correctness.

Evidence: L01, L02. Next gate: Use the intake hash baseline and all 164 review units for coverage.

Source units: GU001, GU008, GU010, GU011, GU158, GU159.

### CD02 — Correct completion claims

**REVISE**. P03/P04 are partially authored against their packet DoD, not merely complete work awaiting Docker. Missing integration/architecture tests and configuration relaxation are authored-work gaps. Compilation proves neither successful migration nor tenant isolation.

Evidence: L03, L04, L05. Next gate: Refresh the dated current-state entry and complete foundation characterization before P05.

Source units: GU009, GU011, GU012, GU013, GU014, GU015, GU044, GU045, GU046, GU139, GU159, GU163.

### CD03 — Retain modular monolith

**ADOPT**. Keep Java/Spring, PostgreSQL, tenant isolation design and the planned React/TypeScript client. Stakeholder stack names are examples. Python and Node also support decimal arithmetic and database RLS; retaining Java is an implementation and team-fit decision, not an exclusive language guarantee.

Evidence: L02, L03. Next gate: Choose supported dependency versions in a separately tested upgrade slice.

Source units: GU002, GU040, GU072, GU074, GU075.

### CD04 — RA-first pilot with preserved options

**REVISE**. User confirmed the first pilot is a landed RA and hybrid means RA management plus neighborhood commerce. Preserve existing strata structures without promising a second complete product profile. RA-first does not require deleting condo structures. Exact RA identity, registration and governing rules remain unprovided.

Evidence: L02, L06, L07. Next gate: Use the confirmed direction; resolve the actual pilot entity and rules before residency and finance schema design.

Source units: GU002, GU071, GU072, GU076, GU078, GU079, GU083, GU141, GU146, GU147, GU164.

### CD05 — No invented reuse or effort precision

**INSUFFICIENT_EVIDENCE**. Reject 95% versus 65% versus 0% reuse and 320–400 hour estimates as measured facts. No work breakdown or comparable delivery data supports them. Type safety and exact decimals do not establish percentages.

Evidence: L02. Next gate: Estimate bounded slices after red tests and acceptance criteria exist.

Source units: GU002, GU073, GU077.

### CD06 — Supported dependency baseline

**REVISE**. Do not freeze Spring Boot 3.3.5 because it compiles. Official Spring announcement says the 3.3 line ended OSS support with 3.3.13. Select a supported compatible target using current support data; this review does not select or install a release.

Evidence: P01, L03. Next gate: Record compatibility, Java/runtime constraints and regression evidence in an upgrade work order.

Source units: GU002, GU040, GU163.

### CD07 — Separate domain concepts

**ADOPT**. Separate software tenant, portal identity/permissions, property, temporal residency verification and association membership/billing liability. These concepts are useful; five planes alone do not resolve every permission or legal case.

Evidence: L02, L06. Next gate: Write examples for owner, renter, absentee payer, committee member and moved-out resident.

Source units: GU004, GU080, GU081, GU088.

### CD08 — Legal basis and debtor are explicit

**REVISE**. Do not equate verified resident, RA member, property owner and debtor. Record governing entity, applicable locality, membership/contract or statutory basis, liable party, effective dates and exemptions. Avoid universal claims that every landed charge is unlawful or every verified occupant owes it.

Evidence: L06, P05, P07. Next gate: Obtain pilot rules and applicable authority; keep disputed eligibility out of automatic collection.

Source units: GU041, GU080, GU087, GU113, GU114, GU146, GU149, GU161.

### CD09 — Verification and evidence retention

**REVISE**. Adopt explicit request/review/reject/revoke/move-out transitions, reason, actor, timestamps and appeal/review controls. Seven-day proof deletion, bulk preverification and a ban on same-unit reviewers are proposals requiring an operational policy. Separate verification proof retention from legally required marketplace records.

Evidence: L06, P05, P07. Next gate: Approve evidence types, reviewer conflicts, retention/deletion including backups and service SLA before uploads.

Source units: GU023, GU058, GU086, GU089, GU141, GU148.

### CD10 — Public announcement projection

**REVISE**. Create an explicitly approved audience and sanitized projection for unverified users. Existing ALL means an internal audience and must not be silently widened. Resolve whether public means unauthenticated internet or authenticated applicants. Tenant identity must still be resolved safely.

Evidence: L03, L06. Next gate: Test audience/attachment/author/PII leakage for every access state.

Source units: GU025, GU042, GU057, GU063.

### CD11 — Scoped permissions before role schema

**REVISE**. An AJK can need resident and committee permissions in one account. A composite role can express that; a user-role pivot is not logically mandatory. Design grants, own-unit predicates, office terms and revocation first, then choose single composite roles or multi-role membership without accidental permission union.

Evidence: L03, L06. Next gate: Approve an access matrix and migration consequences; do not copy the absent users_roles table from narrative assumptions.

Source units: GU023, GU058, GU084, GU088.

### CD12 — Landed property adaptation

**REVISE**. Preserve IDs and relationships while deciding street/phase grouping, normalized lot/address and uniqueness rules. block_id can be adapted compatibly, but relabeling alone is not a full address model. Coordinates are optional sensitive house data and are not required for a billing pilot.

Evidence: L03, L06. Next gate: Test duplicate addresses, multiple occupancies, move-outs and existing condo records.

Source units: GU059, GU085, GU088, GU141.

### CD13 — Capabilities reflect real facilities

**ADOPT**. Default optional safety/commerce/guard facilities off. A guardless community cannot offer a fictional guard-post pickup. Capability enforcement belongs in the server as well as UI; pickup hubs require actual owner/operator consent.

Evidence: L06. Next gate: Use a small validated capability set; defer a generic JSONB configuration framework.

Source units: GU060, GU078, GU083.

### CD14 — Privileged platform RLS

**REVISE**. FORCE RLS plus current policies blocks intended platform operations even for the ordinary owner. Choose a narrowly scoped platform privilege model with positive and negative tests. Neither blanket NO FORCE nor broad owner access to all tables is accepted from the conceptual V29. Preserve baiti_app NOBYPASSRLS.

Evidence: L03, P02. Next gate: Approve the platform-policy design before any policy migration; prove tenant pool cannot reach it.

Source units: GU022, GU049, GU083, GU104.

### CD15 — Tenant GUC and connection lifecycle

**REVISE**. Handle absent, empty, malformed and stale app.current_tenant consistently and fail closed. NULLIF handles empty strings, not malformed UUIDs. A state-dependent helper must never be IMMUTABLE. Use the real HikariDataSource eviction API appropriate to the installed version, not an assumed proxy.evict method.

Evidence: L03, P02, P03. Next gate: Test pool reuse, exceptions, rollback, async/jobs and reset/close failures; update every effective policy, not just add an unused helper.

Source units: GU013, GU050, GU074, GU081, GU082, GU104, GU140, GU163.

### CD16 — Same-tenant referential integrity

**ADOPT**. RLS does not ensure referenced parent and child belong to the same tenant; referential integrity checks bypass it. Inventory relationships and add justified tenant-qualified keys/FKs with data validation and service checks. UUID unpredictability is not authorization.

Evidence: L03, P02. Next gate: Prove cross-tenant insert/update rejection, including direct JDBC and every new financial relationship.

Source units: GU013, GU051, GU074, GU081, GU082, GU104, GU163.

### CD17 — Preserve dirty V18 and determine history

**REVISE**. The committed duplicate updated_by column is invalid SQL; the working-tree user_id fix matches ComplaintUpdate. Preserve it. This does not prove that no different V18 was applied anywhere. Check each known target ledger/checksum before choosing unapplied-history correction or forward repair. No automatic commit or Flyway repair.

Evidence: L03, L04. Next gate: Target identity, Flyway info/validate and recovery evidence precede migration changes.

Source units: GU010, GU052, GU103, GU139, GU160.

### CD18 — Tenant-aware role-permission join

**ADOPT**. The current ManyToMany omits required tenant_id on roles_permissions. An explicit tenant-aware join entity is a strong repair consistent with P04. The first PostgreSQL error order is not yet observed. Count SQL relations and entities separately rather than inferring full mapping from totals.

Evidence: L03, L04. Next gate: Capture failing save/flush and then positive join persistence plus foreign-tenant denial.

Source units: GU017, GU047, GU048, GU084.

### CD19 — Event actor contract

**REVISE**. Read-only createdByUser can legitimately expose the same created_by audit column. The empty auditor leaves the required actor unwritten. Decide whether creator and audit actor are identical or separate domain facts; do not automatically add a second NOT NULL column without backfill and semantics.

Evidence: L03, L04. Next gate: Test event persistence with authenticated, system and absent actors and actual FK behavior.

Source units: GU016, GU053, GU104.

### CD20 — INET mapping requires runtime evidence

**REVISE**. ActivityLog String versus SQL INET is a concrete mapping concern. Test Hibernate schema validation and IPv4/IPv6/null round trips against the actual dependency version. Choose supported typed mapping or a justified schema change based on evidence.

Evidence: L03, L04. Next gate: Do not claim an observed validation failure or select TEXT solely from static inspection.

Source units: GU054.

### CD21 — Append-only domain enforcement

**REVISE**. Preserve database UPDATE/DELETE revokes for payments and audit rows. Immutable ORM mapping can reduce dirty updates, but Hibernate silently ignores entity edits and does not alone prohibit delete paths. Use constrained APIs/repositories, correction records and direct database denial tests.

Evidence: L03, P04. Next gate: Assert unauthorized mutation failure and unchanged persisted data; distinguish deliberate correction from a silently ignored edit.

Source units: GU018, GU070.

### CD22 — Complaint history retention

**REVISE**. cascade ALL plus orphanRemoval allows ORM deletion of historical updates. That can satisfy a child-first delete legally under ON DELETE RESTRICT; the defect is retention, not necessarily an FK violation. Align ORM, service operations and DB grants with the accepted retention policy.

Evidence: L03. Next gate: Test removal, parent deletion and permitted status changes before deciding exact cascade settings.

Source units: GU019, GU070.

### CD23 — Complete foundation tests and config

**ADOPT**. P03 requires MigrationIT and removal of fail-on-missing-locations relaxation. P04 requires architecture rules, aggregate smoke tests and auditing behavior. The packet does not require an arbitrary exactly-24 test-file count; meaningful aggregate coverage is the gate. JpaConfig already provides a stub auditor, so filename absence alone is not missing functionality.

Evidence: L04, L05. Next gate: Implement fail-first PostgreSQL characterization and preserve meaningful test output; G-RLS I1–I9 remains mandatory later.

Source units: GU009, GU012, GU015, GU069, GU139, GU159.

### CD24 — Durable financial and safety side effects

**ADOPT**. Adopt a transactional outbox for selected required state-transition effects with idempotent delivery, retry, observable failure, tenant scoping and retention. Not every debug audit entry needs identical durability; distinguish business records from telemetry.

Evidence: L02, L03. Next gate: Write crash-between-commit-and-send, duplicate-send, retry and suppression tests before provider integration.

Source units: GU040, GU055, GU099, GU142.

### CD25 — Exact-money contract throughout

**REVISE**. Keep NUMERIC(12,2), BigDecimal and decimal strings at API boundaries. Reject excess precision unless an explicit rounding policy exists. HALF_UP is not universal. A serializer does not force OpenAPI string types; generated clients and UI arithmetic require explicit schema and contract tests.

Evidence: L02, L03. Next gate: Test precision/scale bounds, negative adjustments, schema generation and TypeScript decimal handling.

Source units: GU075, GU090, GU106.

### CD26 — Restartable monthly billing

**REVISE**. Adopt tenant-local first-of-month scheduling, eligibility snapshots, billing-period keys and duplicate prevention. A unique constraint alone is not full job idempotency: partial failures, concurrency, missed runs, backdated enrollment, proration and outbox retries need contracts. 00:05 is an operational choice.

Evidence: L06. Next gate: Prove crash/restart, two workers and per-tenant failure isolation with explicit billing-account ownership.

Source units: GU026, GU061, GU091, GU142.

### CD27 — Payment integration and reconciliation

**REVISE**. Use direct-to-RA merchant settlement as pilot scope, pending actual merchant eligibility and quote. Payment intents, authenticated webhooks, independent confirmation/reconciliation, duplicate/out-of-order events, timeout recovery and correct bill allocation precede PAID. No redirect or static QR screenshot is proof of settlement.

Evidence: P08, L06. Next gate: Choose one provider and verify the exact FPX/QR product and callback contract in sandbox.

Source units: GU004, GU026, GU061, GU092, GU110, GU111, GU142, GU150.

### CD28 — Distinct financial corrections

**REVISE**. Do not subtract every CREDIT_NOTE, REVERSAL and REFUND from payments. A credit note reduces receivable principal, a payment reversal invalidates a receipt and a refund is cash outflow; model their links, remaining limits and allocations separately to avoid double subtraction. A credit note may exist without an original payment.

Evidence: L03, L06. Next gate: Approve worked examples and concurrency invariants before adjustment DDL or bill-state code.

Source units: GU056, GU093, GU094, GU104, GU142.

### CD29 — Accountable fund balances

**REVISE**. Define opening balance with an as-of date, funds/accounts, receivable allocation, settled inflow, recorded cash outflow, transfers and reconciliation. Approved expense is not necessarily paid. No bank integration exists, so label ledger balance and reconciliation freshness rather than claim real-time bank balance.

Evidence: L03, L06. Next gate: Test fund allocation sums, transfer neutrality, refunds, unpaid invoices, approved-unpaid expense and reconciled dates.

Source units: GU004, GU028, GU062, GU095, GU104, GU106, GU142.

### CD30 — Privacy-aware transparency

**REVISE**. Adopt aggregate finance views and reviewed/redacted evidence, scoped authorization and freshness indicators. Two-AJK approval is a possible control, not universally feasible or legally prescribed. Counts and percentages may identify households in small groups; access rules must cover documents, exports and object URLs.

Evidence: L06, P07. Next gate: Set approval policy and public/resident/committee projections; test authorization and redaction outside the UI too.

Source units: GU028, GU062, GU095, GU096, GU151.

### CD31 — Current authorization and revocation

**REVISE**. Live account, tenant, grant and residency checks are required where appropriate; a cache with a 60-second TTL does not neutralize lag immediately. Define consistency for sensitive actions. Former occupants may still have lawful invoice access; requiring current residency for all financial access is too broad.

Evidence: L03, L06. Next gate: Prove revocation while old JWT/session exists and test an absentee payer without current residency.

Source units: GU024, GU068, GU082, GU086, GU089, GU092, GU140.

### CD32 — Official messaging with recipient control

**ADOPT**. Use the official WhatsApp Business Platform, valid recipient permission, appropriate templates, opt-out and payment/dispute suppression with recheck at send time. No unofficial browser-session automation. Sender ownership, merchant isolation, support workload and contract roles remain decisions. No guaranteed bans without appeal or fixed open-rate claims.

Evidence: P17, L06. Next gate: Start in-app notifications; add one approved sender and measured message cap only after onboarding.

Source units: GU004, GU027, GU063, GU107, GU109, GU142, GU152.

### CD33 — Unsupported WhatsApp price claims

**REJECT**. Do not adopt the claimed October-2026 1000-free-service cap, always-charged in-window utility messages or RM0.0564 as a verified current MYR quote. Official current pricing states service and qualifying user-response utility messages are free. Exact delivered-category/market rates and BSP charges must come from current rate cards.

Evidence: P09. Next gate: Reprice from actual categories, billable delivery volumes and provider invoices before a commercial offer.

Source units: GU027, GU108, GU109, GU133, GU152, GU162.

### CD34 — Gateway cost arithmetic

**REVISE**. Billplz headline pricing supports Basic free annual / RM1.25 B2C FPX and Standard RM999 annual / RM0.75 B2C FPX. Headline break-even is 1998 yearly payments, about 167/month, not 185. Verify taxes, registration/product approval, QR rates and actual eligibility; no guaranteed 1–3 day onboarding.

Evidence: P08. Next gate: Obtain merchant-specific total fees and decide fee payer before checkout design.

Source units: GU037, GU110, GU111, GU134, GU150, GU162.

### CD35 — Payment regulation classification

**REVISE**. BNM distinguishes registered acquirers, appointed payment facilitators and gateway technology. BAiTI cannot be classified solely from a pooled-funds sentence; conversely direct settlement does not settle all regulatory or consumer duties. Keep no custody/escrow in pilot and obtain provider classification of the actual funds flow.

Evidence: P10, P11. Next gate: Document contracts, who onboards merchants, who settles, refunds, disputes and accounting roles.

Source units: GU007, GU037, GU119.

### CD36 — SOS separate operational pilot

**DEFER**. Defer SOS from initial billing launch. Prefer opt-in responders and minimal location over continuous neighbor tracking, but define emergency context, availability, duty, consent, abuse, revocation and incident handling before building. A disclaimer does not remove liability.

Evidence: L06. Next gate: Recruit an accountable operator and validate user journeys and emergency guidance with local context.

Source units: GU006, GU029, GU043, GU063, GU097, GU098, GU143, GU153.

### CD37 — Unjustified SOS numeric gates

**REJECT**. Treat 500 m, 15 responders, 80% house coordinates, 10-minute cooldown, 5-second hold, 10-second delivery and three acknowledgements in 120 seconds as unvalidated proposals. An obligatory call-first interstitial or cooldown can impede repeat emergencies. House distance is not actual responder availability.

Evidence: L06. Next gate: Derive accessibility, responder capacity and delivery targets from drills; do not encode these defaults as acceptance truth.

Source units: GU006, GU029, GU098, GU099, GU153.

### CD38 — Automatic offline dialer guarantee

**REJECT**. Do not claim an offline service worker can automatically dial or send native SMS. Browser activation, device capabilities and user action matter. Show unsent/offline state honestly, offer deliberate call/contact actions where supported and never equate an opened dialer with an answered emergency call.

Evidence: P12. Next gate: Test real devices, blocked permission, connectivity loss and duplicate incident handling in a safety study.

Source units: GU029, GU099.

### CD39 — Patrol authority and presence evidence

**DEFER**. Correct Rukun Tetangga Act number to 751. Section 18(2) two-member SRS requirement in the ministry text is not a universal rule for informal RA watch. Static QR plus GPS is spoofable and does not prove presence; 50 m/35 m/30 minute thresholds are unvalidated. A1789 appears in secondary indexes; current official amendment effect remains to be verified.

Evidence: P06. Next gate: Confirm SRS status, current amended text, checkpoint permission, shift policy and evidence standard before patrol design.

Source units: GU006, GU030, GU043, GU100, GU116, GU143, GU154, GU161.

### CD40 — Marketplace pickup after core pilot

**DEFER**. Keep tenant-scoped discovery/reservation and real porch/hub pickup as a later slice; direct seller payment and no courier can simplify operations but do not remove refunds, complaints or operator obligations. No guard-post capability without an actual facility and consent.

Evidence: L06, P05. Next gate: Resolve the applicable platform/seller responsibilities and privacy-safe disclosures before publishing listings.

Source units: GU005, GU031, GU101, GU143, GU155.

### CD41 — Food seller workflow

**DEFER**. Research food-handler training, vaccination/medical and local-authority requirements for the actual seller activity. Attestation is not verification; do not hardcode a universal three-year validity, fines or a compliance badge without current authority and an operational check. Minimize sensitive health evidence.

Evidence: L06. Next gate: Use current MOH/local-authority sources and a proportionate seller evidence and expiry policy before food orders.

Source units: GU005, GU032, GU101, GU117, GU143, GU155, GU161.

### CD42 — Vouching and services

**REVISE**. Structured verified-neighbor endorsements are a candidate design, not proof of reputation or fraud prevention. Positive-only feedback can conceal risk. Include reporting, moderation, revocation, conflicts and private dispute channels, with scopes and opt-out for service contacts.

Evidence: L06. Next gate: Test abuse and false endorsement cases; defer implementation until marketplace moderation exists.

Source units: GU005, GU033, GU035, GU102, GU143.

### CD43 — Carpool remains unresolved

**DEFER**. Do not automatically substitute a parent bulletin as zero-child-PII or legally risk-free. School/session/household metadata can infer children and free text can disclose them. Transport licensing/insurance depends on actual arrangements; avoid blanket assertions about every paid lift. Defer both matching and bulletin pending owner scope and specialist applicability review.

Evidence: L06. Next gate: No child data, routing, public school list or parent bulletin is authorized by this consolidation.

Source units: GU007, GU034, GU043, GU102, GU120, GU143, GU156.

### CD44 — Electronic trade obligations

**REVISE**. KPDN 2024 text separates Schedule public seller information from operator records under regulation 8. Public Schedule does not list NRIC; operator records do include identity/passport and other data with a three-year period. National-language requirements and complaint/verification duties need a field/access/retention design. No automatic exemption for classifieds or direct payment.

Evidence: P05. Next gate: Map duties to BAiTI actual role, implement private/public separation and obtain legal applicability confirmation before commerce.

Source units: GU005, GU031, GU033, GU064, GU101, GU118, GU155, GU161.

### CD45 — PDPA evidence and scope

**REVISE**. Assign controller/processor responsibilities by actual processing activity, record security/retention and incident/cross-border duties, and distinguish households from data subjects. DPO circular is 1/2025; 2/2025 concerns breach notification. Cross-border framework is section 129, not section 12; do not present consent as the only condition. Exact current applicability remains a verification task.

Evidence: P07, P18. Next gate: Complete data inventory, notices, contracts, retention and incident plan before collecting pilot data.

Source units: GU003, GU112, GU115, GU161.

### CD46 — Monetization is a hypothesis

**DEFER**. Keep SaaS as a commercial hypothesis. Do not set RM129 or RM99–149, transaction markups, paid pins, 3–5 km ads or revenue/margin promises without willingness-to-pay and actual cost data. Mark ads clearly, separate them from safety and invoices, and assess tax/contract/privacy duties.

Evidence: L06. Next gate: Validate one RA willingness-to-pay and support cost first; postpone ad and marketplace fees.

Source units: GU007, GU036, GU037, GU038, GU039, GU129, GU136, GU157, GU164.

### CD47 — Competitor evidence quality

**REVISE**. Feature overlap defeats a claim of uniqueness. Many exact competitor prices/features came from vendor comparisons and an aggregator, not each provider. Official iNeighbour shows a limited-time offer, not a universal market floor or proof every incumbent requires a guardhouse. Treat other numeric comparisons as unverified leads.

Evidence: P13. Next gate: Build a dated like-for-like quote/feature matrix before positioning or pricing decisions.

Source units: GU076, GU121, GU122, GU123, GU124, GU125, GU126, GU127, GU128, GU162, GU164.

### CD48 — Pilot metrics are experiments

**INSUFFICIENT_EVIDENCE**. Underserved demand, sub-50% collections, 20 percentage-point improvement in 90 days, 60% verification and a five-community native-app gate are hypotheses or proposed targets. Obtain consented baseline, denominators, dates and success/failure criteria; do not state them as market findings.

Evidence: L06. Next gate: Measure admin time, successful payment reconciliation, adoption and support burden before expansion.

Source units: GU076, GU129, GU144, GU164.

### CD49 — Hosting comparison and capacity

**REVISE**. Retire obsolete $5–10 Fly Managed Postgres estimate. Current Fly page lists Managed Postgres from $38 before app and other costs. The cheap self-managed US-region example is not a verified Singapore topology. No universal 1–2 GB JVM minimum or production latency result was measured. R2 allowances, compute, backups, operations and taxes are separate.

Evidence: P14, P15, P16. Next gate: Measure footprint and get a complete dated SG/MY quote with recovery and latency evidence; self-managed and managed PG carry different operational costs.

Source units: GU020, GU040, GU065, GU130, GU131, GU132, GU135, GU136, GU157, GU162.

### CD50 — Budget override and cost/revenue confusion

**REJECT**. User confirmed BAiTI hosting budget has not been decided. Neither a historical RM30 note nor Gemini larger proposed budget is a current approved BAiTI ceiling. Two subscriptions do not make RM107–156 total infra cost less than RM25 each: half is RM53.50–78 before other costs. Revenue is not a reduction in underlying cost.

Evidence: L02, L07, P14. Next gate: Prepare measured options; get a business budget before purchase/deployment.

Source units: GU020, GU065, GU136, GU137, GU157.

### CD51 — Dependency-ordered bounded slices

**REVISE**. Adopt foundation before P05, then full G-RLS and CI, then a small trust/announcements pilot, then separately tested manual finance, billing, gateway, messaging and transparency. Do not bundle all core commerce/safety and deployment into large stage completions or make frontend depend on a gate it is meant to help build.

Evidence: L04, L05, L06. Next gate: Use the first work order in the project plan; every slice needs its own exit evidence.

Source units: GU003, GU138, GU140, GU141, GU142, GU143.

### CD52 — Rollback must preserve security

**REJECT**. Do not disable refresh-token rotation as rollback. Roll back to a previously validated compatible application or disable the affected feature and revoke sessions as needed. Avoid down-migrating applied financial history; restore tested recovery state or forward-fix.

Evidence: L03. Next gate: Write compatibility and recovery instructions with every schema/security release.

Source units: GU140.

### CD53 — Do not execute conceptual V29

**REJECT**. The sample migration combines unrelated security, actor, address, finance and commerce changes; narrative tables are missing, new defaults contradict guardless RA, several new FKs remain cross-tenant unsafe and grants/audit protections are incomplete. Adding a helper does not replace existing policies. New NOT NULL actors need backfill. Split approved repairs from later feature changes.

Evidence: L03, L04. Next gate: Select migration numbers only after target history and design; this report creates no SQL.

Source units: GU103, GU104, GU139.

### CD54 — Transparency API example is illustrative

**REVISE**. Retain decimal-string representation and as-of labels, but the sample response is neither a completed API nor correct proof of fund accounting. It needs a documented balance basis, per-fund allocations, paid-versus-approved expense semantics, authorization and generated-schema evidence.

Evidence: L06. Next gate: Write DTO/schema contracts only after accepted worked accounting examples.

Source units: GU105, GU106.

### CD55 — Separate global security audit scope

**ADOPT**. Tenant activity_logs cannot naturally represent unknown-tenant and platform actions. Design a minimal platform audit stream with narrow write/read privileges, retention and redaction, separate from tenant-visible audit. A new table inheriting broad default grants is not secure by default.

Evidence: L03. Next gate: Prove baiti_app cannot read/write/modify platform events and privileged actions are auditable.

Source units: GU022, GU067, GU104.

### CD56 — BM and English product language

**REVISE**. Plan BM and English for pilot journeys and marketplace legal fields. It is useful at foundation time, but translation, error states, templates and accessibility are real work, not trivial cost. Legal national-language disclosure requirements are broader than merely a title field.

Evidence: P05, L06. Next gate: Define pilot locale and verified wording; test labels, dates, amounts and message templates.

Source units: GU064, GU118.

### CD57 — Business questions retain explicit states

**REVISE**. User confirmed landed RA first, hybrid as RA management plus commerce, and budget undecided. Retain all twelve Gemini questions with these answers applied; exact RA entity/size, sender, proof purge, pricing and approvals remain open. Foundation tests and static fixes can be prepared independently.

Evidence: L06, L07. Next gate: Use the Q01–Q12 register in the plan; ask only questions that block the next domain slice.

Source units: GU003, GU021, GU079, GU145, GU146, GU147, GU148, GU149, GU150, GU151, GU152, GU153, GU154, GU155, GU156, GU157.

### CD58 — Keep pilot scope bounded

**ADOPT**. Defer procurement, policy LLM, reserve modeling, native apps, platform escrow and automated school transport. Existing facilities/visitor/condo modules can remain in source without becoming pilot promises. A count of five communities is not a universal release threshold.

Evidence: L02, L06. Next gate: Bring back a deferred module only with user need, owner, acceptance evidence and budget.

Source units: GU066, GU144.

### CD59 — Scale targets need workloads

**REVISE**. Reconcile 20k versus 100k unit statements, but do not select 50 communities or a 100k partition trigger merely to remove inconsistent text. Define pilot workload and larger planning target separately, then measure queries, pool contention and storage before capacity promises.

Evidence: L02, L03. Next gate: Record benchmark data and operational limits; geography alone does not prove low latency.

Source units: GU065.

### CD60 — Billing liability is an account contract

**REVISE**. Use a tenant-scoped billing account/enrollment term with explicit responsible party, property link and effective dates, not only a resident fee_enrollment_status flag. Multiple verified occupants must not create duplicate debts; an old occupant may need historical statements and a nonresident owner may owe a bill.

Evidence: L06. Next gate: Resolve payer changes, account splits, arrears ownership and historical access in finance examples before monthly billing.

Source units: GU024, GU026, GU041, GU080, GU087, GU089, GU091, GU114, GU149.

## Complete source-unit coverage

| Unit | Source scope | Decision and disposition |
|---|---|---|
| GU001 | This independent review evaluates the BAiTI multi-tenant community management platform (projects/baiti/, revision ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df) against the preliminary Malay-lang… | CD01; ADOPT |
| GU002 | The central strategic decision is to retain and evolve the existing Spring Boot 3.3.5, Java 17, PostgreSQL 16 (Row-Level Security), and React 18 + TypeScript + Vite modular monolith while ad… | CD03, CD04, CD05, CD06; ADOPT, REVISE, INSUFFICIENT_EVIDENCE |
| GU003 | However, accepting the stakeholder draft verbatim without architectural and legal filtering would expose the project, its two part-time collaborators (Faisal Hanafi as backend/architecture l… | CD45, CD51, CD57; REVISE |
| GU004 | For the Core Pilot Release, BAiTI should retain platform administration (ST01) and adapt the property, residency, and role-based access control (RBAC) models to support landed street/lot add… | CD07, CD27, CD29, CD32; ADOPT, REVISE |
| GU005 | For Bounded Community Commerce, BAiTI should implement zero-courier pickup (ST10), home-cooked food pre-order slots (ST11), the local service directory (ST12), and structured positive neighb… | CD40, CD41, CD42, CD44; DEFER, REVISE |
| GU006 | For Experimental and Gated Safety Modules, the SOS Panic Broadcast (ST08) and QR Patrol Checkpoints (ST09) should be deferred out of the initial billing go-live into a dedicated safety pilot… | CD36, CD37, CD39; DEFER, REJECT |
| GU007 | Finally, regarding Restricted and Rejected High-Liability Mechanics, BAiTI must reject commercial or scheduled child-routing in the School Carpool Matchmaker (ST13), restricting it to a pare… | CD35, CD43, CD46; REVISE, DEFER |
| GU008 | This independent review is conducted exclusively through supplied-file inspection of BAITI_CONTEXT_FOR_GEMINI.md and BAITI_SOURCE_APPENDIX.md, supplemented by verifiable external Malaysian s… | CD01; ADOPT |
| GU009 | Observed (Static Source & Build)  /  178 project files inventoried (projects/baiti/); 55 main Java source files across 11 domain packages; 25 @Entity classes; 24 Spring Data JpaRepository inte… | CD02, CD23; REVISE, ADOPT |
| GU010 | Observed (Dirty Working Tree)  /  Pre-existing uncommitted state: deleted .gitmessage; modified CLAUDE.md, V18__complaint_updates.sql, 01_CURRENT_STATUS.md, ENGINEERING_HANDOVER_2026-07-08.md,… | CD01, CD17; ADOPT, REVISE |
| GU011 | Historical (Session Provenance)  /  Project evolved from MyComunity (March–May 2026) to BAiTI (July 2026 blueprint, 9 docs + 19 packets P00–P18). Faisal ratified meeting/05_OUTCOME.md on 2026-… | CD01, CD02; ADOPT, REVISE |
| GU012 | Planned (Unbuilt Architecture)  /  Zero controllers, zero business services, zero DTOs, zero OpenAPI outputs, zero CI workflows (.github/workflows/ absent), zero frontend code (frontend/ absen… | CD02, CD23; REVISE, ADOPT |
| GU013 | Unknown (Runtime & Commercial)  /  Because dockerDesktopLinuxEngine is unavailable on the host machine, no PostgreSQL container has booted, no Flyway migration (V1–V28) has been proven to appl… | CD02, CD15, CD16; REVISE, ADOPT |
| GU014 | Cross-examining the exact source files in BAITI_SOURCE_APPENDIX.md against the summary in BAITI_CONTEXT_FOR_GEMINI.md confirms that the briefing's file counts, commit history, and contradict… | CD02; REVISE |
| GU015 | First, regarding Unauthored Mandatory Deliverables in Packets P03 and P04 (CF-25), while the briefing notes that mvn verify has not run because Docker is down, comparing PACKET_03_database_m… | CD02, CD23; REVISE, ADOPT |
| GU016 | Second, inspecting backend/src/main/java/my/baiti/community/Event.java uncovers a Read-Only JoinColumn Defect on Mandatory Actor Foreign Keys (CF-26, deepening C09). In Event.java, the creat… | CD19; REVISE |
| GU017 | Third, inspecting Role.java against V6__roles_permissions.sql reveals that Unmapped Pivot Columns Guarantee a Runtime NOT NULL Failure (CF-27, deepening C04). PACKET_04 explicitly listed Rol… | CD18; ADOPT |
| GU018 | Fourth, Payment.java and ActivityLog.java Lack @Immutable, Creating a JPA Dirty-Checking Trap (CF-28). V28__enable_rls.sql revokes UPDATE, DELETE privileges on payments and activity_logs fro… | CD21; REVISE |
| GU019 | Fifth, Complaint.java Configures orphanRemoval = true in Conflict with ON DELETE RESTRICT (CF-29). Complaint.java declares @OneToMany(mappedBy = "complaint", cascade = CascadeType.ALL, orpha… | CD22; REVISE |
| GU020 | Sixth, external verification exposes Outdated Infrastructure Pricing in the Blueprint (CF-30, deepening C21). 03_ARCHITECTURE.md §12 and EXECUTION_PLAN_v1.md §14 (ED-20) justify selecting Fl… | CD49, CD50; REVISE, REJECT |
| GU021 | The stakeholder draft proposes 18 functional and commercial bullets across four modules plus an architecture directive (ST01–ST19). The table below classifies each requirement, links it to t… | CD57; REVISE |
| GU022 | ST01  /  Super Admin manages system settings & registered neighborhoods (taman)  /  Retain & Complete (P05d)  /  Platform operator onboards, monitors, and suspends communities safely without cross… | CD14, CD55; REVISE, ADOPT |
| GU023 | ST02  /  RA Admin (AJK) verifies addresses, manages finance, monitors security  /  Adapt  /  Empowers elected volunteer committee (Pengerusi, Bendahari, Setiausaha, AJK Keselamatan) to govern neig… | CD09, CD11; REVISE |
| GU024 | ST03  /  Verified Resident may pay dues, use SOS, and sell in Marketplace  /  Adapt & Add  /  Establishes high-trust neighborhood boundary while separating occupancy verification from voluntary RA… | CD31, CD60; REVISE |
| GU025 | ST04  /  Unverified Resident only views public neighborhood announcements  /  Adapt  /  Lowers onboarding friction: new residents sign up, select their taman, and see general updates while awaitin… | CD10; REVISE |
| GU026 | ST05  /  Auto-invoicing every 1st of month; DuitNow QR & FPX payments  /  Adapt & Add  /  Eliminates manual monthly bill entry and screenshot-based payment reconciliation for volunteer Treasurers.… | CD26, CD27, CD60; REVISE |
| GU027 | ST06  /  Periodic friendly WhatsApp reminders to reduce fee arrears  /  Adapt (Opt-In Cloud API Only)  /  Leverages Malaysia's dominant messaging channel (~96% open rate) to nudge overdue payments… | CD32, CD33; ADOPT, REJECT |
| GU028 | ST07  /  Transparency Ledger: real-time account balance & expense receipts  /  Adapt (Redacted Summary + Expense Ledger)  /  Builds resident trust in the AJK, directly increasing voluntary RA fee … | CD29, CD30; REVISE |
| GU029 | ST08  /  SOS / Neighborhood Panic Button to 10 nearest neighbors & Safety AJK  /  Defer & Re-Architect (Pilot Gate)  /  Provides rapid community awareness during break-ins, fires, or medical emerg… | CD36, CD37, CD38; DEFER, REJECT |
| GU030 | ST09  /  Rukun Tetangga Patrol Reports via QR scan at selected lamp posts  /  Defer & Adapt (Optional Capability)  /  Digitizes volunteer night patrol attendance and incident logging for neighborh… | CD39; DEFER |
| GU031 | ST10  /  Zero-Courier Micro-Marketplace: porch pickup or guard post pickup  /  Adapt (Order Directory, No Escrow)  /  Enables hyper-local buying/selling among verified neighbors without 30% delive… | CD40, CD44; DEFER, REVISE |
| GU032 | ST11  /  Home-Cooked Food Pre-Orders with time slots and stock caps  /  Adapt (Slot Reservation + MOH Attestation)  /  Helps home cooks (peniaga makanan rumah) batch-prepare meals to eliminate foo… | CD41; DEFER |
| GU033 | ST12  /  Local Service Directory (plumbers, lawn care, tuition, babysitters)  /  Add (Classified Directory Only)  /  Connects residents with trusted local tradespeople and tutors recommended withi… | CD42, CD44; REVISE |
| GU034 | ST13  /  School Carpool Matchmaker for parents sending children to same school  /  Reject Commercial/Child-Routing; Adapt as Parent Bulletin  /  Helps parents discover neighbors commuting to the s… | CD43; DEFER |
| GU035 | ST14  /  Vouched by Neighbor: reputation based on neighbor verification, not public ratings  /  Adapt (Structured Positive Endorsements)  /  Replaces toxic 1-to-5 star review wars with constructiv… | CD42; REVISE |
| GU036 | ST15  /  Affordable Monthly SaaS Subscription charged to RA  /  Add (Tiered B2B SaaS Billing)  /  Provides predictable recurring revenue to sustain hosting, maintenance, and customer support.  /  V2… | CD46; DEFER |
| GU037 | ST16  /  Small Gateway / Transaction Fee on dues or marketplace orders  /  Adapt (Direct Gateway Pass-Through; Reject Marketplace Escrow)  /  Covers payment processing costs (FPX RM0.75–RM1.25) wi… | CD34, CD35, CD46; REVISE, DEFER |
| GU038 | ST17  /  Paid Promoted / Pinned Posts for local sellers on noticeboard  /  Adapt (Segregated Sponsored Slot, Never Above Official Comms)  /  Monetizes high-intent local marketplace traffic for act… | CD46; DEFER |
| GU039 | ST18  /  External Business Ads within 3–5 km (workshops, clinics, grocers)  /  Defer (Phase 4 / Post-Scale)  /  Generates high-margin local B2B ad revenue once multiple adjacent taman are onboarde… | CD46; DEFER |
| GU040 | ST19  /  System Architecture: suitable tech stack & 3rd-party integrations (Billplz/FPX, SMS/WhatsApp)  /  Retain Stack; Add Bounded Integrations  /  Preserves 4+ months of architectural blueprint… | CD03, CD06, CD24, CD49; ADOPT, REVISE |
| GU041 | The dispositions in the requirement matrix transform the stakeholder's preliminary concept from a legally vulnerable feature wish-list into an institutional-grade product specification. The … | CD08, CD60; REVISE |
| GU042 | Equally critical is protecting official governance channels from commercial clutter across ST04, ST17, and ST18. The preliminary draft conflates official neighborhood noticeboards (papan ken… | CD10; REVISE |
| GU043 | Finally, the proposed modifications de-risk life-safety (ST08), volunteer patrols (ST09), and child safeguarding (ST13). Broadcasting live smartphone GPS coordinates to 10 random neighbors (… | CD36, CD39, CD43; DEFER |
| GU044 | To establish a verifiable engineering baseline before any new feature work begins, every contradiction in the briefing (C01–C24) and the newly discovered static code defects (CF-25–CF-30) ar… | CD02; REVISE |
| GU045 | C01  /  Doc/State Drift  /  README.md, CLAUDE.md, CURRENT_MODULE_STATE.md, 01_CURRENT_STATUS.md [cite: 1, 2]  /  README.md and CLAUDE.md claim "pre-code, next packet: P02", while 01_CURRENT_STATUS… | CD02; REVISE |
| GU046 | C02  /  Archive Protocol  /  docs/ai-context/README.md §On Session Start step 5  /  Protocol mandates reading 08_DOC_ALIGNMENT/deviation_register.md, which does not exist (docs_vs_code_alignment.m… | CD02; REVISE |
| GU047 | C03  /  Schema Arithmetic  /  00_PROJECT_SOURCE_OF_TRUTH.md, 00_REPOSITORY_INVENTORY.md §3.1, 04_DATABASE_DESIGN.md §2  /  Legacy docs state "22 PDF tables / 23 total", whereas the PDF has 23 boxe… | CD18; ADOPT |
| GU048 | C04 & CF-27  /  JPA / RLS Pivot Failure  /  Role.java lines 38–43; V6__roles_permissions.sql lines 2–11; V28__enable_rls.sql lines 21–26  /  Role.java uses @ManyToMany @JoinTable(name = "roles_per… | CD18; ADOPT |
| GU049 | C05  /  Privileged RLS Deadlock  /  03_ARCHITECTURE.md §6.5; V2__tenants.sql; V3__super_admins.sql; V28__enable_rls.sql lines 177–190  /  V28 runs ALTER TABLE tenants FORCE ROW LEVEL SECURITY (wit… | CD14; REVISE |
| GU050 | C06  /  GUC Reset / Empty String Cast  /  V28__enable_rls.sql (current_setting('app.current_tenant', true)::uuid); 03_ARCHITECTURE.md §6.3  /  In PostgreSQL, set_config('app.current_tenant', '', f… | CD15; REVISE |
| GU051 | C07  /  Cross-Tenant FK Integrity  /  V7–V26 single-column FKs (REFERENCES units(id)); 04_DATABASE_DESIGN.md §7  /  Standard FKs (unit_id REFERENCES units(id)) only check global UUID existence; if… | CD16; ADOPT |
| GU052 | C08  /  Dirty V18 Actor Column  /  V18__complaint_updates.sql line 6; ComplaintUpdate.java line 26; 04_DATABASE_DESIGN.md §4.6  /  Committed V18 had duplicate column updated_by (actor FK + base au… | CD17; REVISE |
| GU053 | C09 & CF-26  /  Event Creator & Empty Auditor  /  Event.java lines 38–40; V23__events.sql line 9; JpaConfig.java lines 15–18  /  V23 has created_by UUID NOT NULL REFERENCES users(id) (no separate … | CD19; REVISE |
| GU054 | C10  /  ActivityLog INET vs String  /  ActivityLog.java line 32; V27__activity_logs.sql line 8  /  V27 defines ip_address INET NULL, while ActivityLog.java maps @Column(name = "ip_address") privat… | CD20; REVISE |
| GU055 | C11  /  Async Audit vs Financial/Safety Durability  /  01_SRS.md FR-AUD-03; 03_ARCHITECTURE.md §10  /  FR-AUD-03 allows async audit/notification failures to be logged and dropped. For gateway webh… | CD24; ADOPT |
| GU056 | C12  /  Positive-Only Payments vs Reversals  /  V15__payments.sql (CHECK (amount_paid > 0)); V28 (REVOKE UPDATE, DELETE); 02_SYSTEM_ANALYSIS.md §4.3  /  Docs state corrections are "compensating en… | CD28; REVISE |
| GU057 | C13  /  Public vs Resident Announcements  /  V22__announcements.sql (CHECK (target_audience IN ('ALL', 'OWNERS', 'TENANTS'))); ST04 [cite: 1, 2]  /  ALL means all verified residents (OWNER + TENAN… | CD10; REVISE |
| GU058 | C14  /  Single-Role & Verification Gap  /  V7__users.sql (role_id); V11__residents.sql (ACTIVE/MOVED_OUT); ST02, ST03 [cite: 1, 2]  /  A resident cannot hold both RESIDENT and RA_ADMIN roles simul… | CD11, CD09; REVISE |
| GU059 | C15  /  Landed RA vs Mandatory Block->Unit  /  V9__blocks.sql, V10__units.sql (block_id NOT NULL); ST01–ST09 [cite: 1, 2]  /  Every unit requires a block_id, and there are no street, postcode, or … | CD12; REVISE |
| GU060 | C16  /  Guardless RA vs Guard Post UI/Pickup  /  FRONTEND_FOUNDATION_v1.md §4.4 (/gate); ST02 (Guardless) vs ST10 (Pos Pengawal)  /  Draft heading says "Guardless Focus" (ST02) while ST10 offers p… | CD13; ADOPT |
| GU061 | C17  /  Manual Finance vs Auto-Billing & Gateway  /  01_SRS.md FR-FIN-01..08 (ASM-4); ST05, ST16 [cite: 1, 2]  /  Baseline defers gateways (FR-FIN-08 = Could) and scheduled jobs (P17 = v1.x), wher… | CD26, CD27; REVISE |
| GU062 | C18  /  Receipts Model vs Real-Time Transparency  /  V14__bills.sql, V15__payments.sql; ST07 [cite: 1, 2]  /  bills and payments only track resident inflows; there is no table for RA bank balances… | CD29, CD30; REVISE |
| GU063 | C19  /  Deferred Notifications vs Early Comms/SOS  /  PACKET_15, PACKET_17; ST04, ST06, ST08 [cite: 1, 2]  /  Baseline puts announcements (P15) and notification channels (P17) in v1.x after go-liv… | CD10, CD32, CD36; REVISE, ADOPT, DEFER |
| GU064 | C20  /  EN-Only & No Commerce vs BM & CPETTR  /  meeting/05_OUTCOME.md (D5 EN-only); ST01–ST18; CPETTR 2024 [cite: 1, 2, 9]  /  Baseline ships English (en.json) only with BM deferred, while the st… | CD56, CD44; REVISE |
| GU065 | C21 & CF-30  /  Scale & Cloud Cost Contradictions  /  01_SRS.md NFR-PERF-01 (20k units) vs 04_DATABASE_DESIGN.md §8 (100k units); 03_ARCHITECTURE.md §12 ($5–$10/mo)  /  Scale targets differ by 5x,… | CD49, CD50, CD59; REVISE, REJECT |
| GU066 | C22  /  Cross-Workspace Scope Creep  /  workspace/reels-improvement-2026-10-19/REELS_IMPROVEMENT_PLAN.md (BT-M01, BT-A1, BT-A2)  /  Cross-workspace notes propose vendor/procurement (BT-M01), local… | CD58; ADOPT |
| GU067 | C23  /  Global Audit vs tenant_id NOT NULL  /  V27__activity_logs.sql (tenant_id UUID NOT NULL); 01_SRS.md FR-AUD-01/02 [cite: 1, 2]  /  activity_logs.tenant_id is NOT NULL and RLS-bound to app.cu… | CD55; ADOPT |
| GU068 | C24  /  15-Minute JWT Claim Lag on Revocation  /  03_ARCHITECTURE.md §7.3; ST03, ST08 [cite: 1, 2]  /  A 15-minute stateless JWT access token lag means a user whose residency verification or accou… | CD31; REVISE |
| GU069 | CF-25  /  Unauthored P03/P04 Test & Config Items  /  application.yml; PACKET_03; PACKET_04 [cite: 2]  /  MigrationIT.java, ArchitectureTest.java, AuditorAwareImpl.java, and 24 *RepositoryIT.java f… | CD23; ADOPT |
| GU070 | CF-28 & CF-29  /  JPA Mutability on Append-Only Tables  /  Payment.java, ActivityLog.java, Complaint.java [cite: 1, 2]  /  Payment and ActivityLog lack @Immutable (risking UPDATE permission crashe… | CD21, CD22; REVISE |
| GU071 | Section 15 item 3 requires a rigorous comparison of three strategic directions: adapting the current platform exclusively for an RA-first pilot, adding explicitly bounded community capabilit… | CD04; REVISE |
| GU072 | Core Thesis  /  Strip or repurpose strata concepts (blocks, facilities, maintenance_requests, visitors) to serve only guardless landed Persatuan Penduduk.  /  Preserve the 26-table core and para… | CD03, CD04; ADOPT, REVISE |
| GU073 | Existing Asset Reuse  /  ~65% (requires destructive renaming or deprecation of V9–V10, V19–V21, V24–V25).  /  ~95% (100% of V1–V28 and all 25 entities are preserved intact; V18 working-tree fix … | CD05; INSUFFICIENT_EVIDENCE |
| GU074 | Multi-Tenant RLS & Security Safety  /  High (retains dual-role PostgreSQL RLS and TenantAwareDataSource design).  /  High (retains 3-layer isolation: JWT claim -> Hibernate @TenantId -> PG FORCE… | CD03, CD15, CD16; ADOPT, REVISE |
| GU075 | Exact-Money Financial Integrity  /  High (Java BigDecimal + NUMERIC(12,2)).  /  High (Java BigDecimal end-to-end + Jackson string serialization D-F2).  /  Medium/Low in Node.js: JavaScript Number … | CD03, CD25; ADOPT, REVISE |
| GU076 | Total Addressable Market (TAM) in Malaysia  /  Narrow: limited to landed RAs (where fee collection is legally voluntary and budgets are small).  /  Broad & Resilient: Can pilot immediately with … | CD04, CD47, CD48; REVISE, INSUFFICIENT_EVIDENCE |
| GU077 | Estimated Engineering Effort to Pilot MVP (at ~12 hrs/wk combined CON-3)  /  ~180–220 hours (~15–18 weeks), plus high technical debt if a strata or guarded community later asks to onboard.  /  ~… | CD05; INSUFFICIENT_EVIDENCE |
| GU078 | Option 2 is superior because the structural difference between a Malaysian landed RA (Persatuan Penduduk) and a stratified condominium (JMB or MC) is not a difference in software architectur… | CD04, CD13; REVISE, ADOPT |
| GU079 | Specific empirical evidence would be required to alter this strategic recommendation. A shift toward Option 1 (RA-Only Simplification) would be justified only if stakeholder interviews confi… | CD04, CD57; REVISE |
| GU080 | A foundational flaw in the preliminary stakeholder draft is collapsing user authentication, physical residency, RA membership, and fee liability into a single four-tier hierarchy (Super Admi… | CD07, CD08, CD60; ADOPT, REVISE |
| GU081 | To model this cleanly without breaking V1–V28, BAiTI must enforce its three-layer tenant isolation perimeter while separating identity and access across five orthogonal domain planes, as det… | CD07, CD15, CD16; ADOPT, REVISE |
| GU082 | Three-Layer Tenant Isolation Perimeter  /  Layer 1: Signed JWT tenantId vs X-Tenant-Slug / subdomain. Layer 2: Hibernate 6 @TenantId on TenantAwareBaseEntity. Layer 3: PostgreSQL FORCE ROW LEV… | CD15, CD16, CD31; REVISE, ADOPT |
| GU083 | Plane 1: Software Tenant & Community Profile  /  tenants (id, slug, community_type: RA_LANDED  /  GUARDED_LANDED  /  STRATA_JMB_MC, has_guardhouse, enabled_modules JSONB, subscription_status).  /  S… | CD04, CD13, CD14; REVISE, ADOPT |
| GU084 | Plane 2: Portal Principal & Multi-Role RBAC  /  users, users_roles (pivot replacing single role_id per ASM-5), roles, permissions, roles_permissions (RolePermission.java).  /  Method-level @PreA… | CD11, CD18; REVISE, ADOPT |
| GU085 | Plane 3: Physical Property Lot / Unit  /  blocks (block_kind: BUILDING_BLOCK  /  STREET_LORONG  /  PHASE_ZONE), units (unit_no, street_address, postcode, latitude, longitude, status).  /  UNIQUE (te… | CD12; REVISE |
| GU086 | Plane 4: Residency & Address Verification  /  residents (resident_type: OWNER  /  TENANT, status: ACTIVE  /  MOVED_OUT, verification_status: UNVERIFIED $\rightarr PENDING_REVIEW $\rightarr VERIFIE… | CD09, CD31; REVISE |
| GU087 | Plane 5: Association Membership & Fee Liability  /  residents.fee_enrollment_status (MANDATORY_STATUTORY for Strata; ACTIVE_MEMBER  /  VOLUNTARY_CONTRIBUTOR  /  OPTED_OUT_NON_MEMBER  /  EXEMPT for L… | CD08, CD60; REVISE |
| GU088 | Separating these five planes resolves every role, property, and verification contradiction in the briefing (C13, C14, C15, and C24). In Plane 1, each registered neighborhood (taman) or condo… | CD07, CD11, CD12; ADOPT, REVISE |
| GU089 | In Plane 4, the residency verification lifecycle (UNVERIFIED → → PENDING_REVIEW → → VERIFIED  /  REJECTED → → REVOKED) governs trust boundaries (ST02, ST03, ST04). While UNVERIFIED and PENDING… | CD09, CD31, CD60; REVISE |
| GU090 | To reconcile manual v1.0 finance (P10) with automated monthly invoicing (ST05), gateway fees (ST16), compensating reversals (C12), and financial transparency (ST07, C18), the financial domai… | CD25; REVISE |
| GU091 | Second, Idempotent Scheduled Invoicing (ST05) is executed by MonthlyBillingJob on the 1st of each month at 00:05 Asia/Kuala_Lumpur (16:05 UTC on the final day of the prior month). Following … | CD26, CD60; REVISE |
| GU092 | Third, Bill State Transitions, Gateway Intents, and Webhook Idempotency (ST05, ST16) extend the baseline UNPAID, OVERDUE, PAID, and CANCELLED lifecycle by adding a DISPUTED state that pauses… | CD27, CD31; REVISE |
| GU093 | Fourth, to support Compensating Adjustments and Reversals (C12) under V15__payments.sql (CHECK (amount_paid > 0)) and V28__enable_rls.sql (REVOKE UPDATE, DELETE ON payments FROM baiti_app), … | CD28; REVISE |
| GU094 | If a recorded reversal causes Net Paid < bill.amount Net Paid<bill.amount, the service atomically transitions bills.status from PAID back to UNPAID or OVERDUE within the same transaction. … | CD28; REVISE |
| GU095 | Fifth, the Redacted Transparency Ledger (ST07, C18) provides real-time financial visibility without violating the PDPA or relying on brittle bank screen-scraping. Forward migration V29 intro… | CD29, CD30; REVISE |
| GU096 | Verified Residents view aggregate monthly collection progress (for example, 142 of 180 enrolled households paid for October 2026, or 78.89%), expense breakdowns by category, and dual-approve… | CD30; REVISE |
| GU097 | A neighborhood panic button carries critical life-safety expectations: if a resident experiencing a break-in or medical emergency triggers SOS and the alert fails silently, both the committe… | CD36; DEFER |
| GU098 | BAiTI resolves this tension through six operational boundaries. First, Proximity Selection Uses Static Lot Coordinates and Opt-In Responders: proximity is calculated using the triggering res… | CD36, CD37; DEFER, REJECT |
| GU099 | Third, an Acknowledgement and Escalation State Machine tracks each alert in sos_incidents (ACTIVE → → ACKNOWLEDGED → → RESOLVED  /  FALSE_ALARM) and dispatches notifications via transactional_… | CD24, CD37, CD38; ADOPT, REJECT |
| GU100 | Each of the remaining community and commercial modules is bounded to deliver immediate pilot utility without incurring statutory or operational liabilities. For QR Patrol Checkpoints (ST09),… | CD39; DEFER |
| GU101 | For Zero-Courier Pickup and Home-Cooked Food Pre-Orders (ST10, ST11), marketplace listings are strictly isolated to tenant_id. Sellers publishing in the FOOD category must input their Minist… | CD40, CD41, CD44; DEFER, REVISE |
| GU102 | For Neighbor Vouching (ST14) and the Local Service Directory (ST12), open-text 1-to-5 star public reviews between next-door neighbors are rejected because they catalyze neighborhood feuds, c… | CD42, CD43; REVISE, DEFER |
| GU103 | To preserve applied Flyway history (CON-5, RR-10), V1–V28 (including the working-tree fix to V18__complaint_updates.sql) are never destructively altered. All bug fixes (C04–C14, C23) and new… | CD17, CD53; REVISE, REJECT |
| GU104 | -- Conceptual Forward Migration V29: Reconcile RLS/Schema Defects & Add Dual-Profile RA Capabilities -- 1. Fix C05: Allow owner (baiti_migrator) on privileged admin datasource to manage glob… | CD14, CD15, CD16, CD19, CD28, CD29, CD53, CD55; REVISE, ADOPT, REJECT |
| GU105 | The following JSON payload illustrates the GET /api/finance/transparency-summary response returned to a Verified Resident (ST07), demonstrating exact-money string serialization (D-F2), aggre… | CD54; REVISE |
| GU106 | { "communityName": "Persatuan Penduduk Taman Melawati Fasa 3", "asOfTimestamp": "2026-10-22T08:30:00Z", "currency": "MYR", "funds": [ { "fundId": "7f9c2a10-4b22-41e8-9a11-0242ac120002", "nam… | CD25, CD29, CD54; REVISE |
| GU107 | The stakeholder draft proposes periodic friendly WhatsApp reminders (ST06) to reduce fee arrears. In Malaysia, software teams frequently attempt to avoid per-message fees by using unofficial… | CD32; ADOPT |
| GU108 | Third, the official Meta WhatsApp Business Platform (Cloud API) is highly affordable when architected around Utility templates without a Business Solution Provider (BSP) middleman subscripti… | CD33; REJECT |
| GU109 | Consequently, BAiTI must enforce strict template hygiene: monthly invoice notifications and arrears reminders must be registered solely as Utility templates containing unit, invoice, amount,… | CD32, CD33; ADOPT, REJECT |
| GU110 | To support automated invoicing (ST05) and transaction fee pass-through (ST16), BAiTI requires a Malaysian payment gateway that supports FPX (Online Banking) and DuitNow QR and permits onboar… | CD27, CD34; REVISE |
| GU111 | As the unit-economics comparison demonstrates, Billplz (primary recommendation) and toyyibPay (secondary alternative) are structurally superior for Malaysian associations. Billplz explicitly… | CD27, CD34; REVISE |
| GU112 | To satisfy Section 15 item 9, the table below synthesizes the verified Malaysian statutory framework governing BAiTI's features, strictly distinguishing primary legislation and appellate cou… | CD45; REVISE |
| GU113 | Landed RAs & Guarded Schemes Societies Act 1966 (Act 335); Street, Drainage and Building Act 1974 (Act 133) s.46(1)(a)  /  1. Any association of ≥ 7 ≥7 persons must register with ROS (s.2); op… | CD08; REVISE |
| GU114 | Strata Properties (JMB / MC) Strata Management Act 2013 (Act 757) & 2015 Regulations (P.U.(A) 107/2015)  /  1. Parcel owners must pay Charges and Sinking Fund (s.25(1), s.52, s.59) in proporti… | CD08, CD60; REVISE |
| GU115 | Data Privacy & Processor Liability Personal Data Protection Act 2010 (Act 709) & Personal Data Protection (Amendment) Act 2024  /  Phased into force on 1 Jan 2025, 1 Apr 2025, and 1 Jun 2025: … | CD45; REVISE |
| GU116 | Neighborhood Patrols Rukun Tetangga Act 2012 (Act 741) & Rukun Tetangga (Amendment) Act 2026 (Act A1789)  /  1. Part III (s.15–s.21) governs the Skim Rondaan Sukarela (SRS): requires applicati… | CD39; DEFER |
| GU117 | Home-Cooked Food Pre-Orders Food Act 1983 (Act 281) & Food Hygiene Regulations 2009 (P.U.(A) 95/2009)  /  1. Regulation 30: Every food handler must attend a Food Handler Training Course (Kursu… | CD41; DEFER |
| GU118 | E-Commerce Marketplace Disclosures Consumer Protection Act 1999 (Act 599) & Consumer Protection (Electronic Trade Transactions) Regulations 2024 (CPETTR 2024)  /  Enforced by KPDN (commenced 2… | CD44, CD56; REVISE |
| GU119 | Payment Aggregation & Float Financial Services Act 2013 (Act 758) & BNM Merchant Acquiring Services Policy Document  /  Entities that onboard merchants, process payment instruments, and handle… | CD35; REVISE |
| GU120 | School Carpool Transport Land Public Transport Act 2010 (Act 715)  /  Operating or arranging a public service vehicle or school van/bus for hire or reward without an operator's license issued … | CD43; DEFER |
| GU121 | To evaluate BAiTI's commercial positioning (ST15–ST18) and test whether the stakeholder's proposed combination is differentiated, the chart and table below compare BAiTI against eight verifi… | CD47; REVISE |
| GU122 | Teras (Teras AKAR 1.0) Cotaq Sdn Bhd [cite: 20, 25]  /  Flat per-community rate (unpublished quote); independent of gate count.  /  WhatsApp + Web Browser (zero resident app install); PWA guard … | CD47; REVISE |
| GU123 | JaGaApp 2.0 (JaGaSolution) Red Ideas Sdn Bhd [cite: 25, 31, 66]  /  Publicly reported at RM600/mo per entry control point (2 gates = RM1,200/mo).  /  Dedicated iOS/Android mobile app (3.8 App St… | CD47; REVISE |
| GU124 | i-Neighbour / iNeighbour 2.0 TimeTec Cloud Sdn Bhd [cite: 31, 58, 69]  /  RM500/mo (Basic), RM650/mo (Advanced w/ accounting), RM800/mo (Premium w/ maintenance/analytics) for ≤ 800 ≤800 units … | CD47; REVISE |
| GU125 | Condo Master + Veemios Comet Catcher Sdn Bhd [cite: 31]  /  Condo Master: RM500/mo ( ≤ 300 ≤300 units) up to RM1,200/mo (1,000–1,199 units) + RM300 setup + 8% SST. Veemios: RM0.75/unit/mo (min… | CD47; REVISE |
| GU126 | CondoOS Teh C Labs [cite: 31]  /  RM2, RM4, or RM7 per unit/mo with a RM500/building minimum.  /  Modern web/mobile interface (v0.1 early stage).  /  Double-entry ledger + billing in RM4 Operation… | CD47; REVISE |
| GU127 | Laksana.ai & Rumika [cite: 31]  /  Laksana.ai: RM89 / RM149 / RM299 per mo (no guardhouse). Rumika: RM0 / RM29 / RM79 / RM149 per mo (launching 2027).  /  Web / WhatsApp-first lightweight workfl… | CD47; REVISE |
| GU128 | Existing market evidence refutes any naive claim that combining billing, WhatsApp notifications, and a marketplace is globally unique: JaGaApp already offers an in-app marketplace, panic but… | CD47; REVISE |
| GU129 | However, synthesizing the competitor gap analysis yields a sharp, Testable Differentiation Hypothesis for BAiTI: guardless and semi-guarded Malaysian landed Residents' Associations (100–400 … | CD46, CD48; DEFER, INSUFFICIENT_EVIDENCE |
| GU130 | As identified in CF-30 (C21), the blueprint's assumption in 03_ARCHITECTURE.md §12 that Fly.io Singapore with Managed Postgres costs US$5–$10/month is invalidated by October 2026 pricing. Be… | CD49; REVISE |
| GU131 | Compute + PostgreSQL Hosting (Singapore)  /  US$16.39/mo (~RM72) on Fly.io SG (2GB App Machine $12.70 + 256MB PG Machine $2.19 + 10GB Volume $1.50) OR US$27.00/mo (~RM119) on AWS Lightsail / D… | CD49; REVISE |
| GU132 | Object Storage (StorageService for Receipts/Proofs & pg_dump)  /  US$0.00/mo (within Cloudflare R2 Free Tier: 10 GB-month storage, 1M Class A writes, 10M Class B reads, free egress)  /  US 0.15 … | CD49; REVISE |
| GU133 | Meta WhatsApp Cloud API (Utility Templates Only)  /  ~RM24.70/mo (~438 Utility messages @ RM0.0564 / US$0.0140 per delivered message; 0 BSP fee)  /  ~RM247.00/mo (~4,380 Utility messages across … | CD33; REJECT |
| GU134 | Payment Gateway (Billplz Basic Plan)  /  RM0/mo fixed; RM1.25 + 8% SST (RM1.35) per FPX B2C payment (absorbed by RA or passed to payer)  /  RM0/mo fixed (or RM999/yr per high-volume RA for RM0.7… | CD34; REVISE |
| GU135 | Domain & Wildcard TLS (*.baiti.my or *.baiti.app)  /  ~US 2.00 – 𝑈 𝑆 2.00–US3.00/mo (~RM10–RM13) (annual domain registration amortized + Let's Encrypt / Cloudflare DNS)  /  ~US 2.00 – 𝑈 𝑆 2.… | CD49; REVISE |
| GU136 | Total Monthly Platform Operating Cost  /  ~RM107 to RM156 / month  /  ~RM445 to RM493 / month (generating RM1,290–RM2,490/mo revenue at RM129–RM249/community = 62%–80% gross margin)  /  Synthesize… | CD46, CD49, CD50; DEFER, REVISE, REJECT |
| GU137 | An earlier cross-workspace research note suggested an RM30/month (~US$6.80) hosting ceiling. As the verified vendor rate cards demonstrate, RM30/month cannot cover a 24/7 2GB JVM application… | CD50; REJECT |
| GU138 | To respect the two-person part-time capacity constraint (CON-3: ~12 hours/week combined between Faisal and Anep) and enforce the non-negotiable G-RLS isolation gate, the implementation roadm… | CD51; REVISE |
| GU139 | Stage 0: Baseline Reconciliation & Runtime Proof (Fixes C01–C10, CF-25–CF-29; closes P02–P04 DoD)  /  1. Fix local Docker Desktop daemon (WSL2 / engine pipe). 2. Preserve local working-tree fi… | CD02, CD17, CD23, CD53; REVISE, ADOPT, REJECT |
| GU140 | Stage 1: Security, Tenancy Core & CI/FE Rails (P05 slices 5a–5e, P06, P07 with Bilingual ms+en)  /  1. Implement TenantContext, TenantAwareDataSource (with connection eviction on RESET failure… | CD15, CD31, CD51, CD52; REVISE, REJECT |
| GU141 | Stage 2: Dual-Profile Property, Address Verification & Public Comms (Adapted P08, P09, P15 for ST02, ST03, ST04)  /  1. Property CRUD (P08) supporting STREET_LORONG (Jalan/Fasa) + unit coordin… | CD04, CD09, CD12, CD51; REVISE |
| GU142 | Stage 3: Automated Billing, Direct Gateway, WhatsApp & Transparency (Adapted P10, P17, P11/P12, P18 for ST05, ST06, ST07, ST15, ST16)  /  1. Manual Finance (P10) + payment_adjustments (C12) + … | CD24, CD26, CD27, CD28, CD29, CD32, CD51; ADOPT, REVISE |
| GU143 | Stage 4: Guardless Marketplace, Vouching & Gated Safety Pilot (ST08–ST14, ST17)  /  1. Micro-Marketplace (ST10, ST11) with CPETTR 2024 seller disclosures, BM descriptions, MOH Reg. 30/31 food-… | CD36, CD39, CD40, CD41, CD42, CD43, CD51; DEFER, REVISE |
| GU144 | To prevent the two-developer team from stalling before the first pilot launch, four major boundaries are explicitly excluded from Stages 0 through 4. First, BAiTI will not perform platform e… | CD48, CD58; INSUFFICIENT_EVIDENCE, ADOPT |
| GU145 | While this report provides safe, reversible engineering defaults for every gap, the following 12 concrete business and legal questions must be answered by the stakeholder and collaborators (… | CD57; REVISE |
| GU146 | Q1  /  Pilot Customer Identity & Legal Form  /  Is the first pilot community a landed Residents' Association (RA) registered under ROS (Societies Act 1966), a gazetted KRT/SRS under JPNIN (Rukun… | CD04, CD08, CD57; REVISE |
| GU147 | Q2  /  Definition of "Hybrid"  /  Does "Hybrid Neighborhood App" mean (a) serving both landed RAs and strata condos, (b) combining RA governance/security with hyper-local commerce, or (c) operat… | CD04, CD57; REVISE |
| GU148 | Q3  /  Address Verification Evidence & SLA (ST02/ST03)  /  What proof of residency will the AJK accept (e.g., utility bill header, tenancy agreement, or existing ROS member roster import), and c… | CD09, CD57; REVISE |
| GU149 | Q4  /  Voluntary Fee Liability & Non-Members (ST05)  /  In the pilot RA, are monthly fees billed only to registered RA members, or to all consenting households in a guarded scheme? How should no… | CD08, CD60, CD57; REVISE |
| GU150 | Q5  /  Gateway Merchant Account & Fee Absorption (ST05/ST16)  /  Does the pilot RA already have an official ROS bank account to register directly with Billplz or toyyibPay, and will the RA absor… | CD27, CD34, CD57; REVISE |
| GU151 | Q6  /  Transparency Redaction Depth (ST07)  /  Do residents expect to see uploaded PDF/image receipts for RA expenses, or only ledger line items? Who on the AJK is responsible for redacting pers… | CD30, CD57; REVISE |
| GU152 | Q7  /  WhatsApp Sender Ownership (ST06)  /  Should arrears reminders come from a single shared BAiTI Official WhatsApp Business Account (WABA) (simplest onboarding; RM0.0564/msg rebilled to RA) … | CD32, CD33, CD57; ADOPT, REJECT, REVISE |
| GU153 | Q8  /  SOS Responder Recruitment & Liability (ST08)  /  Who in the pilot taman will commit to acting as the Safety AJK and initial opted-in responders, and is the committee comfortable launching… | CD36, CD37, CD57; DEFER, REJECT, REVISE |
| GU154 | Q9  /  Patrol Statutory Authority (ST09)  /  Does the pilot neighborhood operate a gazetted JPNIN Skim Rondaan Sukarela (SRS) or an informal RA night watch, and who owns the lamp posts (TNB vs M… | CD39, CD57; DEFER, REVISE |
| GU155 | Q10  /  Marketplace Payment & Food Hygiene Enforcement (ST10/ST11)  /  Are stakeholders aligned that Marketplace orders in v1.0 use direct buyer-to-seller payment (DuitNow QR / cash on pickup) a… | CD40, CD41, CD44, CD57; DEFER, REVISE |
| GU156 | Q11  /  Carpool Scope (ST13)  /  Given APAD (Act 715) and child-safeguarding risks, does the stakeholder accept replacing automated child carpool matching with a non-commercial Parent Commute In… | CD43, CD57; DEFER, REVISE |
| GU157 | Q12  /  SaaS Pricing, Hosting Budget & Anep Alignment (ST15)  /  Does the pilot RA accept a RM99–RM149/month subscription (plus WhatsApp Utility pass-through), does Faisal approve the ~US$16–$27… | CD46, CD49, CD50, CD57; DEFER, REVISE, REJECT |
| GU158 | To ensure complete transparency for the consolidation step, the table below records the exact verification boundaries of this report, distinguishing what was established from primary sources… | CD01; ADOPT |
| GU159 | BAiTI Codebase, Schema & Git State  /  Verified via supplied-file inspection of BAITI_CONTEXT_FOR_GEMINI.md and BAITI_SOURCE_APPENDIX.md (178 files, SHA-256 digests, full SQL V1–V28 text, full… | CD01, CD02, CD23; ADOPT, REVISE |
| GU160 | Applied Flyway History (V18 Dirty State)  /  Verified that committed V18 had duplicate updated_by columns (invalid SQL) and that the working tree renames the actor FK to user_id matching Compl… | CD17; REVISE |
| GU161 | Malaysian Primary Statutes & Case Law  /  Verified statutory provisions and appellate holdings for Societies Act 1966 (s.2, s.14(1), s.41), Au Kean Hoe [2015] 4 MLJ 204 (FC), Lim Keng Jit / Ch… | CD08, CD39, CD41, CD44, CD45; REVISE, DEFER |
| GU162 | Third-Party Vendor & Cloud Pricing (Oct 2026)  /  Verified October 2026 published rate cards for Meta WhatsApp Cloud API (Malaysia Utility RM0.0564 / US$0.0140–$0.0161; Marketing RM0.3467; Oct… | CD33, CD34, CD47, CD49; REJECT, REVISE |
| GU163 | BAiTI possesses a rigorously engineered architectural blueprint and a clean, compile-verified Spring Boot 3.3.5 and PostgreSQL 16 foundation (V1–V28 and 55 Java source files) that already ad… | CD02, CD06, CD15, CD16; REVISE, ADOPT |
| GU164 | The stakeholder's preliminary "Hybrid Neighborhood App" draft (ST01–ST19) identifies a genuine, underserved gap in the Malaysian market: while condominium JMB/MC platforms cluster at RM500 t… | CD04, CD46, CD47, CD48; REVISE, DEFER, INSUFFICIENT_EVIDENCE |

## Requirements

| Requirement | Subject | Gemini unit | Decisions |
|---|---|---|---|
| ST01 | Platform administration | GU022 | CD14, CD55 |
| ST02 | Committee permissions and address approval | GU023 | CD09, CD11 |
| ST03 | Verified-resident access | GU024 | CD31, CD60 |
| ST04 | Unverified announcements | GU025 | CD10 |
| ST05 | Monthly billing and FPX/QR | GU026 | CD26, CD27, CD60 |
| ST06 | WhatsApp reminders | GU027 | CD32, CD33 |
| ST07 | Financial transparency | GU028 | CD29, CD30 |
| ST08 | SOS neighborhood alerts | GU029 | CD36, CD37, CD38 |
| ST09 | Patrol checkpoints | GU030 | CD39 |
| ST10 | Local pickup | GU031 | CD40, CD44 |
| ST11 | Home food preorders | GU032 | CD41 |
| ST12 | Service directory | GU033 | CD42, CD44 |
| ST13 | School carpool | GU034 | CD43 |
| ST14 | Neighbor vouching | GU035 | CD42 |
| ST15 | RA SaaS | GU036 | CD46 |
| ST16 | Transaction fees | GU037 | CD34, CD35, CD46 |
| ST17 | Paid pins | GU038 | CD46 |
| ST18 | Nearby external ads | GU039 | CD46 |
| ST19 | Architecture and integrations | GU040 | CD03, CD06, CD24, CD49 |

## Original findings and Gemini additions

| Finding | Gemini unit | Decisions |
|---|---|---|
| C01 | GU045 | CD02 |
| C02 | GU046 | CD02 |
| C03 | GU047 | CD18 |
| C04 | GU048 | CD18 |
| C05 | GU049 | CD14 |
| C06 | GU050 | CD15 |
| C07 | GU051 | CD16 |
| C08 | GU052 | CD17 |
| C09 | GU053 | CD19 |
| C10 | GU054 | CD20 |
| C11 | GU055 | CD24 |
| C12 | GU056 | CD28 |
| C13 | GU057 | CD10 |
| C14 | GU058 | CD11, CD09 |
| C15 | GU059 | CD12 |
| C16 | GU060 | CD13 |
| C17 | GU061 | CD26, CD27 |
| C18 | GU062 | CD29, CD30 |
| C19 | GU063 | CD10, CD32, CD36 |
| C20 | GU064 | CD56, CD44 |
| C21 | GU065 | CD49, CD50, CD59 |
| C22 | GU066 | CD58 |
| C23 | GU067 | CD55 |
| C24 | GU068 | CD31 |
| CF-25 | GU015 | CD02, CD23 |
| CF-26 | GU016 | CD19 |
| CF-27 | GU017 | CD18 |
| CF-28 | GU018 | CD21 |
| CF-29 | GU019 | CD22 |
| CF-30 | GU020 | CD49, CD50 |

## Questions

| Question | Gemini unit | State | Decisions |
|---|---|---|---|
| Q01 | GU146 | PARTLY ANSWERED: landed RA confirmed; identity/registration/size/rules open | CD04, CD08, CD57 |
| Q02 | GU147 | ANSWERED: RA management plus neighborhood commerce | CD04, CD57 |
| Q03 | GU148 | OPEN; no Gemini default constitutes owner approval | CD09, CD57 |
| Q04 | GU149 | OPEN; no Gemini default constitutes owner approval | CD08, CD60, CD57 |
| Q05 | GU150 | OPEN; no Gemini default constitutes owner approval | CD27, CD34, CD57 |
| Q06 | GU151 | OPEN; no Gemini default constitutes owner approval | CD30, CD57 |
| Q07 | GU152 | OPEN; no Gemini default constitutes owner approval | CD32, CD33, CD57 |
| Q08 | GU153 | OPEN; no Gemini default constitutes owner approval | CD36, CD37, CD57 |
| Q09 | GU154 | OPEN; no Gemini default constitutes owner approval | CD39, CD57 |
| Q10 | GU155 | OPEN; no Gemini default constitutes owner approval | CD40, CD41, CD44, CD57 |
| Q11 | GU156 | OPEN; no Gemini default constitutes owner approval | CD43, CD57 |
| Q12 | GU157 | PARTLY ANSWERED: budget explicitly undecided; subscription price and collaborator alignment open | CD46, CD49, CD50, CD57 |

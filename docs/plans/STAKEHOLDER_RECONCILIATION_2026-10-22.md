# BAiTI — consolidated direction and implementation handoff

Date: **22 October 2026**. Author: Codex as research consolidator.

**Owner revision, 27 October:** native PostgreSQL is the current development
and integration-test path. Docker/Testcontainers, hosting/VPS and deployment
are deferred; the [readiness plan delivery sequence](IMPLEMENTATION_READINESS_2026-10-27.md#delivery-sequence-after-the-owner-revision)
and [testing contract](../blueprint/06_TESTING_STRATEGY.md#36-native-postgresql-execution-contract--accepted-27-october-2026)
define the revised prerequisites. Earlier Docker failure evidence remains dated.

Continuation, 27 October: [actor-driven development readiness](IMPLEMENTATION_READINESS_2026-10-27.md)
adds complete actor/requirement registers and work-package traceability under
the supplied planning mandate. [Consolidated ERDs](../database/consolidated-erd/README.md)
provide the proposed visual model; current blueprint/schema authority is retained.

Follow-up, 26 October: [Anep ERD review and brief consolidated version](ANEP_ERD_CONSOLIDATION_2026-10-26.md)
maps the newly supplied diagrams onto this direction. It proposes extensions;
it does not supersede the normative schema or begin implementation.

**Outcome:** develop an RA-first neighborhood product in the existing modular
monolith, starting with a trustworthy foundation and a small committee/resident
pilot. Neighborhood commerce follows the core RA workflows. SOS, patrol and
carpool each require a separate decision and operational study.

The user confirmed in this session:

1. The first pilot is a **landed residents' association (RA)**.
2. “Hybrid” means **RA management plus neighborhood commerce**.
3. The **BAiTI hosting budget has not been decided**.

Those three answers are owner decisions. The engineering/product choices below
are consolidated recommendations, not an assertion that the stakeholder has
approved every detail. This document creates no application implementation,
migration, merchant account, deployment, paid resource or commit. It does not
silently replace the normative blueprint. Accepted changes must be reflected
in the owning SRS, architecture, database design and packets before the relevant
implementation slice changes their contracts.

## 1. Inputs, preservation and how to use this document

The original inputs are preserved in the
[review pack](../research/stakeholder-review-2026-10-22/README.md): the
stakeholder's Malay draft, neutral project briefing, frozen source appendix and
independent Codex report. The supplied
[Gemini share](https://share.gemini.google/2FSBBRqOkS5W) rendered a report titled
“Independent Architectural, Product, and Regulatory Review of BAiTI.” Its
127,089-character browser text, structure, accessibility snapshot and expanded
citation cards were retained. This is a rendered capture, not a native export
or a claim about Gemini's original authoring bytes.

The [reconciliation ledger](../research/stakeholder-review-2026-10-22/consolidation/RECONCILIATION_LEDGER.md)
contains 60 decisions and maps all **164 source units**, all **ST01–ST19**, all
**C01–C24**, Gemini's **CF-25–CF-30**, and all **12 business questions**. A unit is
a paragraph, code block or non-header table row. Units containing several
claims have several dispositions; coverage does not mean every claim was
accepted. The [machine-readable register](../research/stakeholder-review-2026-10-22/consolidation/DECISION_REGISTER.json)
preserves each unit's full text and rationale.

The [source audit](../research/stakeholder-review-2026-10-22/consolidation/SOURCE_AUDIT.md)
accounts for all 70 citation expansion groups and 44 distinct external URLs,
including sources not independently accessed or relied on. Provider marketing
is primary evidence for the provider's own offer, not for a competitor's price
or a legal conclusion. The independent reports remain unchanged; corrections
belong here and in the ledger.

Use this plan for direction, scope, gates and the next work order. Use the
ledger to trace disagreements and evidence. Use the current-state entry for
what has actually been authored or verified. Codex remains the implementation
consolidator: future Gemini proposals should enter this evidence/decision
process before changing application contracts.

## 2. Actual implementation baseline

Repository: `projects/baiti`, branch `main`, HEAD
`ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df` at intake. Existing local changes,
including the V18 actor-column correction and untracked frontend plan, were
preserved. The repository was already dirty; a final diff must distinguish
this documentation work from that earlier work.

| Area | Observed source | What remains unproved or absent |
|---|---|---|
| Backend | Java 17 / Spring Boot 3.3.5 skeleton; 55 main Java files | Supported-release upgrade, application boot and meaningful business workflows |
| Database | 28 Flyway SQL files, 26 table definitions | Successful fresh migration, target application history, upgrade/recovery and effective permissions |
| Persistence | 25 entities, 24 repositories | Complete mapping correctness, tenant-aware role-permission join, aggregate tests, actor/INET contracts |
| Tests | One HealthIT source with two methods | MigrationIT, per-aggregate repository evidence, ArchUnit and G-RLS I1–I9 |
| Security/tenancy | Dual-role datasource configuration and RLS design | JWT, tenant context/resolver, pool wrapper and runtime isolation proof |
| UI/delivery | Frontend strategy document | React application, product screens and CI workflows |
| Product features | Schema/entity scaffolding for several domains | Working billing, payments, verification, announcements, commerce or safety journeys |

Earlier on 22 October, `mvn -o test-compile` succeeded in 11.813 seconds and
Spotless checked 56 Java sources. **Tests were compiled, not executed.** That
compile was not rerun for this documentation-only reconciliation. A new
read-only Docker check in this task again failed to reach
`dockerDesktopLinuxEngine`; its log is in the consolidation evidence folder.
No application boot, database connection or migration operation was performed.

Gemini correctly tightened a weakness in the earlier Codex wording:
**P03/P04 are partially authored against their own DoD**, as well as unverified
at runtime. Missing tests and `fail-on-missing-locations: false` are work that
has not been authored, not merely completed work waiting for Docker. P04's
auditor stub already exists through JpaConfig; requiring a specific filename
alone is not a functional test. The packet calls for aggregate coverage, not
an arbitrary exactly-24-test-file count.

## 3. Consolidated choices and why

### 3.1 Product direction

The confirmed landed-RA pilot settles the main disagreement. Gemini proposed
building landed and strata profiles together. Codex's earlier RA-first option
preserved existing structures; it did not require deleting condo entities.
Keep existing strata-oriented source and identifiers, adapt only what the
landed pilot needs, and avoid claiming the application is ready for both legal
regimes. A later strata release needs its own statutory billing and acceptance
work. Capability flags are useful for actual optional facilities, but a broad
JSONB product-configuration engine is not an initial deliverable.

The smallest useful pilot is committee administration, verified household
access and announcements, followed by accountable RA finance. This still
honors the user's hybrid product direction: commerce is a planned later
delivery stream, rather than a prerequisite for proving tenant isolation or
collecting the first correct payment.

### 3.2 Stack and architecture

Keep a package-by-feature Spring modular monolith, PostgreSQL and the planned
React/TypeScript client. The stakeholder's Node.js/Python/React examples are
not a mandate to rewrite. Existing code, team familiarity, transaction
boundaries and the blueprint are good reasons to retain the stack. Exact
decimals and PostgreSQL RLS are also available from other languages; they are
not Java-exclusive benefits. Gemini's 95%/65%/0% reuse comparison and
320–400-hour rewrite estimate are unsupported precision and are not used.

Retaining Spring does not mean retaining an unsupported patch line forever.
Spring's own announcement marks 3.3.13 as the end of OSS support for 3.3.
Choose a supported target through a small compatibility and regression slice;
this report does not invent the target version or install an upgrade.
[Spring announcement](https://spring.io/blog/2025/06/19/spring-boot-3-3-13-available-now/).

Preserve the existing architectural contracts unless an approved design
explicitly changes them: `baiti_migrator` versus non-owner, NOBYPASSRLS
`baiti_app`; the tenant GUC `app.current_tenant`; `NUMERIC(12,2)` and
BigDecimal for money; decimal strings at external boundaries. No language
rewrite, microservice split or database replacement is justified by the draft.

### 3.3 Important corrections to Gemini

| Claim/proposal | Consolidated treatment |
|---|---|
| Existing RLS already guarantees no leakage | Designed defense, not executed proof. Add connection and cross-tenant FK tests. |
| Copy one large V29 to fix everything | Reject execution. Split prerequisite repairs from business features after target-history checks. |
| A multi-role pivot is mandatory | Need scoped grants; a composite role is also possible. Choose from the access matrix. |
| Event's read-only creator association is intrinsically broken | The absent actor value is the immediate concern; read-only projection can be valid. |
| `@Immutable` fully protects historical rows | ORM behavior can silently ignore edits; retain DB revokes and restrict delete/mutation APIs. |
| Approved expenses reduce cash balance | Only actual recorded cash outflow should reduce a cash-ledger balance. |
| Credit notes, reversals and refunds can all subtract from paid amount | They affect different accounting facts; separate them and prevent overlap. |
| Parent bulletin is zero-child-PII | School, session, address and free text can reveal children indirectly. Defer it too. |
| Fixed SOS/patrol thresholds are established safety gates | They are unvalidated proposals; derive them through operator decisions and drills. |
| Two RA subscriptions make infrastructure cost below RM25 per RA | Revenue does not reduce cost. RM107–156 divided by two is RM53.50–78. |
| Larger hosting budget is the safe default | User says budget is undecided. Prepare options without assuming a cap or permission to spend. |

## 4. Every stakeholder requirement

The draft remains preliminary. “Core” below describes intended delivery order,
not a claim of current implementation. Verification, billing liability and
payment eligibility must be modeled separately.

| ID | Requirement | Final direction and justification | Gate |
|---|---|---|---|
| ST01 | Super Admin | Core platform provisioning with narrow global privileges and platform audit. Ordinary tenant sessions cannot become platform administrators. | Platform-policy design and positive/negative tests |
| ST02 | RA Admin verifies addresses, finance, safety | Core committee grants, review workflow and role-specific access. Finance and safety privileges need not belong to every AJK. | Actual committee roles, conflicts, terms and evidence policy |
| ST03 | Verified resident pays, uses SOS, sells | Verification unlocks appropriate community features. Billing follows a separate liable account; SOS and selling remain separately gated. | Revocation, own-household scopes and account access tests |
| ST04 | Unverified sees general announcements | Core sanitized audience with explicit approval. Never widen existing ALL silently. Decide whether applicants must authenticate. | Projection, attachment and tenant-isolation tests |
| ST05 | First-of-month invoices; DuitNow QR/FPX | Core finance sequence: correct manual ledger, restartable scheduled billing, then one supported direct-to-RA gateway product. Static QR is not equivalent to confirmed payment. | Enrollment/debtor contract, concurrency and provider reconciliation |
| ST06 | Friendly WhatsApp reminders | Add official opt-in messaging after billing states are reliable; suppress paid/disputed/opted-out messages at dispatch. | Sender ownership, templates, recipient control and current quote |
| ST07 | Transparent funds and receipts | Publish aggregate ledger views with redacted evidence, as-of and reconciliation freshness. No invented live bank balance. | Fund/account model, expense status and privacy review |
| ST08 | SOS to ten nearest and safety AJK | Separate safety pilot. Nearby opted-in households are a possible selection method, not proof of physical availability. | Accountable operator, drills, accessible UX, failure/escalation evidence |
| ST09 | QR patrol lamp posts | Separate patrol study. Establish informal watch versus statutory SRS, property permission and evidence standard. | Current applicable rules and anti-replay/abuse testing |
| ST10 | Porch/guard-post pickup | Later commerce, real permitted pickup points; guardless default offers no fictional guard post. | Seller/operator duties, privacy and pickup responsibility |
| ST11 | Home food preorders and slots | Later commerce with atomic capacity, cancellation/refund rules and proportionate seller compliance workflow. | Current food/local-authority requirements and moderation owner |
| ST12 | Local service directory | Later, consented contacts and locality verification with reporting/moderation. No implied quality certification. | Listing/disclosure and abuse controls |
| ST13 | School carpool matcher | Defer matching and suggested parent bulletin. Clarify purpose, transport arrangements, safeguarding and personal-data exposure first. | Owner scope and specialist applicability review |
| ST14 | Vouched by neighbor | Candidate structured endorsements with conflict/report/removal controls. Positive-only feedback is not automatically safer or truthful. | Verified relationship, privacy and moderation design |
| ST15 | RA SaaS subscription | Retain as a business hypothesis. No approved RM129 or other price. | Pilot willingness-to-pay, support costs and actual operating quote |
| ST16 | Gateway/transaction fee | Separate provider charge, BAiTI markup and tax; disclose the actual payer. Defer commerce fees. | Provider contract, business agreement and accounting treatment |
| ST17 | Paid promoted/pinned posts | Defer. Clearly label ads and keep them out of emergency/invoice messaging. | Commerce moderation, demand and commercial terms |
| ST18 | External ads within 3–5 km | Defer. Radius is a draft targeting idea, not permission for precise resident tracking. | Advertiser vetting, privacy and measurable demand |
| ST19 | Stack and integrations | Retain stack, supported-version review, provider adapters behind proven use cases. Avoid simultaneous payment/SMS/WhatsApp commitments. | Technical contracts and actual vendor onboarding |

## 5. Domain contracts to settle before feature DDL

### 5.1 Identity, residency and permissions

Keep these facts distinct: software tenant, authenticated principal, permission
grant/committee office, physical house or lot, residency interval, verification
decision, RA membership and billing responsibility. A committee treasurer can
also be a resident; an absentee owner can pay; several verified adults can live
at one house; a renter can move out while historical bills remain accessible
to an authorized debtor. None should require a duplicate login or duplicate
invoice by accident.

Define a permission matrix with platform, committee, own-household and
public/applicant scopes. Select a user-role pivot only if actual grant
requirements exceed a single composite-role design. Test that committee powers
do not leak into another tenant, and that changing office or verification
revokes sensitive actions even while an older JWT remains valid.

Proposed verification states are unverified, pending review, verified, rejected
and revoked, alongside a separate occupancy/moved-out state. Define allowed
transitions, reviewer authority/conflicts, reasons, appeals, proof metadata and
deletion behavior. Seven-day proof deletion is not an adopted universal rule.
Deletion must cover object versions, caches and backups according to an
accepted schedule, without deleting records needed for a different lawful
purpose. Do not collect real residency documents during foundation testing.

For sensitive operations, check current account, tenant and relevant grant
state inside the service transaction. A 60-second cache is a bounded stale
window, not immediate revocation. Financial access must also allow legitimate
nonresident/historical payers where the account contract requires it.

### 5.2 Property and billing responsibility

Adapt street/phase and house/lot labels while preserving existing IDs and
relationships where sound. Decide address normalization, uniqueness, optional
postcode and household occupancy before adding columns. A block/street grouping
is a compatibility option, not an assumption that every street is equivalent
to a condo block. Coordinates are not necessary for the initial billing pilot.

Represent billing eligibility through a tenant-scoped billing account or
enrollment term with explicit liable party, property link, legal/contractual
basis, effective dates, status and exemptions. Do not put all liability in
`residents.fee_enrollment_status`: this cannot safely describe multiple
occupants, absentee payers and changing arrears responsibility on its own.

For the RA pilot, obtain its identity, registration, governing rules and actual
membership/charging arrangements. Avoid broad statements that every landed
charge is voluntary in every circumstance, or that all verified residents must
pay. Statutory strata rules must not be copied into an RA profile.

### 5.3 Finance: worked invariants before schema

Keep exact money through storage, Java, API schema, generated TypeScript and
display. Reject excess precision until a specific rounding policy is approved;
HALF_UP is not a universal policy. An API serializer alone does not make an
OpenAPI field a string. Test schema generation and consumer arithmetic too.

Before defining adjustment tables, reconcile these examples:

| Example | Required outcome |
|---|---|
| RM100 invoice, RM20 credit note before payment | Receivable becomes RM80; no imaginary negative receipt is created. |
| RM100 invoice paid, payment later reversed | Receipt validity and bill balance change consistently; reversal links to its source. |
| Valid payment followed by RM30 refund | Record actual cash outflow and allocation; do not subtract it twice through a reversal as well. |
| Two simultaneous payments for one balance | Apply locking/constraints and a defined overpayment policy; no silent lost update. |
| Approved RM200 expense, not paid yet | It is an approved obligation; a cash-ledger balance does not fall until payment is recorded. |
| One collection split across two funds | Allocations sum exactly to the collection; no fund receives the entire amount by default. |
| Transfer RM50 between funds | Individual funds change; total cash remains unchanged. |
| Resident moves out mid-period | Debtor and billing period follow accepted terms; no guessed proration or transferred historical debt. |

Define opening balances with their effective dates, accounts/funds, payment
allocations, receipts, paid expenses, transfers and reconciliation. Preserve
append-only originals with distinct correction records. A credit note need not
refer to an existing payment; a payment reversal and a refund must have
explicit remaining limits and cannot overlap unnoticed. Reopening a bill after
a correction requires an atomic state/balance update based on the accepted
model, not a single universal subtraction formula.

Monthly billing needs tenant-local periods, deterministic eligible account
selection, effective fee rules, a run record and durable per-account progress.
Unique billing keys prevent duplicates but do not alone handle crashes,
concurrent workers, missed months or partially delivered notifications. Each
tenant job must establish and clear its tenant context; one tenant failure
must not expose or stop another without an explicit policy.

Gateway integration follows the same discipline: payment intent, expiry,
amount/currency/merchant match, authenticated webhook, duplicate and out-of-order
handling, independent reconciliation and operator exception queue. A successful
browser redirect is not settlement proof. Payment confirmation, allocation,
bill state and durable notification intent must commit consistently.

Transparency is a projection of defined books, not a substitute for them.
Show balance basis, as-of time and reconciliation date. Use reviewed documents,
redaction and authorization on API, object storage and exports. Two-AJK
approval is a proposed fraud control; decide whether the actual committee can
operate it and what happens when approvers are unavailable or conflicted.

## 6. Engineering defects and migration strategy

The complete C01–C24/CF-25–CF-30 disposition is in the ledger. The priorities
below distinguish observed source concerns from unobserved runtime failures.

| Concern | Required treatment before claiming it fixed |
|---|---|
| Stale state/entry documents and missing archive pointer | Dated current truth and corrected navigation; preserve historical observations as history. |
| Role-permission pivot lacks tenant_id insertion | Failing actual save/flush test, explicit tenant-aware mapping or equivalent proven design, positive and negative tests. |
| Platform tables FORCE RLS block intended owner operations | Approve narrow privileged policies/path; prove ordinary application role cannot use them. |
| Empty or malformed tenant GUC and pool reuse | Test missing/empty/malformed/stale values and every cleanup/failure path. A helper must be invoked by effective policies. |
| Cross-tenant foreign keys | Inventory references, validate existing rows and enforce tenant-qualified relationships where needed. |
| Local V18 differs from HEAD | Preserve local user_id correction, inspect each relevant applied history before choosing migration treatment. |
| Event creator and empty auditor | Establish creator versus audit semantics; test authenticated/system actors before adding a new column. |
| ActivityLog String / INET | Actual Hibernate validation and IPv4/IPv6/null round trips; no claim of an observed error yet. |
| Mutable payment/audit entities | Restricted domain/repository APIs, DB revokes and persistence assertions; annotation alone is insufficient. |
| Complaint orphan/cascade deletion | Preserve required history across collection edits and parent delete paths, with explicit permitted operations. |
| Unknown-tenant/global audit | Separate minimal platform audit privileges and scope; no broad tenant read/write access inherited by default. |

PostgreSQL documents that referential integrity checks bypass row-security
policies. RLS therefore does not prove that a child FK belongs to the same
tenant; service filtering and tenant-qualified constraints address different
failure paths. FORCE also binds an ordinary owner, which matters to the
current platform-admin design.
[PostgreSQL row security](https://www.postgresql.org/docs/16/ddl-rowsecurity.html).

For the pool wrapper, confirm the API on the resolved Hikari version and evict
through a supported datasource mechanism before an unsafe connection can be
reused. Do not copy `hikariProxyConnection.evict()` from the report as if it were
a verified API. Missing/empty handling must not become a privilege bypass, and
a function reading session state must not be declared IMMUTABLE.
[HikariDataSource implementation](https://github.com/brettwooldridge/HikariCP/blob/dev/src/main/java/com/zaxxer/hikari/HikariDataSource.java).

Hibernate's immutable-entity behavior can silently ignore in-memory changes;
the application must not report a correction as saved when nothing persisted.
Delete and direct SQL paths also need separate protection.
[Hibernate immutable mapping](https://docs.jboss.org/hibernate/orm/6.6/javadocs/org/hibernate/annotations/Immutable.html).

### Why the supplied V29 is not an implementation handoff

The SQL block is explicitly conceptual and must stay reference material. It
mixes security-policy changes, actors, property adaptation and multiple new
business domains. It introduces new foreign keys without consistently closing
the same-tenant problem, has incomplete privilege/audit protections and
defaults that conflict with the confirmed landed/guardless pilot. It also does
not create all tables promised by the narrative, such as the user-role pivot,
outbox and payment intents. A new helper does not rewrite existing V28
policies. Adding a required event actor to populated rows needs a backfill
contract. Its financial model does not establish correct fund allocations or
the different effects of credit notes, reversals and refunds.

Before any SQL change, establish target identity, ownership, PostgreSQL/Flyway
versions, checksums/history and recovery evidence. The invalid committed V18
does not prove that nobody applied a different copy elsewhere. An unapplied
development-history correction and a forward migration for an existing target
are different decisions. Do not run Flyway repair, edit applied migrations,
remove FORCE broadly or assign BYPASSRLS to make tests pass. Choose migration
numbers only when the real history and approved design are known.

## 7. Legal, integration and commercial corrections

These are scoped research findings and unresolved applicability questions.
They do not certify a planned feature as legally compliant.

### 7.1 Marketplace and privacy

The current official KPDN PDF was accessible during consolidation, resolving an
access limitation in the independent Codex report. Its Schedule public seller
information and regulation 8 operator records are different. NRIC is not a
Schedule public field; the internal records rule includes identity/passport
and other information with a three-year period. National-language disclosure,
operator checking and complaint duties need a field/audience/retention design.
Do not publish ID documents or assume direct-payment classifieds are exempt.
[KPDN 2024 regulations](https://repositori.kpdn.gov.my/bitstream/123456789/5299/1/PERATURAN%20URUSNIAGA%20PERDAGANGAN%20DALAM%20ELEKTRONIK%202024.pdf).

Determine the legal trade-address and contact disclosure design before
promising that all seller details remain hidden until pickup. Residency proof
and marketplace operator records serve different purposes; a residency-proof
purge rule cannot automatically delete required seller records. Free text,
images and receipts need moderation/redaction as well as database controls.

For PDPA, identify controller/processor roles by actual activity, data-subject
categories and processing, not by a household count or a generic platform
label. Correct Gemini's DPO/DBN circular mix-up: DPO is 1/2025, while 2/2025
concerns breach notification. Cross-border analysis belongs under section 129,
not “section 12”; consent is not the only possible condition. The official DPO
manual was indexed but its direct URL returned 404, so full current thresholds
and applicability remain a verification task, not a release-ready legal
conclusion.
[JPDP manual reference](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2025/07/Manual_Pengguna_Pendaftaran_DPO_EN.pdf).
The cross-border correction is supported by official indexed guideline
excerpts; its full current text also remains to be obtained.
[JPDP cross-border guideline reference](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2025/08/GP_CBPDT_EN.pdf).

### 7.2 Payments and messaging

Direct-to-RA settlement is a conservative pilot boundary, not a legal
classification. BNM distinguishes merchant acquirers, appointed payment
facilitators and gateway technology. The actual contracts, onboarding and
settlement roles determine the assessment; neither “all pooled funds require
BAiTI acquirer registration” nor “direct payment removes every obligation” is
accepted.
[BNM registration guidance](https://www.bnm.gov.my/application-for-approval-and-registration),
[Merchant Acquiring Services policy](https://www.bnm.gov.my/documents/20124/943361/PD_Merchant_Acquiring_Services.pdf).

Billplz's published headline B2C FPX figures are Basic RM1.25 with free annual
plan fee and Standard RM0.75 with RM999 annual fee. The resulting headline
break-even is 1,998 payments/year, about 167/month; Gemini's 185/month is not
supported by that arithmetic. Confirm actual taxes, merchant eligibility,
rail-specific charges and onboarding terms. No approval within 1–3 days is
promised.
[Billplz pricing](https://main.billplz.com/pricing).

Meta's current official page contradicts the claimed October-2026 cap of
1,000 free service replies and the claim that utility replies inside the
customer window are always charged. Service and qualifying utility replies
are free under the stated conditions. Exact current Malaysia MYR rate-card
figures were not independently confirmed. Do not bake RM0.0564 or the derived
monthly totals into a business offer.
[WhatsApp Platform pricing](https://whatsappbusiness.com/products/platform-pricing/).

Use the official API, recipient permission, opt-out, appropriate templates and
send-time suppression. Shared BAiTI sender versus RA-owned sender remains
open; branding, consent, administration, tenant separation, support and
contract roles all matter. A “utility” label in application code does not
guarantee provider classification or delivery.
[WhatsApp policy](https://business.whatsapp.com/policy).

### 7.3 Safety, patrol, food and carpool

Correct the Act number to **Rukun Tetangga Act 751**. The ministry text's
section 18(2) concerns two-member SRS patrols, not every informal RA watch.
The linked text is not a current consolidated amendment edition. A1789 appears
in secondary indexes; obtain the official amendment and commencement before
encoding current applicant/tenure/eligibility rules. Do not call the amendment
nonexistent just because direct official retrieval was incomplete.
[Ministry Act text](https://www.perpaduan.gov.my/images/document/dasar-perpaduan/Akta_751_AKTA_RUKUN_TETANGGA.pdf).

SOS needs an accountable operator, responder recruitment, emergency guidance,
consent, accessibility, incident lifecycle and realistic delivery/failure
signals. A five-second hold or forced call-first step may impede an emergency;
a cooldown may block a legitimate second incident. Treat all proposed radii,
timers and enrollment percentages as study inputs, not universal safety facts.
Static QR plus GPS can be replayed or spoofed. Offline events must never appear
as live patrol presence or successfully delivered SOS alerts.

A browser service worker cannot be promised to dial or send SMS automatically
when offline; activation and device restrictions apply. Offer deliberate
supported contact actions and truthful offline status, and test real devices.
An opened dialer is not an answered emergency call.
[W3C Service Workers](https://www.w3.org/TR/service-workers/).

For food sellers, verify current MOH and local-authority requirements for the
actual activity. A checkbox is an attestation, not inspection or certification.
Do not encode a universal vaccination certificate expiry or collect medical
documents without a justified process.

Carpool licensing, insurance and safeguarding depend on the actual service,
payment and transport arrangement. Neither automated matching nor the proposed
parent bulletin is accepted now. School/session/location metadata can reveal
children even without a child-name field. No implementation involving child
data or a public school directory is part of this handoff.

### 7.4 Competition, pricing and hosting

Billing, messaging, resident commerce and panic features are not established
as unique. Most exact competitor comparisons in Gemini came from comparison
pages, including vendor-authored comparisons. Official iNeighbour prices are
a limited-time offer, not a universal Malaysian market floor. Existing products
may serve streets as well as blocks; do not claim all incumbents require
guardhouse hardware.
[iNeighbour pricing](https://www.i-neighbour.com/pricing).

Validate one RA's problem and willingness-to-pay before choosing a subscription
price. Proposed collection improvements, 90-day targets, 60% verification and
five-community expansion thresholds require baselines and agreed success
criteria. They are not observed results or legal thresholds.

The user's budget is **undecided**. Retire the old $5–10 managed-hosting
assumption: Fly's current Managed Postgres base starts at $38 before the app
and other resources. The cheaper self-managed example is not a validated
Singapore configuration. No universal 1–2 GB JVM minimum, Malaysian latency or
restore performance was measured.
[Fly pricing](https://docs.fly.io/about/pricing).

| Cost line | Before a deployment decision |
|---|---|
| Compute and database | Exact region, guaranteed resources, process measurements, connections, storage, backup/HA terms and taxes |
| Managed versus self-managed PG | State who patches, monitors, backs up, restores and responds to failure; compare the same reliability target |
| Object storage and backup | Storage and operation charges, retention, encryption, separate-copy recovery and tested restore |
| WhatsApp/SMS | Actual billable delivered categories, sender/BSP costs, retry/cap behavior and invoices |
| Gateway | Merchant-specific fees, taxes, refunds, settlement and payer agreement |
| Domain/TLS/monitoring | Actual renewal and provider charges; no assumed free wildcard certificate on every platform |
| Support and administration | Onboarding, moderation, disputes and operator time; revenue alone does not establish gross margin |

AWS and R2 publish distinct resource/usage terms; their headline plans do not
prove the quoted BAiTI total. Prepare a dated option comparison after measuring
the application. No paid account or vendor purchase is authorized here.
[AWS Lightsail](https://aws.amazon.com/lightsail/pricing/),
[Cloudflare R2](https://developers.cloudflare.com/r2/pricing/).

Use separate formulas: operating cost is fixed resources plus usage, gateway
charges borne by the business, taxes and support; revenue is subscriptions and
agreed fees; contribution is revenue less the relevant costs. Dividing total
infrastructure cost by customer count does not subtract subscription revenue
from the cost itself. Break-even is a scenario to validate, not a guarantee.

## 8. Delivery sequence with independent exit gates

These are slices, not fixed-date promises. Capacity and estimates should be
updated after actual tests and design, rather than accepting unsupported hour
totals. Each slice updates current state, evidence and the owning blueprint
sections; none advances by file count alone.

| Slice | Deliverable | Exit evidence | Dependencies |
|---|---|---|---|
| F0 | Preserve baseline, complete runtime characterization and missing P03/P04 evidence | Actual migration/mapping/test output with failures classified, target history and role identity | Disposable owned PG16 test environment; no business decisions needed |
| F1 | Bounded foundation repairs and supported-version review | Red-to-green defect tests, fresh/upgrade/recovery evidence where relevant, configuration and mapping checks | F0; approved narrow migration design |
| S1 | P05 tenancy/security in small increments | Pool/GUC and JWT/grant tests; G-RLS I1–I9 positive/negative canaries with actual DB roles | F1; explicit privileged-access design |
| S2 | GitHub checks and client foundation | Build checks early, full backend/security tests on native PG16 as authored; typed API contract, BM/EN shell and honest auth/error states | Local G-RLS before features; activated CI before merge. No container/hosting prerequisite; browser work cannot prove DB isolation |
| R1 | Landed property, identity review and announcements | End-to-end scoped reviewer/resident/applicant journeys, revocation and safe projection evidence | Actual RA identity/rules and evidence policy; S1 |
| R2 | Manual finance and correction model | Worked examples, exact-money contracts, concurrency, audit and historical access tests | Billing-account liability decisions; S1/R1 where needed |
| R3 | Monthly invoice job | Restart/concurrent-worker/duplicate/missed-run and per-tenant isolation tests | R2 and effective fee/enrollment rules |
| R4 | One direct-to-RA gateway rail | Sandbox merchant contract, webhook authentication, duplicate/out-of-order and reconciliation tests | Provider eligibility and fee-payer choice; R2 |
| R5 | Official reminders | Outbox, opt-out, send-time paid/dispute suppression, delivery/cost monitoring | Reliable R3/R4 states and sender decision |
| R6 | Fund expenses and transparency | Opening balance/allocation/paid-expense examples, redaction and reconciled freshness | Accepted fund/account/approval policy; R2 |
| P1 | Later DevOps and controlled RA pilot release | Docker/packaging/parity review, hosting/VPS selection, hosted UAT, target canaries, restore, support and approved deployment budget | After agreed local RA acceptance; no unresolved blocking privacy/financial issues. No hosting research or workstation Docker repair required now |
| C1+ | Directory, pickup, preorder and vouching as separate later slices | Applicable disclosures/records, moderation, seller onboarding, reservation/refund tests | Core pilot evidence and explicit commerce operating scope |
| X1+ | SOS or patrol study/prototype | Operator decisions, drills, accessibility and failure evidence; no automatic go-live | Separate acceptance and operational ownership |

Carpool, external ads, paid pins, platform escrow, policy LLM, procurement,
reserve planning and native apps stay outside the initial RA release. Existing
facilities/visitor/strata source can remain without becoming release promises.
Reintroduce a deferred item only with a user need, owner, budget and evidence
gate. A five-community count does not itself justify a native application.

Security rollback must retain security properties. Do not disable refresh-token
rotation as a recovery step. Use a previously validated compatible application,
disable an affected feature or revoke sessions as appropriate. Financial/schema
recovery requires tested compatibility, restore or forward-fix procedures, not
casual down-migrations or edits to applied SQL history.

## 9. First bounded implementation work order — F0

**Title:** establish the actual P02–P04 runtime baseline and complete missing
foundation characterization.

**Purpose:** find the first reproducible failures and provide the evidence
needed for narrow repairs before implementing P05 or RA features. A successful
compile is already known; repeating it alone does not close this work order.

### Entry and preservation

1. Read current state, P02/P03/P04, architecture tenancy/security sections and
   database design. Capture HEAD, dirty and untracked paths, toolchain and
   existing evidence. Preserve the local V18 edit and all unrelated work.
2. Identify an explicitly disposable, owned PostgreSQL 16 test target. Record
   native server identity/version, dedicated test database, roles and Flyway
   history without exposing credentials. A running local server is not proof
   that its normal development database is disposable.
3. Adapt the test harness for explicit native PG16 execution before running
   integration tests: current HealthIT starts Docker statically. Missing/unsafe
   test settings must fail visibly, without falling back to a normal app DB or
   silently skipping tests. Docker/WSL repair, container runs, hosting/VPS and
   deployment work are deferred. If no safe native target is available, report
   that exact prerequisite and continue independent unit/test authoring.

### Allowed initial files and behavior

The test harness belongs under `backend/src/test/java/my/baiti/`. Start with
`db/MigrationIT.java`, a shared native-target harness and the existing HealthIT
adaptation, `arch/ArchitectureTest.java`, and focused aggregate tests. Test
configuration can change only to establish the documented dual-role test
setup. Use actual PostgreSQL, not H2, for migration, RLS and mapping evidence.
No real household, identity, payment or contact data is needed.

The initial slice does **not** add RA/commerce tables, a V29 feature bundle,
JWT/tenant production wiring, a frontend, providers or production deployment.
Do not rewrite existing application SQL/Java merely to make a failing test
green before recording the failure and its narrow repair design.

### Test cases and expected evidence

| Test group | Required observation |
|---|---|
| P02 runtime | HealthIT executed, application boot/health and actual application principal evidence with no secret logging |
| P03 fresh migration | Flyway applies the checked local migration set to a clean disposable DB as migrator; relation/policy/force/grant assertions as packet requires |
| Platform provisioning | Positive setup path under intended privileges; ordinary app role denied global access; existing conflict is recorded if it prevents fixture seeding |
| RLS smoke | Explicit tenant A/B data, absent/empty context behavior and cross-tenant insert denial; label pre-P05 smoke separately from full G-RLS |
| P04 mapping | Hibernate validate, aggregate round trips, unique/enum/time fields and actor population; focus first on role-permission, Event and INET |
| Historical integrity | Payment/audit mutation behavior and complaint-history deletion risk characterized without altering original records |
| Architecture | All five packet rules armed; explain any empty-package rules that are vacuous before controllers exist |
| Migration history | Known target ledger/checksum evidence, or an explicit statement that only the fresh disposable target was inspected |

Write each behavioral repair test so it fails for the intended defect rather
than because fixtures bypass/violate unrelated RLS. Capture the first error
and SQL state. A fixture using a superuser may be needed to characterize an
existing policy defect, but must not be presented as proof that the intended
migrator/app path succeeds. Design and test the real platform path separately.

Full G-RLS I1–I9 is completed with P05 after its missing wiring exists; F0 does
not depend on a future production tenant resolver in order to begin raw JDBC
tests. Conversely, a passing F0 smoke test does not waive the later canaries.

### Exit and next handoff

Capture exact commands, versions, test counts, failures and log locations in
`docs/audits/`, then update the current-state and session entries. Remove the
missing-locations relaxation through a proven test/config change, rather than
declaring it fixed in prose. Map every P03/P04 DoD item to passing evidence,
missing work or a specific failing defect. F0 may legitimately finish as a
characterization report with red cases; it must not call P03/P04 complete
until their required proofs pass.

The next F1 work order must name the specific failure, selected repair,
affected files, migration-history branch, red/green test and recovery impact.
Possible repairs include the join mapping, actor contract, INET typing and
narrow platform/GUC policies. They are not permission to execute all proposed
changes together. Commits require the project's concrete-message approval;
push/deploy require their separate existing authorization. No such action is
performed by this research handoff.

## 10. Business decision worksheet and remaining unknowns

Do not treat Gemini's “safe defaults” as decisions by the stakeholder. The
following accounts for all twelve questions and incorporates the three direct
answers received during consolidation.

| Gemini question | Current answer/status | Needed before |
|---|---|---|
| Q1 Pilot identity/legal form | **Landed RA confirmed.** Exact organization, registration, size, location and governing rules still needed. | R1/R2 domain rules and merchant onboarding |
| Q2 Meaning of hybrid | **RA management plus neighborhood commerce confirmed.** No simultaneous two-profile product requirement. | Direction settled; refine commerce scope later |
| Q3 Verification evidence/SLA | Open: accepted evidence, roster imports, reviewer conflicts, turnaround, appeal and retention. No seven-day default adopted. | R1 uploads/review |
| Q4 Fee liability/nonmembers | Open: accountable party, membership/contract basis, exemptions, move-outs, disputes and historical access. | R2/R3 |
| Q5 Merchant and fee payer | Open: actual RA bank/provider eligibility, product/rail, settlement/refund terms and who bears each fee. | R4 checkout and commercial terms |
| Q6 Transparency depth | Open: resident audience, raw/redacted receipts, approvers, redactor, expense paid/approved states and small-group privacy. | R6 |
| Q7 WhatsApp sender | Open: shared BAiTI versus RA sender, recipient permission, support, branding and actual price. | R5 |
| Q8 SOS operation | Open: named owner, responder recruitment, accessibility, drills, escalation and hours. Billing-first recommendation retained. | Any SOS implementation/release |
| Q9 Patrol authority | Open: actual SRS/informal status, current applicable rules, shift owner and checkpoint permissions. | Any patrol implementation/release |
| Q10 Commerce/food | Open: reservation versus payment role, seller onboarding, compliance checks, disclosures, refunds and complaint operator. | C1+ |
| Q11 Carpool | Open. Automated matching and proposed bulletin both deferred. No zero-child-data claim accepted. | Any carpool feature |
| Q12 Pricing/budget/team | **Hosting budget undecided.** Subscription price, support allocation and collaborator acceptance remain open. No RM30 or larger budget silently adopted. | Paid resources, commercial offer and P1 deployment |

Foundation characterization can proceed independently of these open business
details. Collect the actual pilot rules before R1/R2; collect sender/provider
answers only when those slices are next. This avoids asking the stakeholder to
approve hypothetical migrations or a large feature bundle.

## 11. Verification and completion boundary

Reconciliation completion means the original inputs are preserved, source
coverage is explicit, disagreements have dispositions and the next work order
is concrete. It does not mean every external legal/commercial question is
resolved or any product workflow now works.

The final consolidation verification artifact checks input hashes, the 164
unit mappings, 19 requirements, 30 findings, 12 questions, citation capture,
document links and application-source preservation against the intake
baseline. It is documentation/evidence verification. Application runtime and
database security remain unproved until the work orders produce actual
execution evidence.

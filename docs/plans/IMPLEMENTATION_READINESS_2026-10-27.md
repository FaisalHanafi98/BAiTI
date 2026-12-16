# BAiTI: actor-driven development readiness

**27 October 2026. Phase: planning and implementation preparation.**

**Implementation continuation — 29 October:** later direct user instructions
authorised implementation (PD14). Native target/harness, migration and aggregate
characterization now run; reproduced scalar/permission-link defects were
repaired, and V29 fixes cleared/malformed tenant settings without rewriting
applied migrations. See [current evidence](../ai-context/01_CURRENT_STATUS.md),
[native run guide](../testing/NATIVE_POSTGRES.md) and
[verification](../audits/foundation-2026-10-29/VERIFICATION.json).
The dated planning baseline below remains context; it does not mean this work
is still planning-only. P05/G-RLS, business workflows and release remain open.

**Owner revision, 27 October:** develop against directly installed PostgreSQL
and use GitHub for source/verification when activated. Docker/Testcontainers,
container packaging, hosting/VPS selection and deployment are deferred to the
later deployment stage. This revision changes the execution environment, not
the required database, role, migration or tenant-isolation assertions.

**Result:** the project now has a consolidated design, actor/requirement
registers and bounded next work packages. Foundation test authoring can be
specified concretely. Native PostgreSQL test-harness adaptation and target
verification are the next prerequisites; Docker repair is no longer a
development prerequisite. Product/pilot readiness remains conditional on the
gates below. This document is not an overall implementation or go-live clearance.

The user instructed Codex to proceed without questions, use judgment and follow
the prepared guides and commit SOP. The attached master prompt expressly keeps
the current phase in planning. Accordingly, reversible planning choices are
made here; missing facts become explicit decision records, synthetic development
assumptions or disabled feature gates. No stakeholder answers, owners, legal
clearance, budget or implementation results are invented.

## 1. Continuity, authority and evidence

The existing work is retained: original Malay business draft, the neutral source
briefing, independent Codex research, preserved Gemini report and its complete
reconciliation, Anep's eight diagram files, October scope decisions and current
foundation source. This is an extension of that analysis, not a restart.

| Input | Use and limit |
|---|---|
| [Preserved master prompt](../research/development-initialization-2026-10-27/MASTER_PROMPT_AS_RECEIVED.txt) | 20,489 original bytes. It ends mid-item in section 5.6 after “The acceptance”; no later sections were supplied or claimed as read. |
| [User decisions](../research/stakeholder-review-2026-10-22/consolidation/OWNER_DECISIONS.json) | Landed RA first; hybrid means RA management plus commerce; hosting budget undecided. |
| User direction, 27 October, after the implementation-status reply | Native database and GitHub can be used; workstation Docker complications, hosting and VPS work are deferred. Accepted as PD13 in the current registers; this is not proof of a configured database or green CI. |
| [October consolidation/F0](STAKEHOLDER_RECONCILIATION_2026-10-22.md) | Existing dispositions, gates, financial examples, limits and first foundation work order. |
| [Anep review](ANEP_ERD_CONSOLIDATION_2026-10-26.md) | Maps the six-entity product ERD to existing foundations and identifies missing workflows. |
| [Normative blueprint](../blueprint/README.md) | Current SRS/architecture/schema/test/packet contracts. Proposed changes here need coordinated owner-document revisions before implementation. |
| [Consolidated ERD pack](../database/consolidated-erd/README.md) | Eight detailed ERDs plus a module map, offline viewer, SVG/PNG, editable Mermaid/DOT and dictionary. Logical proposals, not applied DDL. |
| [Actor register](ACTOR_REGISTER_2026-10-27.md) and [complete registers](READINESS_REGISTERS_2026-10-27.json) | 26 actors, 26 functional requirements, 12 quality requirements and 14 decision records, with sources and verification criteria. |

**Authority:** workspace standards govern shared procedures; BAiTI's blueprint
owns current application contracts; current-state/session records describe
evidence; older research and new ERDs are inputs/proposals. Neither a diagram
nor this planning document authorizes a migration. Schema changes must enter
`docs/blueprint/04_DATABASE_DESIGN.md` and the relevant packets explicitly.

Classifications used below:

| Label | Meaning here |
|---|---|
| Confirmed | Established by direct user statement or reliable source; does not imply working code. |
| Accepted decision | An actual owner choice, such as landed RA first. |
| Verified | Checked in this task, with command/hash/render evidence. |
| Proposed | A reviewable design choice, not owner approval or implementation. |
| Assumed | A synthetic development/default scenario explicitly identified as such. |
| Unknown | Missing information, such as actual pilot entity or hosting budget. |
| Contradictory | Sources require reconciliation; neither statement is silently promoted. |
| Outdated | Earlier phase, price or implementation assertion no longer describes current evidence. |
| Blocked | A specific dependency prevents the affected work; it does not stop unrelated planning. |

### Current checked baseline

- Repository `projects/baiti`, main, HEAD
  `ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`; substantial pre-existing dirty and
  untracked documentation/organization work is preserved.
- 55 main Java files, 25 entities, 24 repositories and 28 migration files
  defining 26 relations. No business controllers/services or frontend. One
  HealthIT source is not a complete migration/repository/isolation test suite.
- **Fresh 27 October:** `mvn -o test-compile` returned BUILD SUCCESS in 4.737 s;
  Spotless reported 56 clean/cached Java sources. Maven said classes were
  up-to-date. This validates compilation/check goals, not executed tests.
- **Fresh 27 October:** Docker client 29.5.3 could not connect to
  `dockerDesktopLinuxEngine`. No Testcontainers run, application boot, DB query,
  migration or G-RLS execution occurred.
- ERDs are rendered locally, with schema fields checked against local SQL and
  explicit proposal flags. All 26 existing relations are covered. The 41 new
  logical entities span core, later and deferred concepts; **67 diagrammed
  relations is not an MVP table-count target or a directive to build all of them**.
- Anep inputs and application/infra files were hash-protected in the original
  planning task. The later owner-directed native-database revision explicitly
  updates architecture/testing/roadmap/packet contracts, preserving the schema
  authority and all application/SQL/infra bytes. See its separate
  [verification](../audits/native-postgres-plan-2026-10-27/VERIFICATION.json).
- The current HealthIT starts a PostgreSQL container in a static initializer;
  changing DB_URL alone cannot run it without Docker. Native test selection,
  role bootstrap and explicit test-only connection settings must be implemented
  first. The user can run a database/GitHub; server version, isolated targets,
  credentials, roles and remote CI status have not been inspected in this revision.

## 2. Problem, outcome and scope

The underlying opportunity is to help a landed residents' association establish
household trust, communicate reliably, administer valid fees and demonstrate
accountable use of money, then enable useful transactions between neighbors.
The current repository provides a partial technical foundation but no working
resident/committee journeys. The stakeholder diagrams describe intended
interactions, not evidence of actual collections, operational demand or adoption.

Manual address checking, reminder work, fragmented receipts and unclear balances
are **problems proposed by the stakeholder brief**, not quantified observations
from a named RA. Before pilot claims, record the actual process, workload and
error/support baseline. Doing nothing leaves those reported problems unresolved;
the magnitude and commercial consequence are currently unknown.

**Primary outcomes:** correct access and household/account responsibility;
reliable announcements and financial records; recoverable, auditable operations.
**Secondary outcomes:** lower committee effort, clearer payment status and
responsible local commerce. No measured improvement percentage is asserted.

| Scope | Included or preserved |
|---|---|
| Planning now | Actor-driven requirements, design/ERDs, risks, alternatives, test contracts, priorities and concrete work packages. |
| Core engineering sequence | Native PG16 harness, foundation evidence/repairs, supported dependency review, tenancy/auth/RBAC and G-RLS, GitHub checks/client rails. No Docker or hosted environment required. |
| Proposed first RA release | Landed house/residency and scoped verification, safe announcements, agreed liable billing accounts, manual finance then monthly invoices, one proven gateway, controlled reminders and accountable transparency in separate slices. |
| Retained foundation | Complaints, maintenance, facilities, visitors, family records and other authored structures; release enablement depends on actual need/capability. |
| Later commerce | Service/food listings, real pickup points, single-seller preorder reservations and accountable vouches, after operator/compliance rules exist. |
| Gated separately | SOS and patrol pilots with actual owners, consent, responders, permissions and drills. |
| Later deployment stage | Docker/Compose/Testcontainers and container-based CI parity, packaging, hosting/VPS research and selection, domains/TLS, CD, production monitoring, backups/restore and go-live. No provider or budget selected now. |
| Deferred/excluded | Carpool/parent bulletin, child routing, platform escrow, paid pins/external ads, procurement, policy LLM, reserve planning and native apps. Subscription concepts are not an approved charging schedule. |
| Preserved external boundaries | Other project code, shared standards, Git objects, provider systems and real personal/production data. CREAMS is consulted only for the shared SOP; its roles/auth stack are not imported. |

## 3. Actors, responsibility and consultation needs

Actor categories are relevant participants, not a proposed staffing hierarchy.
Several capabilities may be held by one person, subject to actual conflict and
permission rules. The full register includes all fields from the master prompt:
category, relationship, responsibilities, goals, inputs/outputs, permissions,
constraints, risks, requirements, authority, verification and status, plus an
unavailable-actor response. Named people are limited to those actually known.

| Actors | Need and boundary |
|---|---|
| A01 Faisal; A02 Anep | Product/technical consolidation and stakeholder/frontend perspective. Historical role confirmation is not fresh capacity or approval evidence. |
| A03 pilot RA representative | Actual governing rules, participation, charging basis and service agreement. Organization/representative is not yet identified. |
| A04 SuperAdmin | Platform provisioning/settings, separate principal and narrow privileged access. |
| A05 residency reviewer | Restricted evidence review and decision history; cannot create debt by verifying an address. |
| A06 finance operator; A07 expense approver | Correct liability, receipts, corrections and independent review as the actual policy requires. No assumed two-AJK quorum. |
| A08 applicant; A09 verified resident; A10 liable payer | Different access and historical statement needs. A payer may be an absentee owner without a current resident login. |
| A11 seller; A12 buyer | Scoped offers, capacity, agreed prices, pickup, disputes and attributable endorsements. |
| A13 safety coordinator; A14 responders; A15 patrol team | Operational ownership and voluntary/assigned participation; no implied official emergency service or presence guarantee. |
| A16 facility/guard/pickup operator | Real permission and workload before a guard post or shared hub is offered. |
| A17 support/incident maintainer | Safe triage/retry/recovery without arbitrary tenant impersonation. Actual staffing/response agreement is unknown. |
| A18 privacy/records reviewer; A19 non-login affected people | Purpose, audience, retention and minimal personal records. This does not assert a mandatory DPO appointment or invent representatives. |
| A20 payment provider; A21 messaging sender/provider | Actual external contracts, authentication, reconciliation, consent, delivery and cost limits. Neither is selected/approved yet. |
| A22 scheduler/worker; A23 PostgreSQL; A24 storage | Scoped automated processing, durable state and controlled evidence. Machines execute rules; they do not approve business assumptions. |
| A25 CI/hosting/backup/monitoring | Proving quality gates and operational recovery; topology and budget remain open. |
| A26 subscription customer/advertiser | Future commercial terms and limited own information, no resident-data entitlement. |

### Decision and exception ownership

| Workflow | Initiator | Decision/processing authority | Exceptions/accountability |
|---|---|---|---|
| Community onboarding | A04 | Narrow platform service; A01 scope; A03 actual community agreement | A17 handles failed provisioning; no partial seed or automatic privilege grant. |
| Address verification | A08/A09 | A05 under A03 policy; A18 reviews evidence handling | A05 handles rejection/appeal/revocation; reviewer absence leaves pending. |
| Liability and invoices | A03/A06 | Actual enrollment terms, then deterministic A22 jobs | A06 owns disputed debt; no worker-created legal basis. |
| Payment | A10/A06 | A20 authenticated outcome plus validated A06 accounting rules | A06 reconciles uncertain/mismatched events; original receipt remains attributable. |
| Expense/publication | A06 | A07 according to actual policy, with A18 document controls | Approval absence means pending, not cash paid; withheld documents stay private. |
| Commerce | A11/A12 | Server rules plus seller fulfillment and agreed moderation owner | A17 routes complaints; support cannot fabricate settlement or eligibility. |
| Safety/patrol | A09/A13/A15 | Actual A13 operator procedures and eligible A14/A15 actors | No owner/response capacity means disabled pilot, not an invisible disclaimer. |
| Release/recovery | A01/A17 | Evidence gates, actual budget and authorized operational decision | A25 stops on failed checks; no token-security disable switch as rollback. |

**Priority perspectives to obtain before their affected slice:** actual RA
representative and finance operator (identity, liability, enrollment, arrears);
reviewer/records owner (proof, conflicts, appeal, retention); merchant/provider
representative (eligibility, settlement, fees/refunds); pickup/seller/moderation
owners (food/services/complaints); and safety/watch operators before any safety
pilot. Their input is not required to author F0 tests using synthetic fixtures.
The plan records needed inputs rather than sending questions or contacting them.

## 4. Requirements and traceability

Existing blueprint FR/NFR IDs remain current authority. `RD-*` is a planning
trace namespace linking actor needs and proposed deltas, not a second approved
SRS. Complete entries in the structured register include preconditions, trigger,
inputs, processing rules, outputs, errors, dependencies, priority, acceptance,
verification and current status. Normative packets own exact implementation
acceptance; proposed changes need explicit contract reconciliation first.

| Planning requirement | Need/source | Actors | Component / proposed entities | Work |
|---|---|---|---|---|
| RD-F00 foundation truth | P02–P04 DoD | A01/23/25 | MigrationIT, aggregate tests, ArchUnit | W00–W02 |
| RD-F01 community administration | ST01; FR-TEN | A03/04 | tenants, platform audit/provisioning | W02/W03 |
| RD-F02 authentication/scoped permissions | ST01–04; FR-AUTH/RBAC | A04–10/23 | security, context/pool wrapper, current grants | W03 |
| RD-F03 landed property/residency | ST02–03; FR-PROP/RES | A02/09/10 | blocks, units, residents | W05 |
| RD-F04 verification | ST02–03; Anep flow | A03/05/08/18/24 | residency verification and private evidence | W05 |
| RD-F05 safe announcements | ST04; FR-COM | A05/08/09 | one audience authority/projection | W05 |
| RD-F06 liable account/enrollment | ST05; prior consolidation | A03/06/10 | parties, account, effective enrollment | W06 |
| RD-F07 monthly invoices | ST05; FR-FIN | A06/10/22 | bills/run state/outbox | W08 |
| RD-F08 payments/statements | ST05; FR-FIN | A06/09/10 | bill/payment locks and own-account access | W07 |
| RD-F09 gateway reconciliation | ST05; Anep sequence | A06/10/20 | merchant accounts, intents, events | W09 |
| RD-F10 financial corrections | C12; worked examples | A06/07/10 | credits, reversals, refunds | W06/W07 |
| RD-F11 transparency | ST07 | A06/07/09/18/19 | funds, allocations, paid expenses, redacted projection | W11 |
| RD-F12 controlled reminders | ST06; FR-NOT | A06/09/21/22 | outbox, preferences, delivery | W10 |
| RD-F13 complaints/maintenance | FR-CMP/MNT | A05/09/17 | existing scoped queues and retained history | W05 / explicit release cut |
| RD-F14 actual facilities/visitors | FR-FAC/VIS | A09/16/19 | bookings and single-use visitor records | W13 / capability gated |
| RD-F15 local discovery/pickup | ST10/ST12 | A11/12/16/18 | listing and real pickup points | W13 |
| RD-F16 food preorders | ST11; Anep sequence | A11/12/16 | slots, orders and price snapshots | W13 |
| RD-F17 neighbor vouches | ST14 | A09/11/12/17 | eligible interaction and moderated vouch | W13 |
| RD-F18 SOS | ST08 | A09/13/14/22 | incidents, enrollment, selected recipients | W14 |
| RD-F19 patrol | ST09 | A13/15/16 | checkpoints, sessions, members/scans | W14 |
| RD-F20 SaaS | ST15 | A01/03/04/26 | separate platform subscription concepts | W15 |
| RD-F21 provider/service fees | ST16 | A03/06/20 | actual fee contract and allocation | W09 / business gate |
| RD-F22 promoted posts | ST17 | A04/11/26 | time-bounded disclosed placement | W15 |
| RD-F23 external ads | ST18 | A04/18/26 | advertiser and placement without resident tracking entitlement | W15 |
| RD-F24 child/carpool containment | ST13 | A01/18/19 | no enabled route/model or marketing promise | W14 / separate review only |
| RD-F25 operational architecture | ST19; FR-AUD/NFRs | A01/17/18/22–25 | local evidence, audit, CI, storage/recovery | W12 and every slice |

### Critical user stories and observable scenarios

**Applicant:** as an applicant I need review status and appropriate general
information so I can join without gaining private community access prematurely.
Given a pending or rejected request, opening a private notice/object is denied;
a permitted general notice still loads. Reviewer absence never changes status
to verified. A duplicate submission does not create unexplained competing
active decisions. Revocation changes sensitive permissions despite an old JWT.

**Household payer:** as an authorized liable party I need correct bills and
historical statements regardless of current occupancy. Given two adults in one
house and one agreed enrollment, a run creates one debt; moving an occupant
does not reassign old arrears. Unauthorized neighboring users cannot retrieve
statements or proofs through guessed UUIDs/object keys.

**Finance operator:** as treasurer I need attributable payments/corrections,
not editable history. Given two simultaneous payments, balance/overpayment
rules remain true; a duplicate provider success gives one receipt. A spoofed
callback/redirect cannot mark PAID. An unpaid RM100 invoice credited RM20 has
RM80 principal without a fictional payment. Approved-but-unpaid expenses are
not cash outflows. Refund and reversal cannot deduct the same money twice.

**Reminder recipient:** as a payer I should not receive a stale or unwanted
arrears message. Given a queued reminder and payment/opt-out before dispatch,
the send is suppressed. A crash after financial commit preserves the required
notification intent. Provider delivery is recorded accurately, never as human
acknowledgement or guaranteed receipt.

**Seller/buyer:** as neighbors we need one attributable reservation at the
agreed price. Given one remaining slot unit, concurrent buyers cannot both
reserve it. A retry creates no second order/capacity hold. An edited listing
does not rewrite old price snapshots. Pending means reserved, not paid.
Cancellation, cutoff, seller mismatch and pickup unavailability have explicit
outcomes before the feature is enabled.

**Responder/patrol member:** as a participant I need clear eligibility and honest
incident/evidence status. Revoked opt-in is respected; provider delivery is not
acknowledgement. Offline/late scans retain observed and received times. Static QR,
GPS and a chosen house coordinate are not certified presence or response.

**Operator:** as maintainer I need to locate a failed run through a redacted
request/run ID, recover without duplicate writes and restore a fixture backup
with roles/isolation intact. No paid hosting or production journey is implied
by an available health endpoint or successful compile.

## 5. Quality and business-rule register

Full `RD-N01–N12` acceptance and uncertainty are in the registers. Decisions
PD01–PD14 include the native-database/deferred-DevOps revision and later implementation mandate. The practical
requirements are tenant/own-scope denial with positive controls, exact-money
contracts, purpose-limited evidence, atomic/restartable critical work, measured
workloads, tested recovery, accessible BM/EN journeys, maintainable boundaries,
safe integrations, migration compatibility, explicit costs and support traces.

Existing blueprint numbers are **unmeasured planning objectives**, not new
benchmarks or promised service levels: p95 CRUD reads below 200 ms at its
declared workload; 99.5% availability; RPO at most 24 h and RTO at most 4 h;
documented coverage and client performance goals. Preserve them until the
owning quality contract is deliberately revised. The conflicting 20k/100k
scale assumptions require an explicit workload decision and measurement.

Measure memory/pool use, query counts/plans, p95/p99 under synthetic tenant
mix, document/storage growth, recurring provider use and full restoration.
Record dataset, topology, concurrency and actual results. Do not infer RAM
requirements or Malaysian latency from language choice or region alone.

| Rule | Source/authority | Working treatment |
|---|---|---|
| Verification does not establish debt | Consolidation / actual RA terms | Distinct residency and enrollment; no auto-charge from verification. |
| One account-period/type debt | Existing bill uniqueness + agreed liability | Preserve current uniqueness and define account/enrollment overlap before changing it. |
| Exact money and immutable originals | Blueprint finance + correction review | Decimal contracts; original receipts retained; separate credit/reversal/refund effects. |
| Tenant and own-record access both apply | FR-TEN/RBAC | Same-tenant FKs and service predicates complement RLS; UUID is not authority. |
| Platform principal is separate | Current architecture D6 | No NULL-tenant resident exception; prove narrow global path. |
| Explicit audience | ST04 and FR-COM reconciliation | Expand one target_audience authority; ALL never silently means internet-public. |
| Real facility, real operator | Guardless scope | No guard-post selector/server operation without actual capability/permission. |
| Required side effects survive commit | Finance/notification consolidation | Transactional outbox for required business events; debug telemetry may have different durability. |
| No arbitrary safety thresholds | Prior review / real operator | Derive timers/radius/availability from drills, not an ERD or generic template. |
| No invented legal retention/consent regime | Activity-specific authority required | Refresh primary laws/regulator material for the actual role at release; prior legal research is dated and incomplete. |
| No routine questions does not supply missing facts | Direct user instruction | Record provisional defaults and block only the affected real-data/paid/operating action. |

### Conflicts requiring coordinated contract changes

1. P03/P04 historical “complete” labels conflict with missing tests/config;
   current status correctly says partially authored. Do not restart scaffolding
   or skip the remaining DoD.
2. Landed RA needs differ from condo-era labels/membership assumptions. Preserve
   structures, change terms/contracts deliberately and keep strata readiness a
   later product decision.
3. “Verified = full modules” conflicts with own-scope, committee, responder and
   operator grants. Use an action/record matrix and live sensitive-state checks.
4. Current required payment resident FK conflicts with nonresident payers. The
   ERD marks a future nullability/payer reference change; backfill and compatible
   historical access are not solved by drawing it.
5. Async log-and-drop guidance is insufficient for required financial/notification
   outcomes. Select durable events and update the owning architecture contract.
6. Current platform FORCE-RLS policy design blocks intended owner operations;
   adding BYPASSRLS or broadly removing FORCE is not an accepted shortcut.
7. Current ManyToMany role/permission join omits required tenant_id. An explicit
   join mapping is proposed; positive actual persistence and negative scope
   tests decide the repair.
8. Current GUC casts need absent/empty/malformed/reset-failure characterization;
   NULLIF alone is not the complete context/connection contract.
9. Timestamp-only architecture wording must not ban valid calendar LocalDate
   fields such as billing month/due date. ArchUnit follows the actual semantic
   contract, not a blanket string rule.
10. Older remote dependency-audit examples conflict with the workspace's
    local-only inventory restriction. Do not upload dependency inventories;
    use authorized local checks and individual primary advisory lookups.

## 6. Architecture, data and integration design

Retain the package-by-feature Spring/PostgreSQL monolith and planned
React/TypeScript client. Rewriting would not resolve eligibility, reconciliation
or operational ownership. Select a supported dependency target through a tested
compatibility slice; current compilation does not establish release suitability.

Cross-layer path: tenant/principal resolution → validation and permission →
service transaction/current own-record state → repository/model/constraints →
scoped DTO/contract → client journey and observable assertions. Entities do not
become API payloads. Data access remains two-role and GUC-scoped as the accepted
architecture requires, with actual pool cleanup and global exceptions proved.

The ERDs provide a common logical model, not complete executable constraints.
Current fields are sourced from local SQL, including the dirty V18 user_id
correction. Composite uniqueness, partial indexes, same-tenant FK design,
backfill/ownership and state-transition/ledger rules still need the owning
schema specification and real PG tests. Outbox aggregate_id and audit stamps
are not fabricated polymorphic FKs. Repeated grey entities are shared references,
not duplicated tables.

Payment architecture uses one selected actual provider behind an adapter,
server-created attempts and authenticated merchant-bound reconciliation.
Notification architecture uses one approved sender/channel contract, minimal
variables, recipient control and required outbox state. Storage uses generated
private keys and scoped object authorization. No external calls or production
merchant onboarding are performed by this plan; local doubles are sufficient
for design-level failure cases until actual contracts exist.

No generic “real-time bank balance” is promised. Finance views disclose their
ledger basis, as-of and reconciliation time. Marketplace direct seller payment
does not imply provider settlement, exemption from operator duties or no refund
obligations. Commercial subscription records stay distinct from resident dues.

## 7. Prioritized work packages and gates

These packages refine the existing F0/roadmap rather than replace packet DoD.
W identifiers are trace links; a feature slice must revise affected owner
contracts first. No speculative hour estimates or arbitrary release dates are
assigned before the first red cases and actual team capacity are known.

| Work | Concrete output | Dependency/exit evidence |
|---|---|---|
| W00 / F0 native target and harness | Explicit disposable native PG16 identity/roles/history; adapt HealthIT to the shared native harness, author MigrationIT and meaningful red cases | Native mode never initializes a container; missing/unsafe test target fails visibly. Prove real role/schema assertions. Docker is deferred; no unrelated database reset. |
| W01 / F0 mapping and architecture | RolePermission, Event actor, INET, append-only/history and aggregate smoke evidence; ArchUnit rules | Meaningful red failures, actual schema validate/round trips and packet coverage. No dummy role/superuser-only pass. |
| W02 / narrow foundation repairs | One proved defect/repair work order at a time; dependency compatibility review | Fresh install, relevant synthetic upgrade/interruption/recovery, unchanged applied checksums and legal app-role positive controls. |
| W03 / P05 security and tenancy | TenantContext/resolver/pool wrapper, auth/token and capability/own-scope increments | All G-RLS I1–I9 and action-matrix scenarios green on native PG16 before local feature work; repeat in activated CI before merge. No fail-open path or reset shortcut. |
| W04 / GitHub checks and client rails | Build/lint/unit checks may start during F0; add migration/isolation suites as authored, generated OpenAPI/client types and accessible BM/EN role shell | CI uses directly provisioned PG16, without service containers, Docker, act or deploy jobs. Local/hosted evidence stays distinct; no Docker/hosting prerequisite for local development. |
| W05 / trust and communication | Landed house/residency, accepted review workflow, explicit notice projection; preserve/report scopes | Actual pilot rules before real evidence; own/foreign/revocation and attachment tests; explicit baseline complaints release cut. |
| W06 / finance contract | Worked liability/correction/fund examples and exact-money DTO/schema contract | Actual fee basis before real billing; approve posting/overlap/paid-versus-approved examples. |
| W07 / manual finance | Scoped bills/receipts/statement and correction slice | Lock/concurrency, partial/overpayment, historical payer and original-history evidence. |
| W08 / monthly billing | Restartable eligible period runs | Duplicate/missed-run/two-worker/one-tenant-failure cases; no copied 00:05 job as a substitute for idempotency. |
| W09 / one gateway | Eligible merchant/product and actual contract adapter | Sandbox signature/merchant/amount/replay/reconciliation evidence; actual fee payer/terms before checkout. |
| W10 / required messaging | Outbox, preferences, delivery and one selected official channel | Paid/dispute/opt-out suppression at dispatch, crash/retry evidence and actual sender onboarding. |
| W11 / transparency | Funds/allocations/paid expenses/reconciliation and redacted projections | Accepted books/opening balances/approval policy; object/API/export privacy and freshness tests. |
| W12 / later DevOps and operating pilot | Revisit Docker/packaging and CI parity; then hosting/VPS options, full costs, domains/TLS, CD, monitoring, backups, support and release runbooks | Starts after the agreed local RA workflows and local acceptance are ready. Select topology/budget then; prove target isolation, restore, hosted UAT and explicit release scope before real pilot traffic. |
| W13 / later community commerce | Directory/listing, pickup, preorder and vouch slices; optional real facility/visitor workflows | Accepted seller/records/moderation/pickup/cancellation scope and concurrency/abuse acceptance. |
| W14 / safety scope study | Separate SOS/patrol operating study and evidence criteria; keep carpool excluded | Actual owners/classification/permissions/responders/drills; no automatic safety go-live from diagram completion. |
| W15 / future business | Actual SaaS/placement quote/contract and narrow authorization/correction design | Willingness-to-pay, fees/tax/refund/cost basis and commercial owner decisions; no price assumed. |

### Immediate next engineering package

Use [October plan section 9](STAKEHOLDER_RECONCILIATION_2026-10-22.md#9-first-bounded-implementation-work-order--f0)
for F0. Expected files are test harness/migration, architecture and focused
aggregate tests under `backend/src/test/java/my/baiti/`, bounded test/config
changes and dated evidence. First reproduce the role/policy/mapping failures;
then select the narrow repair and migration-history branch. Full P05 security
wiring and RA feature tables are not bundled into the first test slice.

The first implementation increment is a native PostgreSQL test harness under
the [testing contract, section 3.6](../blueprint/06_TESTING_STRATEGY.md#36-native-postgresql-execution-contract--accepted-27-october-2026).
Prove native mode cannot initialize Testcontainers, refuses missing/unsafe
targets, preserves the two-role boundary, and runs HealthIT/MigrationIT against
an explicitly owned disposable PG16 database. Then characterize the existing
schema/mapping defects and repair them narrowly. Native target identity and
test code remain unverified/unimplemented; this revision does not claim they work.

### Delivery sequence after the owner revision

| Stage | Work now/later | Exit and boundary |
|---|---|---|
| 1. Local foundation | W00–W02 / F0, native PG16 test harness, role bootstrap, migrations/mappings, unit and architecture tests | Real fresh/upgrade tests as relevant and meaningful red-to-green repairs. No Docker dependency. Separate normal development DB from disposable test DBs. |
| 2. Local security | W03 / P05, authentication, tenancy and permissions | All I1–I9 and authorization scenarios green with intended roles on real PG16 before local feature work. Compilation, mocks and a raw SQL smoke test do not close G-RLS. |
| 3. Local product and GitHub verification | W04–W11 in dependency order; client plus agreed RA slices; basic GitHub checks can start earlier | Local journeys and full regression evidence; activated CI repeats real PG16 checks before merge. Directly provisioned runner database; no service containers or deployment workflow. GitHub entitlement/settings are verified on activation. |
| 4. Local acceptance | Agreed resident/committee journeys, failure cases, privacy, money and concurrency checks with synthetic data | Local product acceptance, not hosted UAT or permission to onboard real residents. Commerce/safety retain their separate later gates. |
| 5. Deferred DevOps and pilot | W12 / P18: revisit Docker/Testcontainers, packaging and parity, hosting/VPS comparison and budget, domains/TLS, CD, production monitoring, backup/restore, hosted UAT and runbooks | Actual target role/isolation/restore/load evidence and an explicit release decision before real traffic. Docker may run on a suitable later machine/runner; workstation repair is not a current prerequisite. |

Minimal build/test/logging/config hygiene stays with development. No Kubernetes,
paid server, public endpoint, container install or hosting price research is
needed now. Existing container files remain preserved for the later stage.
GitHub source use/CI planning does not bypass the existing commit/push SOP.

## 8. Risk, uncertainty and evidence needed

| Risk / uncertainty | Impact | Current evidence | Treatment / closure |
|---|---|---|---|
| Tenant data exposure / platform privilege flaw | High | Concrete static policy, join and context concerns; no runtime pass | A23/W00–W03; positive/negative PG fixtures and G-RLS. |
| Wrong debtor or duplicate household invoice | High | Anep user-linked invoice conflicts with multiple occupants/absentee payer | A03/A06; accepted enrollment examples and concurrency/period uniqueness tests. |
| False payment success/double correction | High | Sequence omits authenticating/deduplicating/reconciling outcomes | A06/A20; amount/merchant/replay/credit/refund examples and actual provider evidence. |
| Evidence or receipt disclosure | High | Private address/proof/receipt domains proposed, storage policy absent | A18/A24; field/purpose/audience/retention inventory, object/API/export negative controls. |
| Safety/patrol expectation mismatch | High | No accountable operator/actual capacity/drills; thresholds speculative | Keep gated; A13–A16 actual operating study. No global likelihood number invented. |
| Oversold slot or misleading order receipt | Material | Order/slot records absent from original six-table ERD | A11/A12; W13 last-slot/idempotency/snapshot/cancellation tests. |
| Unsupported budget/availability promise | High for rollout | Budget explicitly undecided; no measured footprint or restore proof | A01/A25; full cost/recovery/load evidence and operating agreement. |
| Incomplete provenance/approval | Rework risk | Uploaded master prompt stops mid-item; several business owners unidentified | Preserve exact prompt and traceable decisions; do not infer missing instructions or sign-off. |
| Scope/maintenance burden | Material | 41 proposed logical entities across deferred stages | Build bounded need-driven slices, not the entire diagram catalog; measure support/capacity. |

Unknown perspective does not automatically block all development. It blocks
only the affected production behavior: real enrollment requires actual fee
terms; real evidence requires a retention/review policy; provider integration
requires its account/contract; safety requires an operator. F0 synthetic tests
need none of those missing business answers.

## 9. Measurement, acceptance and release evidence

At pilot discovery, capture denominators, collection period, existing admin
steps/time, errors/disputes, verified household participation, reconciled
payments and support effort with permission and minimal data. Compare against
the same process after a bounded pilot. No 20-point collection gain, 60%
verification rate, five-community native-app threshold or commercial margin is
presented as evidence. Targets can follow a measured baseline and actual owner
priorities without asking speculative questions now.

For each implementation slice, preserve requirement → actor → component →
entry/validation/permission → operation/data → assertion → command/environment →
result/limitation → next gate. Include synthetic positive controls, denied
households/tenants/principals, stale/invalid states, concurrency, dependency
failure, interruption/retry and recovery where the workflow needs them.

Application runtime, provider compliance, legal applicability, performance,
adoption and deployment are separate evidence layers. Rendering diagrams and
passing a compile establish none of those outcomes. Current diagram validation
and source preservation evidence is in the [ERD audit](../audits/consolidated-erd-2026-10-27/RENDER_VERIFICATION.json);
the [readiness verification](../audits/readiness-2026-10-27/VERIFICATION.json)
checks registers, trace coverage, links, assets and preservation only.

## 10. Recovery, Git and result

No application/schema edit, migration, host installation, production action,
paid purchase, stakeholder message, commit or push was performed. Existing
source/schema and Anep files remain intact. This owner revision updates the
engineering environment/testing/roadmap/packet documents explicitly; it does
not rewrite migration history or regenerate the ERD model. Generated documents/diagram
assets are confined to BAiTI. The original prompt is preserved byte-for-byte.

For future changes, preserve applied history and unrelated local work. Define
compatible restore/forward-fix behavior with each schema/security release.
Do not disable refresh rotation, weaken isolation tests, broadly remove FORCE
or call a syntactic down migration data recovery.

Commit work follows [shared SOP](../../../../standards/COMMIT_MESSAGES.md):
atomic outcome, exact paths, active hooks, truthful `Verified that:` evidence,
no bypass and no hype. BAiTI's concrete-message approval and explicit push
rules still apply. Reading CREAMS' current instructions confirms it uses this
same shared message policy; no CREAMS session, data, roles or auth changes are
part of BAiTI preparation.

**Readiness verdict:** planning context and traceable proposed design are
assembled; F0 native-harness/target work is the concrete next package. Runtime
foundation remains unverified pending that target and missing test work;
Docker and hosting are deferred, not prerequisites for local development. Business and operational
release readiness is conditional, as listed above. This is a consolidated
single-agent analysis, not a claim that an independent reviewer approved it.

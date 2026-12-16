# Actor register

27 October 2026. Actor categories are actual relevant perspectives, not invented staff or new hires. Unknown owners stay explicit. [Readiness plan](IMPLEMENTATION_READINESS_2026-10-27.md) owns interpretation; [structured registers](READINESS_REGISTERS_2026-10-27.json) include complete functional and nonfunctional requirement fields.

## A01 / Faisal / product and backend lead

- **category**: business
- **status**: Confirmed person; authority evidenced by current chat and prior decisions
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Consolidate scope, choose bounded work and preserve technical evidence
- **goalsAndNeeds**: A maintainable RA-first product and truthful implementation state
- **inputs**: Stakeholder choices, work orders and review direction
- **outputs**: Decision records, code/test evidence when implementation is authorized
- **permissions**: Planning authority; commit protocol still requires concrete message approval
- **constraints**: Budget and pilot identity remain undecided/unprovided
- **risks**: Scope creep, unsupported completion claims
- **requirements**: RD-F00, RD-F01, RD-F25
- **decisionAuthority**: Owns current project direction; does not replace pilot legal/finance authority
- **verification**: Accepted scope linked to requirements and actual verification
- **unavailableResponse**: Planning proceeds with explicit provisional defaults; no invented owner sign-off

## A02 / Anep / stakeholder and recorded frontend lead

- **category**: business
- **status**: Confirmed stakeholder; frontend ownership recorded historically, current capacity unverified
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Supply community intent and review resident/committee journeys
- **goalsAndNeeds**: Diagrams and workflows preserve stakeholder purpose
- **inputs**: Eight files under anep; earlier Malay business draft
- **outputs**: Consolidated diagrams and reviewable journeys
- **permissions**: Advises product; frontend role is a recorded collaboration decision
- **constraints**: No new live approval/capacity claim inferred from file upload
- **risks**: Diagram treated as complete schema or universal permission model
- **requirements**: RD-F03, RD-F04, RD-F15, RD-F16
- **decisionAuthority**: Product consultation; current user remains directing consolidator
- **verification**: Requirements trace back to the original diagrams and changes have reasons
- **unavailableResponse**: Keep supplied inputs intact; mark unconfirmed operating details rather than ask repeated questions

## A03 / Pilot RA representative / governing organization

- **category**: business
- **status**: Required role; actual organization and owner unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Own membership/charging basis, community participation and operating agreements
- **goalsAndNeeds**: Correct local rules and sustainable adoption
- **inputs**: Organization identity, governing rules, roster permissions, agreed fee terms
- **outputs**: Operational scope, account responsibilities and service agreement
- **permissions**: Approve RA rules only for its community
- **constraints**: No organization/registration/authority inferred from the generic landed-RA choice
- **risks**: Wrong debtor, unapproved collection or misleading service promises
- **requirements**: RD-F04, RD-F06, RD-F07, RD-F20
- **decisionAuthority**: Required pilot business authority
- **verification**: Pilot contract examples approved by the actual authorized representative
- **unavailableResponse**: Keep financial/production rollout disabled; use synthetic terms for development

## A04 / Platform SuperAdmin

- **category**: user
- **status**: Confirmed logical role; real operator not identified
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Provision/suspend communities and administer platform settings
- **goalsAndNeeds**: Safe platform administration without tenant-role escalation
- **inputs**: Community settings and provisioning commands
- **outputs**: Provisioning result and platform audit
- **permissions**: Global principal through narrow privileged services; no blanket resident-finance access
- **constraints**: Current FORCE-RLS platform path requires repair/proof
- **risks**: Cross-tenant access or incomplete onboarding
- **requirements**: RD-F01, RD-F02, RD-F20
- **decisionAuthority**: Operates approved platform actions, not arbitrary RA business rules
- **verification**: Positive provisioning plus tenant-role denial and rollback cases
- **unavailableResponse**: Deny administrative actions safely; retain audit/queued support case

## A05 / AJK residency reviewer

- **category**: user
- **status**: Required pilot capability; assignee unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Review evidence, reject/approve/revoke residency with reasons
- **goalsAndNeeds**: Trustworthy address access with manageable review effort
- **inputs**: Residency application, limited evidence, decision/reason
- **outputs**: Decision history and applicant status
- **permissions**: Tenant-specific verification capability, restricted evidence access
- **constraints**: Reviewer conflicts, appeal and proof retention policy not decided
- **risks**: Wrong household verified; personal documents exposed
- **requirements**: RD-F04, RD-F05
- **decisionAuthority**: Operates agreed verification policy; does not create fee liability
- **verification**: Applicant/self/foreign-household denial, decision history and revocation tests
- **unavailableResponse**: Keep application pending; show status; do not grant access through timeout

## A06 / RA finance operator / treasurer

- **category**: user
- **status**: Required pilot capability; assignee unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Maintain liable accounts, invoices, valid receipts and reconciliation exceptions
- **goalsAndNeeds**: Accurate collections and accountable corrections
- **inputs**: Agreed fee terms, payments and supporting records
- **outputs**: Bills, balances, exception queues and financial reports
- **permissions**: Tenant finance permissions distinct from verification and platform admin
- **constraints**: No selected merchant, opening books or fee payer
- **risks**: Duplicate debt, false payment success, double correction
- **requirements**: RD-F06, RD-F07, RD-F08, RD-F09, RD-F10, RD-F11
- **decisionAuthority**: Operates RA finance under governing authority
- **verification**: Worked balances, duplicate/concurrent events and out-of-scope denials
- **unavailableResponse**: Stop uncertain posting; preserve pending/reconcilable state and alerts

## A07 / Expense approver / independent reviewer

- **category**: user
- **status**: Required control role; quorum/owner unconfirmed
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Review expenses and disclosures under an accepted approval policy
- **goalsAndNeeds**: Traceable approvals and honest paid/unpaid distinction
- **inputs**: Expense evidence, conflicts and proposed payment
- **outputs**: Approval/rejection and reviewed evidence
- **permissions**: Narrow approval/document access; cannot silently rewrite receipts
- **constraints**: Two-person quorum is not assumed for every small RA
- **risks**: Self-approval, unredacted receipts, approved expense counted as cash paid
- **requirements**: RD-F10, RD-F11
- **decisionAuthority**: Approve only according to actual policy
- **verification**: Approval unavailable/conflict cases; unchanged original history and paid-only outflow
- **unavailableResponse**: Keep expense pending/unpaid; do not autoapprove

## A08 / Unverified applicant

- **category**: user
- **status**: Confirmed user class
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Register and request address review
- **goalsAndNeeds**: Clear onboarding and general community information
- **inputs**: Account and minimum residency evidence
- **outputs**: Safe public/applicant announcements and decision status
- **permissions**: Own application and approved public projection only
- **constraints**: Low technical confidence, phone access and poor connectivity
- **risks**: Private notices leaked or unreviewed user gets full access
- **requirements**: RD-F02, RD-F04, RD-F05
- **decisionAuthority**: No approval authority
- **verification**: Accessible pending/rejected/retry journey and denied private resources
- **unavailableResponse**: Show truthful pending/offline state with retry; no automatic trust escalation

## A09 / Verified household resident / owner or renter

- **category**: user
- **status**: Confirmed user class; actual participants not recruited
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Use permitted community functions and maintain relevant own-household data
- **goalsAndNeeds**: Useful information, correct household access and safe participation
- **inputs**: Own requests, reports and permitted orders
- **outputs**: Own records, announcements and permitted redacted reports
- **permissions**: Current active verified scope where required; no automatic committee/patrol permission
- **constraints**: Several occupants may share a house; status may be revoked/moved out
- **risks**: Another household data exposed; verification mistaken for debt
- **requirements**: RD-F03, RD-F05, RD-F08, RD-F13, RD-F15, RD-F16
- **decisionAuthority**: Acts for self within accepted household rules
- **verification**: Own-versus-neighbor and revocation-with-old-token acceptance tests
- **unavailableResponse**: Graceful read/error state; prevent stale sensitive writes

## A10 / Liable payer / absentee owner / authorized account contact

- **category**: user
- **status**: Required domain distinction; actual enrollment rules unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Settle valid account obligations and review lawful historical statements
- **goalsAndNeeds**: Correct charges independent of current occupancy/login
- **inputs**: Accepted liability term and payment instruction
- **outputs**: Invoice, receipt and statement with basis
- **permissions**: Only explicitly authorized accounts; portal login may be absent
- **constraints**: Current payment resident_id requirement needs deliberate migration for nonresident payers
- **risks**: Duplicate bills per occupant, arrears transferred to wrong person
- **requirements**: RD-F06, RD-F08, RD-F09, RD-F10
- **decisionAuthority**: Accepts/holds actual obligation; app verification does not establish it
- **verification**: Absentee payer, moved-out occupant and historical debtor scenarios
- **unavailableResponse**: Retain statements and unresolved balance; route to finance review

## A11 / Local seller / home-food or service provider

- **category**: user
- **status**: Confirmed later-commerce role; individual sellers unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Publish permitted offers, honor slots/pickup and manage disputes
- **goalsAndNeeds**: Predictable reservations and accountable local reputation
- **inputs**: Listing, availability, permitted seller disclosures and fulfillment updates
- **outputs**: Orders, pickup arrangements and moderated vouches
- **permissions**: Own listings/orders; seller verification and current community eligibility required
- **constraints**: Food/seller evidence and operator duties need activity-specific assessment
- **risks**: Overselling, misleading verification badge, exposed private evidence
- **requirements**: RD-F15, RD-F16, RD-F17
- **decisionAuthority**: Owns offer/fulfillment within platform rules
- **verification**: Own seller scope, slots, price history and cancellation/moderation cases
- **unavailableResponse**: Pause listing/slot; retain affected orders and notify appropriately

## A12 / Local buyer / service customer

- **category**: user
- **status**: Confirmed later-commerce role
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Reserve offers, arrange pickup and report problems
- **goalsAndNeeds**: Accurate prices, capacity and order status
- **inputs**: Quantity, selected slot and permitted order details
- **outputs**: Reservation confirmation, fulfillment status and report channel
- **permissions**: Own orders and permitted seller information; no seller admin powers
- **constraints**: Direct seller settlement; no platform escrow assumed
- **risks**: Reservation falsely presented as paid; wrong seller/slot selected
- **requirements**: RD-F15, RD-F16, RD-F17
- **decisionAuthority**: Chooses order; cannot set trusted price or paid state
- **verification**: Concurrent last-slot and duplicate submission tests; price determined server-side
- **unavailableResponse**: Preserve one order or clear failure; expose unsent/unknown state honestly

## A13 / Neighborhood safety coordinator / AJK keselamatan

- **category**: operational
- **status**: Required before safety pilot; owner unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Own incident procedures, responder roster, drills and exceptions
- **goalsAndNeeds**: Realistic emergency expectations and accountable escalation
- **inputs**: Approved operating rules and enrolled responders
- **outputs**: Incident/response evidence and failure notifications
- **permissions**: Restricted incident management; no default access for every resident
- **constraints**: Not an official emergency service; no 24/7 coverage assumed
- **risks**: Silent alert loss or unsafe guaranteed-response promise
- **requirements**: RD-F18
- **decisionAuthority**: Safety pilot operating authority must be established
- **verification**: Actual drills, failure paths, permissions and documented readiness criteria
- **unavailableResponse**: Keep safety feature disabled until owner/capacity exists

## A14 / Opted-in responder

- **category**: user
- **status**: Proposed gated role; no recruited people confirmed
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Acknowledge an incident and communicate availability appropriately
- **goalsAndNeeds**: Relevant alerts with minimal unnecessary location exposure
- **inputs**: Purpose-specific consent and acknowledgement
- **outputs**: Authorized incident alert and acknowledgement status
- **permissions**: Only enrolled/eligible response scope; no continuous neighbor tracking
- **constraints**: House proximity is not physical availability
- **risks**: Wrong recipient, stale opt-in, delivery confused with human response
- **requirements**: RD-F18
- **decisionAuthority**: Accepts individual response participation, not platform liability waiver
- **verification**: Opt-out/revoked enrollment and delivery-versus-acknowledgment tests
- **unavailableResponse**: Expose absence/unacknowledged state; follow actual operator policy

## A15 / Patrol lead and session members

- **category**: user
- **status**: Conditional pilot role; statutory/informal status unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Run authorized patrol sessions and record checkpoint observations
- **goalsAndNeeds**: Usable, attributable records with honest evidence limits
- **inputs**: Membership, checkpoint scan and device observation metadata
- **outputs**: Session reports and duplicate/offline flags
- **permissions**: Session/tenant-specific permissions; no automatic public patrol access
- **constraints**: Checkpoint-owner permission and actual watch rules not established
- **risks**: QR replay, fabricated GPS or late uploads treated as presence
- **requirements**: RD-F19
- **decisionAuthority**: Operates accepted watch procedure, not legal classification
- **verification**: Session member/outsider, replay, invalid QR and offline upload scenarios
- **unavailableResponse**: Retain observation/server times and mark incomplete evidence; no false live status

## A16 / Pickup-point owner / guard / community-hub operator

- **category**: external
- **status**: Conditional actor; no facility or owner confirmed
- **projectRelationship**: Provider, affected party or advisory stakeholder
- **responsibilities**: Authorize and operate any shared pickup/guard workflow
- **goalsAndNeeds**: No unagreed workload or public exposure of home addresses
- **inputs**: Facility permission, operating constraints and pickup instructions
- **outputs**: Expected pickup/visitor details within approved scope
- **permissions**: Only assigned pickup or gate capabilities
- **constraints**: Guardless pilot does not imply a guard post exists
- **risks**: Unstaffed pickup promise, lost goods or unauthorized access
- **requirements**: RD-F14, RD-F15, RD-F16
- **decisionAuthority**: Approves use of actual facility
- **verification**: Disabled nonexistent capability and authorized operator journey
- **unavailableResponse**: Offer only real porch/hub alternatives; stop accepting unavailable pickup mode

## A17 / Support and incident operator / maintainer

- **category**: operational
- **status**: Required operating role; owner/on-call commitment unknown
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Triage failures, reconcile escalations and maintain bounded support access
- **goalsAndNeeds**: Diagnosable errors without unrestricted private-data browsing
- **inputs**: Redacted logs, request IDs and user reports
- **outputs**: Support outcomes, incident record and recovery instructions
- **permissions**: Least-privilege support tooling, auditable access and no arbitrary tenant impersonation
- **constraints**: No SLA or staffing level inferred
- **risks**: Sensitive data in logs; unresolved failed jobs
- **requirements**: RD-F25
- **decisionAuthority**: Operates agreed support/recovery procedure
- **verification**: Triage drill from request ID, safe logs and controlled retry/restore
- **unavailableResponse**: Fail visibly with queued actionable work; no false success or unsupported availability promise

## A18 / Privacy/records and compliance reviewer

- **category**: governance
- **status**: Necessary perspective; named owner/qualification unconfirmed
- **projectRelationship**: Human stakeholder or necessary operating role; not a new hiring commitment
- **responsibilities**: Assess data purposes, access, retention, notices and applicability gates
- **goalsAndNeeds**: Minimum justified data and defensible operational records
- **inputs**: Data inventory, activity scope, current primary authorities and contracts
- **outputs**: Decision record and release conditions
- **permissions**: Review authority; role is not an assertion a statutory DPO appointment is required
- **constraints**: Specific statutory applicability and current official texts need refresh at feature gate
- **risks**: Unlawful disclosure/retention or false compliance certification
- **requirements**: RD-F04, RD-F11, RD-F15, RD-F18, RD-F24
- **decisionAuthority**: Advises/approves within actual delegated competence
- **verification**: Field/audience/retention mapping, denied access and incident tabletop
- **unavailableResponse**: Block real-data/affected-feature launch until applicability and owner obligations are settled

## A19 / Affected non-login people / family, visitors and vendors

- **category**: external
- **status**: Confirmed data-subject category in existing source; no individuals identified
- **projectRelationship**: Provider, affected party or advisory stakeholder
- **responsibilities**: Provide only justified records through authorized processes
- **goalsAndNeeds**: No unnecessary exposure, wrong attribution or lost history
- **inputs**: Minimal purpose-specific contact/visit/vendor data
- **outputs**: Appropriate notice/record handling through the actual controller process
- **permissions**: No automatic portal account or browsing entitlement
- **constraints**: Not every recorded person can consent through the app; children are not a new matching feature
- **risks**: Private records reused for marketing, public receipts or child-routing inference
- **requirements**: RD-F11, RD-F14, RD-F24, RD-F25
- **decisionAuthority**: No invented representative authority; actual record owner governs
- **verification**: Synthetic non-user records, purpose/access separation and retention review
- **unavailableResponse**: Do not collect optional data without a defined process; preserve mandated history where applicable

## A20 / Payment gateway / acquiring bank / RA merchant account

- **category**: technical
- **status**: Required integration; provider/product/eligibility not selected
- **projectRelationship**: Dependency or automated participant
- **responsibilities**: Provide hosted checkout, authenticated events and settlement references
- **goalsAndNeeds**: Correct merchant settlement and reconcilable outcomes
- **inputs**: Server-created intent and approved merchant configuration
- **outputs**: Provider status, callback and reconciliation evidence
- **permissions**: Authenticated external interface; cannot set arbitrary tenant/amount/bill via untrusted event
- **constraints**: No account approval, rail, fee/tax or settlement guarantee confirmed
- **risks**: Duplicate/out-of-order/spoofed callbacks; mismatched merchant
- **requirements**: RD-F09, RD-F21
- **decisionAuthority**: Provider contract controls its service; RA owns account arrangement
- **verification**: Sandbox fixtures for signature, merchant, amount, replay, timeout and reconciliation
- **unavailableResponse**: Remain pending/unknown; retry safely and raise reconciliation exception

## A21 / Official messaging provider / WhatsApp sender

- **category**: technical
- **status**: Candidate integration; sender and rate card not selected
- **projectRelationship**: Dependency or automated participant
- **responsibilities**: Deliver approved permitted notifications and delivery feedback
- **goalsAndNeeds**: Policy-compliant controlled reminders
- **inputs**: Minimal approved template variables and authorized recipients
- **outputs**: Provider acceptance/delivery status and failure codes
- **permissions**: Channel adapter with explicit recipient/purpose control
- **constraints**: Exact rates, template classification and sender ownership unresolved
- **risks**: Wrong-recipient reminder, opt-out ignored or delivery falsely guaranteed
- **requirements**: RD-F12
- **decisionAuthority**: Provider controls delivery/platform rules; not RA finance decisions
- **verification**: Fake adapter contract plus later authorized provider test; dispatch-time suppression
- **unavailableResponse**: Retain outbox state, bounded retry and visible failure; use in-app state as canonical

## A22 / Scheduler / outbox worker

- **category**: technical
- **status**: Required planned component; not implemented
- **projectRelationship**: Dependency or automated participant
- **responsibilities**: Run tenant-local billing and durable delivery work
- **goalsAndNeeds**: Restartable jobs without duplicate debts/messages
- **inputs**: Due runs, eligibility snapshots and committed events
- **outputs**: Per-tenant run/delivery outcomes and retry/dead-letter work
- **permissions**: Explicit tenant context for each job; no ambient ThreadLocal assumptions
- **constraints**: Worker may crash between steps; multiple instances may run
- **risks**: Pool context bleed, duplicate bill or stale paid reminder
- **requirements**: RD-F07, RD-F12, RD-F25
- **decisionAuthority**: Executes approved deterministic rules; cannot invent eligibility
- **verification**: Crash/restart, concurrent workers and cross-tenant exception cases
- **unavailableResponse**: Persist progress and retry/backoff safely; isolate one tenant failure

## A23 / PostgreSQL / role and tenant-isolation boundary

- **category**: technical
- **status**: Native PG16 schema, aggregate persistence and raw boundary checks verified; production P05/G-RLS remains open
- **projectRelationship**: Dependency or automated participant
- **responsibilities**: Enforce authorized relational state and transaction integrity
- **goalsAndNeeds**: Isolated data and trustworthy constraints
- **inputs**: Migrator/application connections and bound statements
- **outputs**: Rows, constraints and committed/rolled-back transactions
- **permissions**: Distinct baiti_migrator and non-owner NOBYPASSRLS baiti_app
- **constraints**: First 28 working-tree migration bytes preserved; new V29 context reader verified on fresh/upgrade targets; privileged onboarding, all tenant-qualified FKs and production context/pool behavior remain separate gates
- **risks**: Cross-tenant reference or dirty pooled connection
- **requirements**: RD-F00, RD-F01, RD-F02, RD-F25
- **decisionAuthority**: No business decision authority
- **verification**: Real PG16 positive/negative controls and G-RLS I1-I9
- **unavailableResponse**: Fail closed; surface safe errors and preserve recovery evidence

## A24 / Private object-storage service

- **category**: technical
- **status**: Required abstraction; production backend not chosen
- **projectRelationship**: Dependency or automated participant
- **responsibilities**: Store/read/delete evidence under scoped policy
- **goalsAndNeeds**: Private controlled proofs and redacted receipts
- **inputs**: Validated upload, generated key and retention/purpose metadata
- **outputs**: Authorized object or deletion/expiry outcome
- **permissions**: Scoped object access; never trust user-supplied file paths
- **constraints**: Backups, versions and cached copies affect deletion promises
- **risks**: Public URL bypass, malicious upload or incomplete purge
- **requirements**: RD-F04, RD-F11, RD-F15
- **decisionAuthority**: Executes approved storage/retention contract
- **verification**: File type/size/path, foreign object and retention-with-version tests
- **unavailableResponse**: Keep operation pending/failed honestly; never grant access from missing evidence

## A25 / CI, hosting, backup and monitoring systems

- **category**: technical
- **status**: GitHub verification now; Docker/hosting/VPS/CD/hosted operations deferred by owner on 27 October
- **projectRelationship**: Dependency or automated participant
- **responsibilities**: Build checks, deploy authorized releases and support observable recovery
- **goalsAndNeeds**: Repeatable verification and recoverable service
- **inputs**: Reviewed revision/configuration, synthetic test target and deployment decision
- **outputs**: Build evidence, alerts, backup/restore and release identity
- **permissions**: Scoped automation credentials; no production action from a planning document
- **constraints**: Native harness/targets verified; hosted CI and hosting budget/topology remain unverified or deferred
- **risks**: False green tests, failed restore, unsupported costs or unavailable service
- **requirements**: RD-F00, RD-F25
- **decisionAuthority**: Execute authorized pipeline/runbook; cannot approve release/budget
- **verification**: Local real-PG16 gates first, same complete checks in activated GitHub CI before merge; target restore/load/cost evidence in later P18
- **unavailableResponse**: Continue independent local work after applicable local gates; missing safe PG target blocks DB execution, missing CI blocks merge, missing hosting readiness blocks release

## A26 / External advertiser / platform subscription customer

- **category**: external
- **status**: Deferred commercial perspective; no customer contract confirmed
- **projectRelationship**: Provider, affected party or advisory stakeholder
- **responsibilities**: Purchase agreed service/placement and obtain accurate records
- **goalsAndNeeds**: Transparent commercial terms separate from resident dues
- **inputs**: Actual plan/placement agreement and permitted business information
- **outputs**: Subscription/placement status and payment record
- **permissions**: Own contracted information only; no resident-data entitlement
- **constraints**: No price, billing/refund/tax contract or location targeting policy selected
- **risks**: Paid flag without valid payment, hidden advert or cross-purpose data use
- **requirements**: RD-F20, RD-F21, RD-F22, RD-F23
- **decisionAuthority**: Approves its actual contract, not neighborhood governance
- **verification**: Future quote-to-invoice/expiry/refund and disclosure tests
- **unavailableResponse**: Leave feature inactive; no guessed charging or targeting


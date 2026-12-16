# Gemini source review units

## GU001 | 1. Executive Decision

This independent review evaluates the BAiTI multi-tenant community management platform (projects/baiti/, revision ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df) against the preliminary Malay-language stakeholder draft for a "Hybrid Neighborhood App" (ST01–ST19) and the current Malaysian legal, regulatory, and vendor landscape as of October 2026.   

## GU002 | 1. Executive Decision

The central strategic decision is to retain and evolve the existing Spring Boot 3.3.5, Java 17, PostgreSQL 16 (Row-Level Security), and React 18 + TypeScript + Vite modular monolith while adapting the domain model into a Bounded Dual-Profile Platform capable of serving both Landed Residents' Associations (RAs / Persatuan Penduduk) and Stratified Properties (JMBs / MCs) via tenant-scoped capability flags. Rewriting the platform in Node.js or Python—which appear merely as parenthetical examples in the stakeholder draft (ST19)—is rejected. A stack rewrite would discard 55 compiled Java source files, 25 JPA entities, 24 Spring Data repositories, and 28 authored Flyway migrations (V1–V28), while forfeiting compile-time type safety across 26+ relational tables, exact-money BigDecimal arithmetic, and the three-layer tenant isolation design anchored by PostgreSQL FORCE ROW LEVEL SECURITY.   

## GU003 | 1. Executive Decision

However, accepting the stakeholder draft verbatim without architectural and legal filtering would expose the project, its two part-time collaborators (Faisal Hanafi as backend/architecture lead and Anep as frontend/product lead), and pilot RA committees (AJK) to severe statutory, financial, and operational liabilities. Consequently, this report establishes a four-tier product disposition across ST01–ST19 that separates immediate pilot value from high-liability mechanics.   

## GU004 | 1. Executive Decision

For the Core Pilot Release, BAiTI should retain platform administration (ST01) and adapt the property, residency, and role-based access control (RBAC) models to support landed street/lot addresses, dual committee-plus-resident capabilities, explicit address verification workflows (ST02, ST03), and a sanitized public announcement projection for unverified registrants (ST04). Financial operations should add scheduled monthly invoicing (ST05) paired with Direct-to-RA Merchant Gateway settlement via Billplz or toyyibPay FPX and DuitNow QR so that BAiTI never holds community funds, alongside opt-in WhatsApp Cloud API Utility arrears reminders with automatic payment/dispute suppression (ST06) and a PDPA-Redacted Financial Transparency Summary (ST07).   

## GU005 | 1. Executive Decision

For Bounded Community Commerce, BAiTI should implement zero-courier pickup (ST10), home-cooked food pre-order slots (ST11), the local service directory (ST12), and structured positive neighbor vouching (ST14) strictly as order-reservation and discovery workflows with direct buyer-to-seller payment. Every commercial listing must enforce mandatory seller identity disclosures and Bahasa Malaysia descriptions under the Consumer Protection (Electronic Trade Transactions) Regulations 2024 (CPETTR 2024) as well as food-handler and anti-typhoid attestations under the Food Hygiene Regulations 2009.   

## GU006 | 1. Executive Decision

For Experimental and Gated Safety Modules, the SOS Panic Broadcast (ST08) and QR Patrol Checkpoints (ST09) should be deferred out of the initial billing go-live into a dedicated safety pilot. ST08 must be re-architected away from live neighbor GPS tracking toward static lot-coordinate proximity filtered to explicitly opted-in responders, paired with a mandatory "Call 999 First" workflow. Similarly, ST09 must align with the Rukun Tetangga Act 2012 (Act 741) and the Rukun Tetangga (Amendment) Act 2026 (Act A1789) by requiring two-patroller shifts and GPS-radius verification to prevent static QR photo spoofing, while external 3–5 km business ads (ST18) should be deferred until multi-neighborhood density is achieved.   

## GU007 | 1. Executive Decision

Finally, regarding Restricted and Rejected High-Liability Mechanics, BAiTI must reject commercial or scheduled child-routing in the School Carpool Matchmaker (ST13), restricting it to a parent-to-parent introduction bulletin with zero child personal data stored in order to avoid unlicensed public service vehicle exposure under the Land Public Transport Act 2010 (Act 715) and child-safeguarding risks. Platform-aggregated payment facilitation (ST16) must likewise be rejected unless BAiTI registers with Bank Negara Malaysia (BNM) as a Merchant Acquirer under the Financial Services Act 2013.   

## GU008 | 2. Evidence Baseline and Reconstruction Boundary | 2.1 Epistemic Access Declaration and Authority Hierarchy

This independent review is conducted exclusively through supplied-file inspection of BAITI_CONTEXT_FOR_GEMINI.md and BAITI_SOURCE_APPENDIX.md, supplemented by verifiable external Malaysian statutory and vendor documentation. The reviewer does not have direct access to the local C:/Users/asbou/Desktop/Work/Development filesystem, the local Git object database, the Windows Docker Desktop engine, or any live PostgreSQL runtime. Every technical conclusion in this report distinguishes between static source observation, historical session records, planned blueprint intent, reasoned static concern, and unverified runtime behavior.   

## GU009 | 2. Evidence Baseline and Reconstruction Boundary | 2.1 Epistemic Access Declaration and Authority Hierarchy

Observed (Static Source & Build) | 178 project files inventoried (projects/baiti/); 55 main Java source files across 11 domain packages; 25 @Entity classes; 24 Spring Data JpaRepository interfaces; 28 Flyway SQL migrations (V1–V28) defining 26 relations plus RLS policies; 1 integration test class (HealthIT.java); offline mvn -o test-compile (including Spotless check) succeeded in 11.813 s under Maven 3.9.16 and Temurin JDK 21.0.11 targeting Java 17. | BAITI_CONTEXT_FOR_GEMINI.md §2, §5; BAITI_SOURCE_APPENDIX.md

[cite: 1, 2, 16]

## GU010 | 2. Evidence Baseline and Reconstruction Boundary | 2.1 Epistemic Access Declaration and Authority Hierarchy

Observed (Dirty Working Tree) | Pre-existing uncommitted state: deleted .gitmessage; modified CLAUDE.md, V18__complaint_updates.sql, 01_CURRENT_STATUS.md, ENGINEERING_HANDOVER_2026-07-08.md, and EXECUTION_PLAN_v1.md; untracked 2026-10-16_workspace_reorganization.md and FRONTEND_FOUNDATION_v1.md. | BAITI_CONTEXT_FOR_GEMINI.md §5

## GU011 | 2. Evidence Baseline and Reconstruction Boundary | 2.1 Epistemic Access Declaration and Authority Hierarchy

Historical (Session Provenance) | Project evolved from MyComunity (March–May 2026) to BAiTI (July 2026 blueprint, 9 docs + 19 packets P00–P18). Faisal ratified meeting/05_OUTCOME.md on 2026-07-07. P01 (467d574), P02 (794a641), P03 (4e7e257, 807e560, f82927c), and P04 (9e6e22d, 2b5cd7c) were authored between July and August 2026. Repository moved to projects/baiti on 2026-10-16. | 01_CURRENT_STATUS.md, 02_SESSION_HISTORY/*, meeting/05_OUTCOME.md

[cite: 1, 2, 16]

## GU012 | 2. Evidence Baseline and Reconstruction Boundary | 2.1 Epistemic Access Declaration and Authority Hierarchy

Planned (Unbuilt Architecture) | Zero controllers, zero business services, zero DTOs, zero OpenAPI outputs, zero CI workflows (.github/workflows/ absent), zero frontend code (frontend/ absent). Security core (P05: JWT filter, TenantContext, TenantAwareDataSource, @TenantId resolver, and G-RLS isolation tests I-1–I-9) is completely unimplemented. | BAITI_CONTEXT_FOR_GEMINI.md §5, §6, §9; PACKET_05–PACKET_18

[cite: 1, 2]

## GU013 | 2. Evidence Baseline and Reconstruction Boundary | 2.1 Epistemic Access Declaration and Authority Hierarchy

Unknown (Runtime & Commercial) | Because dockerDesktopLinuxEngine is unavailable on the host machine, no PostgreSQL container has booted, no Flyway migration (V1–V28) has been proven to apply cleanly, Hibernate ddl-auto: validate has never executed against a live schema, and it is unknown whether V1–V28 were ever applied to any external database. Anep's direct sign-off on FRONTEND_FOUNDATION_v1.md and the identity of the first paying RA/JMB pilot customer remain unknown. | BAITI_CONTEXT_FOR_GEMINI.md §1, §4, §5, §14

## GU014 | 2. Evidence Baseline and Reconstruction Boundary | 2.2 Verification of the Briefing: Omissions and Deeper Static Findings

Cross-examining the exact source files in BAITI_SOURCE_APPENDIX.md against the summary in BAITI_CONTEXT_FOR_GEMINI.md confirms that the briefing's file counts, commit history, and contradiction register (C01–C24) are highly accurate. However, rigorous line-by-line inspection of the Java entities, SQL migrations, and packet definitions reveals six material omissions or deeper static defects (CF-25 through CF-30) that were not fully surfaced in the briefing's narrative.   

## GU015 | 2. Evidence Baseline and Reconstruction Boundary | 2.2 Verification of the Briefing: Omissions and Deeper Static Findings

First, regarding Unauthored Mandatory Deliverables in Packets P03 and P04 (CF-25), while the briefing notes that mvn verify has not run because Docker is down, comparing PACKET_03_database_migrations.md and PACKET_04_entities_repositories.md against the 178-file manifest proves that the P03 and P04 sessions (2026-08-23 and 2026-08-24) skipped authoring the mandatory test and configuration files entirely. Specifically, PACKET_03 required creating backend/src/test/java/my/baiti/db/MigrationIT.java and removing flyway.fail-on-missing-locations: false from application.yml. Similarly, PACKET_04 required creating backend/src/test/java/my/baiti/arch/ArchitectureTest.java, common/AuditorAwareImpl.java, people/RolePermission.java, and 24 per-aggregate *RepositoryIT.java files, as well as making repository interfaces package-private where possible. None of those test classes exist in the repository, and application.yml still contains fail-on-missing-locations: false and info.app.packet: P02. Consequently, P03 and P04 are only partially authored rather than merely unverified at runtime.   

## GU016 | 2. Evidence Baseline and Reconstruction Boundary | 2.2 Verification of the Briefing: Omissions and Deeper Static Findings

Second, inspecting backend/src/main/java/my/baiti/community/Event.java uncovers a Read-Only JoinColumn Defect on Mandatory Actor Foreign Keys (CF-26, deepening C09). In Event.java, the creator association is mapped as @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "created_by", insertable = false, updatable = false) private User createdByUser;. Because insertable = false, calling event.setCreatedByUser(user) in a service has zero effect on generated SQL INSERT statements. Instead, the created_by column value is supplied exclusively by TenantAwareBaseEntity.createdBy via Spring Data's @CreatedBy auditing. Beyond failing while JpaConfig.auditorProvider() returns Optional.empty(), this mapping violates Engineering Decision ED-12 (EXECUTION_PLAN_v1.md §14), which stipulates that base audit columns (created_by and updated_by) are plain UUIDs without foreign keys whereas domain actor references must be explicit foreign keys. If a background job or privileged seeder creates an Event, V23__events.sql (created_by UUID NOT NULL REFERENCES users(id)) will reject the insert.   

## GU017 | 2. Evidence Baseline and Reconstruction Boundary | 2.2 Verification of the Briefing: Omissions and Deeper Static Findings

Third, inspecting Role.java against V6__roles_permissions.sql reveals that Unmapped Pivot Columns Guarantee a Runtime NOT NULL Failure (CF-27, deepening C04). PACKET_04 explicitly listed RolePermission.java in its required file manifest because V6__roles_permissions.sql defines tenant_id UUID NOT NULL REFERENCES tenants(id) alongside created_at and updated_at on the roles_permissions table. Instead, Role.java was authored with a bare @ManyToMany @JoinTable(name = "roles_permissions", joinColumns = @JoinColumn(name = "role_id"), inverseJoinColumns = @JoinColumn(name = "permission_id")). Hibernate's @TenantId discriminator on TenantAwareBaseEntity does not automatically inject tenant_id into implicit @ManyToMany join-table INSERT statements. Flushing a Role with permissions will generate INSERT INTO roles_permissions (role_id, permission_id) VALUES (?, ?), which PostgreSQL will reject immediately with a NOT NULL constraint violation on tenant_id even before Row-Level Security WITH CHECK is evaluated.   

## GU018 | 2. Evidence Baseline and Reconstruction Boundary | 2.2 Verification of the Briefing: Omissions and Deeper Static Findings

Fourth, Payment.java and ActivityLog.java Lack @Immutable, Creating a JPA Dirty-Checking Trap (CF-28). V28__enable_rls.sql revokes UPDATE, DELETE privileges on payments and activity_logs from baiti_app. However, both Payment.java and ActivityLog.java extend TenantAwareBaseEntity with public Lombok @Setter methods and @LastModifiedDate / @LastModifiedBy auditing listeners, and neither class is annotated with @org.hibernate.annotations.Immutable. Any accidental field modification on a managed Payment or ActivityLog instance within a @Transactional boundary will cause Hibernate dirty-checking to emit an UPDATE statement at flush time, crashing the transaction with a database permission error (SQLState 42501).   

## GU019 | 2. Evidence Baseline and Reconstruction Boundary | 2.2 Verification of the Briefing: Omissions and Deeper Static Findings

Fifth, Complaint.java Configures orphanRemoval = true in Conflict with ON DELETE RESTRICT (CF-29). Complaint.java declares @OneToMany(mappedBy = "complaint", cascade = CascadeType.ALL, orphanRemoval = true) private List<ComplaintUpdate> updates = new ArrayList<>();. However, 02_SYSTEM_ANALYSIS.md §4.4 defines complaint_updates as an immutable collaboration history, and V18__complaint_updates.sql enforces complaint_id UUID NOT NULL REFERENCES complaints(id) ON DELETE RESTRICT. Enabling orphanRemoval = true and CascadeType.REMOVE (via ALL) allows application code to silently delete history rows by mutating the Java collection and causes JPA complaint deletion to cascade-delete child updates, defeating the database's ON DELETE RESTRICT constraint.   

## GU020 | 2. Evidence Baseline and Reconstruction Boundary | 2.2 Verification of the Briefing: Omissions and Deeper Static Findings

Sixth, external verification exposes Outdated Infrastructure Pricing in the Blueprint (CF-30, deepening C21). 03_ARCHITECTURE.md §12 and EXECUTION_PLAN_v1.md §14 (ED-20) justify selecting Fly.io Singapore (D3) on an estimated monthly cost of US$5–$10/month including Managed Postgres. Current primary pricing from Fly.io as of October 2026 shows that Fly.io raised Machine RAM pricing from 5 to $6/GB/month on 1 October 2026, and Fly Managed Postgres Basic alone costs US$38.00/month plus $0.28/GB storage, putting a minimal 1GB–2GB Spring Boot app plus Managed Postgres on Fly.io at US$45.28–US52.50/month (~RM200–RM230/month).   

## GU021 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

The stakeholder draft proposes 18 functional and commercial bullets across four modules plus an architecture directive (ST01–ST19). The table below classifies each requirement, links it to the BAiTI baseline and Malaysian regulations, and defines its engineering impact, failure modes, and acceptance criteria.   

## GU022 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST01 | Super Admin manages system settings & registered neighborhoods (taman) | Retain & Complete (P05d) | Platform operator onboards, monitors, and suspends communities safely without cross-tenant data leakage. | V2__tenants.sql, V3__super_admins.sql, Tenant.java, SuperAdmin.java, 01_SRS.md FR-TEN-01..06

[cite: 2] | Implement /api/admin/** filter chain, privileged onboarding transaction, and community_type (RA_LANDED, STRATA, MIXED) + capability flags on tenants. | C05: FORCE ROW LEVEL SECURITY on tenants/super_admins blocks baiti_app and even baiti_migrator if policies are missing. | Pos: SuperAdmin creates taman-melawati atomically; 4 default roles seeded (201). Neg: Tenant Admin JWT calling /api/admin/tenants -> 403; mid-tx failure -> 0 rows (I-9). | Confirm whether SuperAdmin needs read-only support views into tenant metadata (still no impersonation per D-F3).

## GU023 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST02 | RA Admin (AJK) verifies addresses, manages finance, monitors security | Adapt | Empowers elected volunteer committee (Pengerusi, Bendahari, Setiausaha, AJK Keselamatan) to govern neighborhood without full-time office staff. | V5__roles.sql, V7__users.sql, 02_SYSTEM_ANALYSIS.md §8; Societies Act 1966 (ROS office bearers) | Replace single users.role_id (C14/ASM-5) with multi-role support or committee permission grants so an AJK is also a Resident of their own unit; add dual-control approval on expenses. | Single-role constraint forces AJK to maintain two separate email accounts (one for Admin, one for own house bills/SOS); Treasurer self-approving expenses. | Pos: User with RESIDENT + RA_COMMITTEE_ADMIN views own unit bill at /home and approves pending address verification at /console. Neg: AJK cannot approve own unit's address verification or own expense claim (403). | Confirm pilot RA's constitution (Perlembagaan) rules on committee quorum and Treasurer dual-signatory thresholds.

## GU024 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST03 | Verified Resident may pay dues, use SOS, and sell in Marketplace | Adapt & Add | Establishes high-trust neighborhood boundary while separating occupancy verification from voluntary RA fee liability. | V11__residents.sql, Resident.java, C14, C24; Au Kean Hoe [2015] 4 MLJ 204 | Add verification_status (UNVERIFIED, PENDING_REVIEW, VERIFIED, REJECTED, REVOKED) on residents + server-side status check on sensitive mutations to eliminate 15-min JWT lag (C24). | Relying solely on JWT claims allows a revoked/moved-out user to trigger SOS or post listings for up to 15 minutes (C24); conflating verified address with mandatory RA fee liability. | Pos: Verified resident creates marketplace listing (201) and views unit bills (200). Neg: Resident whose status is flipped to REVOKED is denied POST /api/sos/alerts (403) immediately, even with an unexpired 15-min JWT. | Define accepted proof of residency (redacted utility bill / tenancy agreement) and retention/deletion upon approval under PDPA.

## GU025 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST04 | Unverified Resident only views public neighborhood announcements | Adapt | Lowers onboarding friction: new residents sign up, select their taman, and see general updates while awaiting AJK verification. | V22__announcements.sql, Announcement.java (ALL/OWNERS/TENANTS), C13

[cite: 1, 2] | Expand Announcement.TargetAudience to include PUBLIC_UNVERIFIED (or explicit is_public_preview boolean) and create a dedicated projection stripping author PII and internal attachments. | C13: Exposing TargetAudience.ALL to unverified accounts leaks internal committee notices, AGM financials, or gate codes to arbitrary internet signups. | Pos: Unverified user calling GET /api/announcements receives only rows marked PUBLIC_UNVERIFIED with sanitized fields (200). Neg: Unverified user requesting an ALL or OWNERS announcement UUID -> 404; calling /api/bills -> 403. | Confirm how a new user discovers their community slug (invite link/QR from AJK vs public directory search).

## GU026 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST05 | Auto-invoicing every 1st of month; DuitNow QR & FPX payments | Adapt & Add | Eliminates manual monthly bill entry and screenshot-based payment reconciliation for volunteer Treasurers. | V14__bills.sql, V15__payments.sql, Bill.java, Payment.java, PACKET_10, PACKET_17, C17

[cite: 1, 2] | Add MonthlyBillingJob (00:05 Asia/Kuala_Lumpur on 1st) generating bills only for units with active fee_enrollment_status; add finance.gateway (payment_intents, gateway_webhook_events) integrating Billplz/toyyibPay. | Duplicate bills on job retry; double-crediting on concurrent webhook delivery; billing non-member homeowners in a voluntary RA (Au Kean Hoe / Lim Keng Jit). | Pos: Re-running MonthlyBillingJob for 2026-11-01 is idempotent (zero duplicates via uq_bills_unit_month_type). Valid signed webhook transitions bill to PAID and inserts payments row. Neg: Replay of identical webhook event ID -> 200 OK no-op; tampered HMAC -> 401. | Confirm gateway provider (Billplz vs toyyibPay) and verify that the pilot RA holds an active ROS Certificate and official bank account.

## GU027 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST06 | Periodic friendly WhatsApp reminders to reduce fee arrears | Adapt (Opt-In Cloud API Only) | Leverages Malaysia's dominant messaging channel (~96% open rate) to nudge overdue payments without manual Treasurer chasing. | V26__notifications.sql, PACKET_17 (NotificationChannel SPI), C19; Meta Oct 2026 Pricing; PDPA 2010/2024 | Implement WhatsAppCloudApiChannel under NotificationChannel SPI using Meta Utility templates (RM0.0564/msg); add notification_preferences (opt-in/out) and notification_deliveries log. | Using unofficial WhatsApp Web scrapers causes number bans; sending reminders after manual or gateway payment; sending to disputed/cancelled bills; unconsented messaging violating PDPA. | Pos: Overdue bill with whatsapp_opt_in=true and status=OVERDUE dispatches 1 Utility template on Day +3 and Day +14. Neg: Bill paid at 08:59 or marked DISPUTED suppresses the 09:00 scheduled reminder completely. | Decide whether BAiTI uses a single platform WABA number (RM0.0564/msg rebilled to RA) or per-RA WABA numbers.

## GU028 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST07 | Transparency Ledger: real-time account balance & expense receipts | Adapt (Redacted Summary + Expense Ledger) | Builds resident trust in the AJK, directly increasing voluntary RA fee collection rates. | V14__bills.sql, V15__payments.sql, C18; Societies Act 1966 s.14(1); PDPA 2010/2024 | Add community_funds, fund_expenses (category, vendor name, amount, approved_by, redacted receipt key), and a computed/reconciled summary endpoint for Verified Residents. | "Real-time bank balance" promised without bank API feed drifts from actual bank statement; publishing unredacted receipts exposes vendor IC/bank numbers or shames individual defaulters (PDPA breach). | Pos: Verified Resident views monthly fund inflow (aggregate collections), outflow by category (e.g., Security, Landscaping), closing balance, and redacted vendor invoices. Neg: Resident cannot see which specific neighbor unit is in arrears (403/404). | Confirm redaction workflow (AJK uploads redacted PDF/image vs server-side metadata display) and opening balance attestation.

## GU029 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST08 | SOS / Neighborhood Panic Button to 10 nearest neighbors & Safety AJK | Defer & Re-Architect (Pilot Gate) | Provides rapid community awareness during break-ins, fires, or medical emergencies in guardless neighborhoods. | Absent in baseline; C19; PDPA 2010/2024 (location privacy); Liability / MERS 999 | Reject continuous live GPS tracking of neighbors. Compute proximity using static verified unit coordinates (units.latitude/longitude) restricted to explicitly opted-in "Responder" residents + Safety AJK. Add sos_incidents & sos_acknowledgements. | False alarms causing panic; stale/unacknowledged alerts; residents assuming SOS replaces calling 999 Police/Ambulance; exposing victim's emergency to unvetted users. | Pos: Verified Resident holds SOS button for 5s (or selects DRILL_MODE), triggering high-priority alert to Safety AJK + up to 10 nearest opted-in responders, while displaying a prominent Call 999 action. Neg: Unverified resident or resident on cooldown cannot trigger SOS (403/429). | Requires stakeholder sign-off on legal liability disclaimer, responder opt-in minimum (≥10 responders in pilot taman), and push/SMS delivery SLA.

## GU030 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST09 | Rukun Tetangga Patrol Reports via QR scan at selected lamp posts | Defer & Adapt (Optional Capability) | Digitizes volunteer night patrol attendance and incident logging for neighborhoods with active patrol teams. | V24/V25 (visitor QR is distinct); C16; Rukun Tetangga Act 2012 (Act 741) s.15–25 & Amendment Act 2026 (Act A1789)

[cite: 1, 10, 11, 28] | Add patrol_checkpoints (lamp-post ID, lat/lng, HMAC-signed QR token), patrol_shifts (enforcing ≥2 patrollers per Act 741 s.18(2)), and patrol_scans (requiring client GPS within 
≤
50
 m
≤50 m of lamp post). | Patroller photographs QR code and scans it from home; informal RA patrol impersonating statutory SRS officers (offence under Act 741 s.26: RM2,000 fine / 1 yr jail). | Pos: Authorized patroller scans lamp-post QR while device GPS is within 50m during an active 2-person shift (201). Neg: Scan submitted from 500m away or outside active shift window is flagged PROXIMITY_FAILED / rejected (422). | Verify whether pilot community is a gazetted KRT/SRS under JPNIN or an informal RA patrol, and obtain PBT/TNB consent before affixing physical QR plates.

## GU031 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST10 | Zero-Courier Micro-Marketplace: porch pickup or guard post pickup | Adapt (Order Directory, No Escrow) | Enables hyper-local buying/selling among verified neighbors without 30% delivery platform commissions. | Absent in baseline; C16, C20; CPETTR 2024 (KPDN seller disclosure rules) | Add marketplace_sellers (requiring CPETTR disclosures), marketplace_listings, and marketplace_orders (pickup_mode: SELLER_PORCH or COMMUNITY_HUB / GUARD_POST enabled per tenant profile). | Publishing seller's exact house number on public browse listings creates stalking/security risk; guardless taman showing "Guard Post" pickup option (C16). | Pos: In a guardless RA, only SELLER_PORCH and configured COMMUNITY_HUB pickup modes appear; exact house number is revealed only after seller confirms order. Neg: Unverified resident attempting to create a listing -> 403. | Confirm dispute/no-show policy (platform is strictly a facilitator; no custody of goods at guardhouse unless management explicitly enables it).

## GU032 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST11 | Home-Cooked Food Pre-Orders with time slots and stock caps | Adapt (Slot Reservation + MOH Attestation) | Helps home cooks (peniaga makanan rumah) batch-prepare meals to eliminate food waste and earn supplemental income. | Absent in baseline; Food Act 1983 & Food Hygiene Regulations 2009 Reg. 30 & 31(1) | Add preorder_windows (order_cutoff_at, pickup_start_at, pickup_end_at, max_quantity, reserved_quantity) with atomic DB decrement (UPDATE ... WHERE reserved_quantity + :qty <= max_quantity). Require food-handler & typhoid attestation for FOOD category. | Race condition overselling limited home-cooked portions; food poisoning liability if uncertified sellers operate without MOH Kursus Pengendali Makanan and typhoid vaccine (Reg. 30/31: RM10k fine / 2 yrs jail). | Pos: Concurrent pre-orders for the last 2 portions of Nasi Lemak before cutoff result in 1 success (201) and 1 409 SLOT_SOLD_OUT. Neg: Seller attempting to publish a FOOD listing without uploading/attesting valid Reg. 30/31 details -> 422. | Confirm whether payment is direct DuitNow QR to seller upon order confirmation (recommended) to avoid platform refund accounting.

## GU033 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST12 | Local Service Directory (plumbers, lawn care, tuition, babysitters) | Add (Classified Directory Only) | Connects residents with trusted local tradespeople and tutors recommended within the neighborhood. | Absent in baseline; Child Care Centre Act 1984 (Act 308) (for babysitters) | Add service_listings (category, provider details, operating hours, contact WhatsApp link, verified resident sponsor). No in-app booking calendar or fee escrow in v1.0. | Unvetted external contractors entering the neighborhood; unregistered childcare providers operating illegally. | Pos: Verified Resident browses active plumbers and clicks to message via WhatsApp (200). Neg: Listing for BABYSITTING requires explicit disclaimer and Verified Resident identity; external unverified user cannot self-list (403). | Decide whether only Verified Residents can list services or if AJK can curate external neighborhood tradespeople.

## GU034 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST13 | School Carpool Matchmaker for parents sending children to same school | Reject Commercial/Child-Routing; Adapt as Parent Bulletin | Helps parents discover neighbors commuting to the same school to arrange private, mutual carpools. | V12__family_members.sql (FamilyMember.java); Land Public Transport Act 2010 (Act 715); Child Act 2001; PDPA 2024 | Never expose family_members child records, names, ages, or pickup times. Create a minimal carpool_interest_posts table storing only: Parent Resident ID, School Name (from curated list), General Direction/Session (Morning/Afternoon), and Mutual-Arrangement Declaration. | Storing/matching child schedules and routes creates catastrophic child-safeguarding liability; paid transport without an APAD school van/bus permit violates Act 715. | Pos: Verified Resident posts "Looking for parent commuting to SK Taman Melawati (Morning session)" with zero child PII (201). Neg: Payload containing fare/price fields or linking family_members IDs is rejected by schema/DTO validation (400). | Requires explicit legal sign-off before even the bulletin board is enabled in production.

## GU035 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST14 | Vouched by Neighbor: reputation based on neighbor verification, not public ratings | Adapt (Structured Positive Endorsements) | Replaces toxic 1-to-5 star review wars with constructive trust signals from real, verified neighbors. | Absent in baseline; Malaysian defamation law (Defamation Act 1957) | Add neighbor_vouches constrained to structured positive attributes (e.g., PUNCTUAL, GOOD_QUALITY, TRUSTWORTHY_NEIGHBOR), 1 vouch per (voucher_unit_id, target_listing_id) (preventing same-household astroturfing), plus private "Report to AJK" for misconduct. | Open-text negative reviews between next-door neighbors trigger intense personal feuds, AJK mediation burnout, and defamation suits; family members in the same house spamming self-vouches. | Pos: Verified Resident from Unit A vouches for Seller in Unit B after a completed pre-order (201). Neg: Resident from Unit B (same unit as Seller) attempting to vouch -> 409 SELF_UNIT_VOUCH_FORBIDDEN. | Confirm whether vouches require a completed in-app order (ORDER_VERIFIED) or any Verified Resident in the same taman.

## GU036 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST15 | Affordable Monthly SaaS Subscription charged to RA | Add (Tiered B2B SaaS Billing) | Provides predictable recurring revenue to sustain hosting, maintenance, and customer support. | V2__tenants.sql, 03_ARCHITECTURE.md §14 (tenants.plan); competitor benchmarks | Add subscription_plan, subscription_status (TRIAL, ACTIVE, PAST_DUE, SUSPENDED), and billing_cycle_end on tenants. Implement soft-degradation (grace period: read-only finance/SOS stay up; marketplace/new bills paused) before full SUSPENDED. | Hard-locking an entire neighborhood out of SOS, gate access, or financial records on Day 1 of an overdue RM100 SaaS invoice when the RA committee just changed hands at an AGM. | Pos: Tenant in PAST_DUE (Day 1–30 grace) shows banner to AJK while allowing residents to view bills and receipts. Neg: After 30-day grace + SuperAdmin confirmation, status transitions to SUSPENDED (FR-TEN-06). | Validate price willingness with pilot RA (recommended: RM99–RM199/mo flat for Guardless RA, vs RM500+/mo condo incumbents).

## GU037 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST16 | Small Gateway / Transaction Fee on dues or marketplace orders | Adapt (Direct Gateway Pass-Through; Reject Marketplace Escrow) | Covers payment processing costs (FPX RM0.75–RM1.25) without eroding BAiTI's SaaS margin. | 04_DATABASE_DESIGN.md §4.5; BNM Merchant Acquiring Services PD (Financial Services Act 2013) | For RA Dues: use gateway's native split/collection fee or transparent line item (bill_amount + gateway_fee) settled directly by the licensed acquirer (Billplz/Curlec). For Marketplace: zero platform transaction fee in v1.0 (direct P2P payment). | Collecting marketplace buyer funds into BAiTI's bank account and disbursing to sellers constitutes unlicensed Merchant Acquiring / Payment Facilitation under FSA 2013, triggering BNM enforcement. | Pos: Bill payment displays exact breakdown (Dues: RM50.00, FPX Gateway Fee: RM1.25, Total: RM51.25) reconciled in separate ledger columns so amount_paid toward the bill equals RM50.00. Neg: Overpayment or mismatch rejected (409). | Verify whether the pilot RA absorbs the RM1.00–RM1.25 FPX fee or passes it to the paying resident (must be approved at RA AGM).

## GU038 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST17 | Paid Promoted / Pinned Posts for local sellers on noticeboard | Adapt (Segregated Sponsored Slot, Never Above Official Comms) | Monetizes high-intent local marketplace traffic for active home sellers. | V22__announcements.sql, C13; CPETTR 2024

[cite: 1, 2, 9] | Keep announcements strictly for official RA/JMB governance. Implement pinned promotions as a promoted_until TIMESTAMPTZ attribute on marketplace_listings (max 2 pinned slots at top of Marketplace feed, explicitly badged DITAJA / SPONSORED). | Allowing paid commercial posts to pin at the top of the official announcements board buries urgent water disruption, security, or AGM notices, destroying resident trust. | Pos: Active promoted listing renders in the Marketplace Sponsored carousel with DITAJA badge until promoted_until expires. Neg: Promoted listing never appears in GET /api/announcements (200). | Define who collects the RM5–RM20 pin fee (BAiTI platform revenue vs revenue-share with the RA treasury).

## GU039 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST18 | External Business Ads within 3–5 km (workshops, clinics, grocers) | Defer (Phase 4 / Post-Scale) | Generates high-margin local B2B ad revenue once multiple adjacent taman are onboarded. | Absent in baseline; PDPA 2010/2024 (no resident PII shared with advertisers) | Defer implementation until 
≥
5
≥5 active communities exist. Design schema concept (external_campaigns, geofenced by tenant centroid distance 
≤
5
 km
≤5 km, requiring AJK opt-in/veto per community). | Building a self-serve ad network, radius matcher, and ad-billing portal for 1 pilot community wastes scarce part-time engineering capacity (CON-3) for zero revenue; unvetted ads (e.g., unlicensed moneylenders/Ah Long) ruin brand reputation. | Pos (When built): SuperAdmin creates verified clinic ad within 3km of taman-melawati; AJK approves; renders in dedicated Nearby Services card with zero resident data leaked to advertiser. Neg: Unapproved category blocked. | Defer until pilot validation confirms resident MAU and AJK willingness to allow external ads.

## GU040 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19)

ST19 | System Architecture: suitable tech stack & 3rd-party integrations (Billplz/FPX, SMS/WhatsApp) | Retain Stack; Add Bounded Integrations | Preserves 4+ months of architectural blueprint and 55 compiled Java classes while adding high-value Malaysian integrations. | 03_ARCHITECTURE.md, pom.xml, meeting/02_STACK_RATIONALE.md, meeting/05_OUTCOME.md

[cite: 1, 2] | Retain Spring Boot 3.3.5 / Java 17 / PostgreSQL 16 (RLS) / React 18 + TS + Vite. Integrate Billplz (or toyyibPay) via webhook/REST, Meta WhatsApp Cloud API via NotificationChannel SPI, and Cloudflare R2 via StorageService. | Rewriting in Node.js/Python re-introduces float-money bugs, loses Hibernate @TenantId + dual-role RLS enforcement, and resets project to zero code. | Pos: mvn verify passes HealthIT, MigrationIT, TenantIsolationIT (I-1–I-9), and gateway/WhatsApp contract tests on existing Spring Boot stack. Neg: Cross-tenant query returns 404 (0 rows at RLS layer). | Resolve local Docker Desktop daemon issue on dev machine to execute HealthIT and MigrationIT immediately.

## GU041 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19) | 3.1 Analytical Justification of Key Requirement Improvements

The dispositions in the requirement matrix transform the stakeholder's preliminary concept from a legally vulnerable feature wish-list into an institutional-grade product specification. The most consequential refinement is decoupling address verification (ST02 and ST03) from mandatory fee billing (ST05). In the raw stakeholder draft, becoming a "Verified Resident" automatically places the user into the monthly invoicing and arrears-reminder loop. Under Malaysian law, while a strata JMB or MC possesses statutory compulsion under Sections 25 and 52 of the Strata Management Act 2013 to bill every parcel owner in proportion to allocated share units, a landed RA registered under the Societies Act 1966 operates on voluntary membership and consensual participation, as affirmed by the Federal Court in Au Kean Hoe v Persatuan Penduduk D'Villa Equestrian [2015] 4 MLJ 204 and the Court of Appeal in Lim Keng Jit v MBPJ [2023]. By separating verification_status (proving physical occupancy to unlock community announcements, marketplace access, and safety alerts) from fee_enrollment_status (contractual enrollment in the monthly security or maintenance contribution scheme), BAiTI achieves complete neighborhood onboarding without unlawfully invoicing non-consenting homeowners.   

## GU042 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19) | 3.1 Analytical Justification of Key Requirement Improvements

Equally critical is protecting official governance channels from commercial clutter across ST04, ST17, and ST18. The preliminary draft conflates official neighborhood noticeboards (papan kenyataan) with paid commercial pinned posts (ST17) and exposes general announcements to unverified signups (ST04). Separating Announcement.TargetAudience.PUBLIC_UNVERIFIED from ALL (which remains restricted to verified residents) prevents outsiders from harvesting Annual General Meeting (AGM) financial PDFs or gate security notices (C13). Likewise, confining paid pinned promotions (ST17) to the Marketplace feed with a mandatory DITAJA / SPONSORED label ensures that official RA safety and utility alerts are never subordinated to commercial advertising.   

## GU043 | 3. Complete Stakeholder Requirement Matrix (ST01–ST19) | 3.1 Analytical Justification of Key Requirement Improvements

Finally, the proposed modifications de-risk life-safety (ST08), volunteer patrols (ST09), and child safeguarding (ST13). Broadcasting live smartphone GPS coordinates to 10 random neighbors (ST08) or matching school children into carpools (ST13) creates severe personal liability under the Personal Data Protection (Amendment) Act 2024, the Child Act 2001, and the Land Public Transport Act 2010. Replacing live GPS tracking with static lot-coordinate lookup restricted to pre-consented neighborhood responders, and reducing carpooling to a zero-child-PII parent bulletin board, delivers the intended community utility while eliminating statutory and privacy exposure.   

## GU044 | 4. Contradictions, Static Defects, and Technical Findings

To establish a verifiable engineering baseline before any new feature work begins, every contradiction in the briefing (C01–C24) and the newly discovered static code defects (CF-25–CF-30) are mapped below to their exact source locations and concrete verification remedies.   

## GU045 | 4. Contradictions, Static Defects, and Technical Findings

C01 | Doc/State Drift | README.md, CLAUDE.md, CURRENT_MODULE_STATE.md, 01_CURRENT_STATUS.md

[cite: 1, 2] | README.md and CLAUDE.md claim "pre-code, next packet: P02", while 01_CURRENT_STATUS.md has mixed July/August sections claiming P03/P04 are complete. | Consolidate status into a single dated Truth Table in 01_CURRENT_STATUS.md and CURRENT_MODULE_STATE.md reflecting: P02/P03/P04 statically authored and compile-verified, runtime DoD (HealthIT, MigrationIT, *RepositoryIT, ArchitectureTest) pending Docker and missing test files. Update CLAUDE.md and README.md headers.

## GU046 | 4. Contradictions, Static Defects, and Technical Findings

C02 | Archive Protocol | docs/ai-context/README.md §On Session Start step 5 | Protocol mandates reading 08_DOC_ALIGNMENT/deviation_register.md, which does not exist (docs_vs_code_alignment.md and documentation_inventory.md exist instead). | Update docs/ai-context/README.md step 5 to point to docs/blueprint/04_DATABASE_DESIGN.md §9 (the authoritative PDF Deviation Register) and 08_DOC_ALIGNMENT/docs_vs_code_alignment.md.

## GU047 | 4. Contradictions, Static Defects, and Technical Findings

C03 | Schema Arithmetic | 00_PROJECT_SOURCE_OF_TRUTH.md, 00_REPOSITORY_INVENTORY.md §3.1, 04_DATABASE_DESIGN.md §2 | Legacy docs state "22 PDF tables / 23 total", whereas the PDF has 23 boxes, SQL has 26 CREATE TABLE files (V2–V27), and Java has 25 @Entity classes. | Treat 26 SQL relations (23 PDF tables + tenants + super_admins + refresh_tokens) as canonical. Author RolePermission.java (making 26 @Entity classes) to resolve both C03 and C04.

## GU048 | 4. Contradictions, Static Defects, and Technical Findings

C04 & CF-27 | JPA / RLS Pivot Failure | Role.java lines 38–43; V6__roles_permissions.sql lines 2–11; V28__enable_rls.sql lines 21–26 | Role.java uses @ManyToMany @JoinTable(name = "roles_permissions") joining only role_id and permission_id, but V6 requires tenant_id UUID NOT NULL with no default, and V28 enforces FORCE ROW LEVEL SECURITY with WITH CHECK on tenant_id. | Replace @ManyToMany in Role.java with an explicit RolePermission.java entity (@Table(name = "roles_permissions")) extending a tenant-aware composite-key base (with @TenantId UUID tenantId, createdAt, updatedAt), as originally intended in PACKET_04. Prove with RoleRepositoryIT under active RLS.

## GU049 | 4. Contradictions, Static Defects, and Technical Findings

C05 | Privileged RLS Deadlock | 03_ARCHITECTURE.md §6.5; V2__tenants.sql; V3__super_admins.sql; V28__enable_rls.sql lines 177–190 | V28 runs ALTER TABLE tenants FORCE ROW LEVEL SECURITY (with only a self-SELECT policy on app.current_tenant) and ALTER TABLE super_admins FORCE ROW LEVEL SECURITY (with zero policies). Because FORCE binds even the table owner (baiti_migrator), queries against super_admins and INSERT/UPDATE on tenants will fail with 0 rows / policy violation even on @UsesPrivilegedDataSource! | In a forward migration V29__fix_platform_rls_and_actors.sql, either: (a) ALTER TABLE tenants NO FORCE ROW LEVEL SECURITY; ALTER TABLE super_admins NO FORCE ROW LEVEL SECURITY; (since baiti_app is non-owner NOBYPASSRLS, ENABLE ROW LEVEL SECURITY without FORCE still 100% blocks baiti_app while allowing owner baiti_migrator on the privileged admin datasource to manage tenants and super_admins), OR (b) add explicit TO baiti_migrator USING (true) WITH CHECK (true) policies on platform tables. Add positive test in SuperAdminAuthIT and I-9.

## GU050 | 4. Contradictions, Static Defects, and Technical Findings

C06 | GUC Reset / Empty String Cast | V28__enable_rls.sql (current_setting('app.current_tenant', true)::uuid); 03_ARCHITECTURE.md §6.3 | In PostgreSQL, set_config('app.current_tenant', '', false) sets the GUC to an empty string '', not NULL. Evaluating ''::uuid throws ERROR: invalid input syntax for type uuid: "" (22P02) instead of returning 0 rows! Even RESET app.current_tenant can leave '' if default is empty. | In V29, update the RLS policy expression (or wrap in a stable IMMUTABLE/STABLE helper function app_current_tenant_id()) using NULLIF(current_setting('app.current_tenant', true), '')::uuid. In TenantAwareDataSource, execute RESET app.current_tenant on return, and if close() or RESET throws SQLException, evict (hikariProxyConnection.evict()) the physical connection from the pool so a dirty connection can never be reused.

## GU051 | 4. Contradictions, Static Defects, and Technical Findings

C07 | Cross-Tenant FK Integrity | V7–V26 single-column FKs (REFERENCES units(id)); 04_DATABASE_DESIGN.md §7 | Standard FKs (unit_id REFERENCES units(id)) only check global UUID existence; if baiti_migrator or a bug inserts a row, a single-column FK does not enforce that parent.tenant_id = child.tenant_id at the constraint level. | While V28 RLS USING + WITH CHECK prevents baiti_app from seeing or referencing foreign-tenant rows during JPA lookups (I-3), add composite unique constraints (tenant_id, id) on core parent tables (units, residents, bills, users) and composite FKs (tenant_id, unit_id) REFERENCES units(tenant_id, id) on high-risk financial/safety tables in V29, plus service-layer lookup validation.

## GU052 | 4. Contradictions, Static Defects, and Technical Findings

C08 | Dirty V18 Actor Column | V18__complaint_updates.sql line 6; ComplaintUpdate.java line 26; 04_DATABASE_DESIGN.md §4.6 | Committed V18 had duplicate column updated_by (actor FK + base audit column, which is invalid SQL 42701!). The local working tree fixed V18 to user_id UUID NOT NULL REFERENCES users(id) matching ComplaintUpdate.java. | Preserve the local working-tree edit to V18__complaint_updates.sql! Because committed V18 contained duplicate updated_by columns in the same CREATE TABLE statement, it was syntactically impossible for committed V18 to have ever succeeded in PostgreSQL. Once local Docker is verified to have no applied V18 ledger, commit the working-tree V18 fix and update 04_DATABASE_DESIGN.md §4.6 to document user_id.

## GU053 | 4. Contradictions, Static Defects, and Technical Findings

C09 & CF-26 | Event Creator & Empty Auditor | Event.java lines 38–40; V23__events.sql line 9; JpaConfig.java lines 15–18 | V23 has created_by UUID NOT NULL REFERENCES users(id) (no separate domain column), Event.java maps createdByUser as insertable=false, updatable=false, and JpaConfig returns Optional.empty(). | In V29, add created_by_user_id UUID NOT NULL REFERENCES users(id) to events (and drop the FK constraint from base audit created_by, making created_by nullable plain UUID per ED-12). Update Event.java to map created_by_user_id normally (insertable=true). Wire AuditorAwareImpl in P05.

## GU054 | 4. Contradictions, Static Defects, and Technical Findings

C10 | ActivityLog INET vs String | ActivityLog.java line 32; V27__activity_logs.sql line 8 | V27 defines ip_address INET NULL, while ActivityLog.java maps @Column(name = "ip_address") private String ipAddress; without @JdbcTypeCode(SqlTypes.INET). | Under Hibernate 6 + pgjdbc with ddl-auto: validate, mapping String to PostgreSQL inet fails schema validation or PreparedStatement.setString() (ERROR: column "ip_address" is of type inet but expression is of type character varying). Either annotate ActivityLog.ipAddress with @JdbcTypeCode(SqlTypes.INET) (using InetAddress or Hibernate 6 SqlTypes.INET string conversion) or alter ip_address to TEXT in V29. Prove in ActivityLogRepositoryIT.

## GU055 | 4. Contradictions, Static Defects, and Technical Findings

C11 | Async Audit vs Financial/Safety Durability | 01_SRS.md FR-AUD-03; 03_ARCHITECTURE.md §10 | FR-AUD-03 allows async audit/notification failures to be logged and dropped. For gateway webhooks, WhatsApp arrears reminders, and SOS alerts, silent loss is unacceptable. | Introduce a transactional_outbox table (V29) written inside the same @Transactional boundary as financial, verification, and SOS state transitions (activating the outbox escalation rule already pre-authorized in 03_ARCHITECTURE.md §10 and ED-15).

## GU056 | 4. Contradictions, Static Defects, and Technical Findings

C12 | Positive-Only Payments vs Reversals | V15__payments.sql (CHECK (amount_paid > 0)); V28 (REVOKE UPDATE, DELETE); 02_SYSTEM_ANALYSIS.md §4.3 | Docs state corrections are "compensating entries", but payments forbids negative numbers (amount_paid > 0) and has no entry_type (CREDIT/DEBIT) or reverses_payment_id column. | Add payment_adjustments table (or add entry_type TEXT NOT NULL DEFAULT 'PAYMENT' CHECK (entry_type IN ('PAYMENT', 'REVERSAL', 'REFUND', 'CREDIT_NOTE')) and reference_payment_id UUID NULL REFERENCES payments(id) on payments while keeping amount_paid > 0 and subtracting REVERSAL/REFUND in balance calculation).

## GU057 | 4. Contradictions, Static Defects, and Technical Findings

C13 | Public vs Resident Announcements | V22__announcements.sql (CHECK (target_audience IN ('ALL', 'OWNERS', 'TENANTS'))); ST04

[cite: 1, 2] | ALL means all verified residents (OWNER + TENANT), not unverified signups (ST04). | Expand target_audience CHECK constraint in V29 to ('PUBLIC_UNVERIFIED', 'ALL', 'OWNERS', 'TENANTS'). Unverified callers can query only PUBLIC_UNVERIFIED.

## GU058 | 4. Contradictions, Static Defects, and Technical Findings

C14 | Single-Role & Verification Gap | V7__users.sql (role_id); V11__residents.sql (ACTIVE/MOVED_OUT); ST02, ST03

[cite: 1, 2] | A resident cannot hold both RESIDENT and RA_ADMIN roles simultaneously under users.role_id (unless permissions are merged), and residents has no address-verification state machine. | Execute the ASM-5 escape path in V29: add users_roles pivot table so an AJK member holds both RESIDENT (own-unit scope) and COMMITTEE_ADMIN (community management scope). Add verification_status (UNVERIFIED, PENDING_REVIEW, VERIFIED, REJECTED, REVOKED) to residents.

## GU059 | 4. Contradictions, Static Defects, and Technical Findings

C15 | Landed RA vs Mandatory Block->Unit | V9__blocks.sql, V10__units.sql (block_id NOT NULL); ST01–ST09

[cite: 1, 2] | Every unit requires a block_id, and there are no street, postcode, or coordinate columns for landed houses. | Keep block_id NOT NULL to preserve V9/V10 compatibility, but add block_kind TEXT NOT NULL DEFAULT 'BUILDING_BLOCK' CHECK (block_kind IN ('BUILDING_BLOCK', 'STREET_LORONG', 'PHASE_ZONE')) on blocks, and add nullable street_address, lot_no, latitude NUMERIC(9,6), longitude NUMERIC(9,6) on units in V29. In RA UI, label blocks as Jalan / Fasa (Street / Phase) and units as No. Rumah / Lot.

## GU060 | 4. Contradictions, Static Defects, and Technical Findings

C16 | Guardless RA vs Guard Post UI/Pickup | FRONTEND_FOUNDATION_v1.md §4.4 (/gate); ST02 (Guardless) vs ST10 (Pos Pengawal) | Draft heading says "Guardless Focus" (ST02) while ST10 offers pickup at pos pengawal (guard post) and baseline includes a Guard surface. | Parameterize community capabilities via tenants.has_guardhouse BOOLEAN NOT NULL DEFAULT false and community_pickup_points table. When has_guardhouse = false, hide /gate surface and GUARD_POST pickup option, offering SELLER_PORCH and designated COMMUNITY_HUB (e.g., Surau / Balai Raya gazebo) instead.

## GU061 | 4. Contradictions, Static Defects, and Technical Findings

C17 | Manual Finance vs Auto-Billing & Gateway | 01_SRS.md FR-FIN-01..08 (ASM-4); ST05, ST16

[cite: 1, 2] | Baseline defers gateways (FR-FIN-08 = Could) and scheduled jobs (P17 = v1.x), whereas stakeholder draft makes 1st-of-month auto-billing and FPX/DuitNow QR core to the RA value proposition. | Promote MonthlyBillingJob, OverdueBillsJob, and Direct-Merchant Gateway integration (Billplz/toyyibPay) into the Stage 3 Core Pilot Release immediately after P08–P10 manual finance foundation is proven.

## GU062 | 4. Contradictions, Static Defects, and Technical Findings

C18 | Receipts Model vs Real-Time Transparency | V14__bills.sql, V15__payments.sql; ST07

[cite: 1, 2] | bills and payments only track resident inflows; there is no table for RA bank balances, opening balances, or operational expenses (security vendor, grass cutting, TNB). | Add community_funds and fund_expenses tables in V29 with dual-committee approval workflow and redacted receipt storage to power the Resident Transparency Dashboard (ST07).

## GU063 | 4. Contradictions, Static Defects, and Technical Findings

C19 | Deferred Notifications vs Early Comms/SOS | PACKET_15, PACKET_17; ST04, ST06, ST08

[cite: 1, 2] | Baseline puts announcements (P15) and notification channels (P17) in v1.x after go-live (P18), whereas the RA pilot requires public announcements (ST04) at onboarding and WhatsApp reminders (ST06) with billing. | Re-sequence P15 (Announcements with PUBLIC_UNVERIFIED) into Stage 2 alongside Residency Verification, and P17 (NotificationChannel SPI + WhatsApp Utility integration) into Stage 3 alongside Finance. Keep ST08 (SOS) gated in Stage 4.

## GU064 | 4. Contradictions, Static Defects, and Technical Findings

C20 | EN-Only & No Commerce vs BM & CPETTR | meeting/05_OUTCOME.md (D5 EN-only); ST01–ST18; CPETTR 2024

[cite: 1, 2, 9] | Baseline ships English (en.json) only with BM deferred, while the stakeholder draft is in Malay, RAs operate predominantly in Bahasa Malaysia, and CPETTR 2024 legally mandates Bahasa Malaysia for online marketplace product titles/descriptions. | Ship bilingual ms.json (Bahasa Malaysia) + en.json from Day 1 of P07 (trivial cost since react-i18next and no-literal-strings ESLint rules are already in P07 scope). Enforce BM description fields and CPETTR seller disclosures in Marketplace forms.

## GU065 | 4. Contradictions, Static Defects, and Technical Findings

C21 & CF-30 | Scale & Cloud Cost Contradictions | 01_SRS.md NFR-PERF-01 (20k units) vs 04_DATABASE_DESIGN.md §8 (100k units); 03_ARCHITECTURE.md §12 ($5–$10/mo) | Scale targets differ by 5x, and Fly.io Managed Postgres actually costs $38/mo base (total ~$45–$53/mo), exceeding the $5–$10/mo blueprint estimate and the historical RM30/mo workspace ceiling. | Standardize v1.0 scale target to 50 communities / 20,000 units (with 100,000 units as the partitioning trigger threshold). For pilot hosting, use AWS Lightsail Singapore ($12/mo 2GB VM + $15/mo Managed PG = $27/mo) or DigitalOcean Singapore ($12/mo Droplet + $15.15/mo Managed PG = $27.15/mo), or self-manage PG on a Fly Volume with automated R2 pg_dump (~$16.39/mo) during pre-revenue pilot.

## GU066 | 4. Contradictions, Static Defects, and Technical Findings

C22 | Cross-Workspace Scope Creep | workspace/reels-improvement-2026-10-19/REELS_IMPROVEMENT_PLAN.md (BT-M01, BT-A1, BT-A2) | Cross-workspace notes propose vendor/procurement (BT-M01), local policy LLM (BT-A1), and statutory reserve planning (BT-A2), none of which exist in BAiTI code or the stakeholder draft. | Adopt the engineering hardening items (BT01 pool/RLS gates, BT02 exact-money string contract, BT03 state reconciliation). Defer/Exclude BT-M01 (procurement), BT-A1 (policy LLM), and BT-A2 from the RA pilot to prevent scope creep under CON-3.

## GU067 | 4. Contradictions, Static Defects, and Technical Findings

C23 | Global Audit vs tenant_id NOT NULL | V27__activity_logs.sql (tenant_id UUID NOT NULL); 01_SRS.md FR-AUD-01/02

[cite: 1, 2] | activity_logs.tenant_id is NOT NULL and RLS-bound to app.current_tenant, making it impossible to log SuperAdmin logins, failed logins on unknown tenant slugs, or platform-level actions in activity_logs. | Create a separate platform-global platform_activity_logs table in V29 (no tenant_id, accessed via @UsesPrivilegedDataSource alongside super_admins and tenants) for SuperAdmin mutations, tenant onboarding/suspension, and unscoped auth failures.

## GU068 | 4. Contradictions, Static Defects, and Technical Findings

C24 | 15-Minute JWT Claim Lag on Revocation | 03_ARCHITECTURE.md §7.3; ST03, ST08

[cite: 1, 2] | A 15-minute stateless JWT access token lag means a user whose residency verification or account is revoked can still trigger SOS alerts or post marketplace listings for up to 15 minutes. | Keep stateless JWTs for fast reads, but enforce a live database status check (ResidentScopeGuard.requireActiveVerifiedResident(userId)) inside the @Transactional service method for all sensitive mutations (SOS trigger, marketplace listing/order, payment initiation, committee approval), plus an optional in-memory Caffeine revocation blacklist keyed by (tenantId, userId) with 15-min TTL.

## GU069 | 4. Contradictions, Static Defects, and Technical Findings

CF-25 | Unauthored P03/P04 Test & Config Items | application.yml; PACKET_03; PACKET_04

[cite: 2] | MigrationIT.java, ArchitectureTest.java, AuditorAwareImpl.java, and 24 *RepositoryIT.java files are completely absent; application.yml still has fail-on-missing-locations: false. | Author MigrationIT.java, ArchitectureTest.java, and repository smoke tests, and remove fail-on-missing-locations: false as Stage 0 before starting P05.

## GU070 | 4. Contradictions, Static Defects, and Technical Findings

CF-28 & CF-29 | JPA Mutability on Append-Only Tables | Payment.java, ActivityLog.java, Complaint.java

[cite: 1, 2] | Payment and ActivityLog lack @Immutable (risking UPDATE permission crashes under V28), and Complaint.updates has orphanRemoval = true (violating ON DELETE RESTRICT and trail immutability). | Add @org.hibernate.annotations.Immutable to Payment.java and ActivityLog.java (removing public setters or restricting to builder/constructor), and change Complaint.updates to cascade = {CascadeType.PERSIST, CascadeType.MERGE} with orphanRemoval = false.

## GU071 | 5. Justified Product Directions and Architectural Tradeoffs

Section 15 item 3 requires a rigorous comparison of three strategic directions: adapting the current platform exclusively for an RA-first pilot, adding explicitly bounded community capabilities for both RA and strata on the current stack, or rewriting in another stack such as Node.js or Python.   

## GU072 | 5. Justified Product Directions and Architectural Tradeoffs

Core Thesis | Strip or repurpose strata concepts (blocks, facilities, maintenance_requests, visitors) to serve only guardless landed Persatuan Penduduk. | Preserve the 26-table core and parameterize tenant profiles (RA_LANDED, STRATA_JMB_MC, GUARDED_LANDED) via tenants capability flags and additive V29+ tables. | Discard the Spring Boot / JPA / Flyway codebase and rebuild from scratch in Node.js/Prisma or Python/SQLAlchemy.

## GU073 | 5. Justified Product Directions and Architectural Tradeoffs

Existing Asset Reuse | ~65% (requires destructive renaming or deprecation of V9–V10, V19–V21, V24–V25). | ~95% (100% of V1–V28 and all 25 entities are preserved intact; V18 working-tree fix + additive V29+ migrations extend the schema cleanly). | 0% code reuse (~30% conceptual reuse of 04_DATABASE_DESIGN.md SQL DDL only).

## GU074 | 5. Justified Product Directions and Architectural Tradeoffs

Multi-Tenant RLS & Security Safety | High (retains dual-role PostgreSQL RLS and TenantAwareDataSource design). | High (retains 3-layer isolation: JWT claim -> Hibernate @TenantId -> PG FORCE ROW LEVEL SECURITY with baiti_migrator / baiti_app). | High Risk of Regression: Prisma and Node/Python ORMs have notorious pitfalls with connection-pool session state (set_config) and lack native equivalents to Hibernate 6 @TenantId + ArchUnit compile-time boundary enforcement.

## GU075 | 5. Justified Product Directions and Architectural Tradeoffs

Exact-Money Financial Integrity | High (Java BigDecimal + NUMERIC(12,2)). | High (Java BigDecimal end-to-end + Jackson string serialization D-F2). | Medium/Low in Node.js: JavaScript Number is IEEE 754 double-precision float; requires external libraries (decimal.js) everywhere with no compiler guard against accidental float math.

## GU076 | 5. Justified Product Directions and Architectural Tradeoffs

Total Addressable Market (TAM) in Malaysia | Narrow: limited to landed RAs (where fee collection is legally voluntary and budgets are small). | Broad & Resilient: Can pilot immediately with a low-friction landed RA while retaining the ability to sell to high-ARPU strata JMBs/MCs (RM500–RM1,200/month market rate) and guarded landed schemes. | Delayed by 3–4 months of rewrite overhead before reaching parity with the current August 2026 checkpoint.

## GU077 | 5. Justified Product Directions and Architectural Tradeoffs

Estimated Engineering Effort to Pilot MVP (at ~12 hrs/wk combined CON-3) | ~180–220 hours (~15–18 weeks), plus high technical debt if a strata or guarded community later asks to onboard. | ~190–240 hours (~16–20 weeks) for Stages 0–3 (Core RA + Billing + WhatsApp + Transparency), plus ~60–80 hours for Stage 4 (Marketplace + Opt-In Safety). | ~320–400+ hours (~27–34 weeks) due to rebuilding migrations, entities, dual-role Testcontainers harness, and security filters from zero.

## GU078 | 5. Justified Product Directions and Architectural Tradeoffs | 5.1 Why Option 2 Dominates and What Evidence Would Change This Recommendation

Option 2 is superior because the structural difference between a Malaysian landed RA (Persatuan Penduduk) and a stratified condominium (JMB or MC) is not a difference in software architecture; both require strict tenant isolation, role-based access control, property units, resident records, monthly invoicing, payment reconciliation, announcements, and immutable audit trails. Rather, the divergence between landed neighborhoods and high-rise strata buildings comes down to three domain policy parameters that can be cleanly configured per tenant. First, in property hierarchy vocabulary, a strata property uses Block -> Floor -> Unit, whereas a landed RA uses Phase/Street (Jalan/Lorong) -> Lot/House Number. Keeping blocks and units as the underlying relational tables while adding a block_kind discriminator and street/coordinate columns allows one schema to model both property types without altering V9 or V10. Second, in fee obligation, a strata building bills every parcel owner by share units under the Strata Management Act 2013, whereas a landed RA bills enrolled households per agreed scheme rates under the Societies Act 1966. Adding a fee_enrollment_status attribute on residency records handles both statutory compulsion and voluntary participation seamlessly. Third, in module activation, guardless RAs simply disable the /gate surface (P16) and common-area facilities (P14) while enabling address_verification, transparency_ledger, and marketplace via tenant feature flags (tenants.enabled_modules JSONB).   

## GU079 | 5. Justified Product Directions and Architectural Tradeoffs | 5.1 Why Option 2 Dominates and What Evidence Would Change This Recommendation

Specific empirical evidence would be required to alter this strategic recommendation. A shift toward Option 1 (RA-Only Simplification) would be justified only if stakeholder interviews confirm a binding commercial contract exclusively with a federation of guardless landed RAs or with JPNIN for Kawasan Rukun Tetangga (KRT) schemes with zero intention of ever onboarding gated-and-guarded neighborhoods or strata properties; even then, only the UI and API projections for facilities and visitors should be omitted while leaving the V20–V25 SQL tables intact to avoid rewriting applied Flyway history. Conversely, a shift toward Option 3 (Stack Rewrite) would be rational only if both Faisal and Anep formally revoke CON-1 and meeting/05_OUTCOME.md to abandon Java and Spring Boot and onboard a full-time engineering team whose sole production expertise is Python or Node.js.   

## GU080 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

A foundational flaw in the preliminary stakeholder draft is collapsing user authentication, physical residency, RA membership, and fee liability into a single four-tier hierarchy (Super Admin, RA Admin, Verified Resident, Unverified Resident). In a real Malaysian neighborhood, an RA Committee Treasurer (Bendahari) is simultaneously a resident living at No. 12, Jalan Melawati 3 who owes monthly dues, needs to pre-order food from a neighbor, and needs to trigger SOS in an emergency (C14). Furthermore, a verified homeowner living on the street may legally decline to join the RA or pay voluntary security fees (Au Kean Hoe / Lim Keng Jit), or an absentee landlord (OWNER) may pay the RA fee while their renter (TENANT) occupies the house and uses the SOS button (C14, ST03, ST05).   

## GU081 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

To model this cleanly without breaking V1–V28, BAiTI must enforce its three-layer tenant isolation perimeter while separating identity and access across five orthogonal domain planes, as detailed in the structural mapping table below.   

## GU082 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

Three-Layer Tenant Isolation Perimeter | Layer 1: Signed JWT tenantId vs X-Tenant-Slug / subdomain.




Layer 2: Hibernate 6 @TenantId on TenantAwareBaseEntity.




Layer 3: PostgreSQL FORCE ROW LEVEL SECURITY (baiti_app with NOBYPASSRLS) comparing tenant_id to NULLIF(current_setting('app.current_tenant', true), '')::uuid. | Mismatch at Layer 1 returns 401; foreign-tenant UUID lookup returns neutral 404 (0 rows); unset or empty GUC fails closed (0 rows). | Guarantees zero cross-community data leakage across all five functional planes below.

## GU083 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

Plane 1: Software Tenant & Community Profile | tenants (id, slug, community_type: RA_LANDED | GUARDED_LANDED | STRATA_JMB_MC, has_guardhouse, enabled_modules JSONB, subscription_status). | SuperAdmin provisions atomically via @UsesPrivilegedDataSource (I-9); SUSPENDED blocks tenant authentication (FR-TEN-06). | Adapts UI labels (Jalan / No. Rumah vs Block / Unit), toggles /gate surface (C16), and gates optional modules (marketplace, sos, patrol).

## GU084 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

Plane 2: Portal Principal & Multi-Role RBAC | users, users_roles (pivot replacing single role_id per ASM-5), roles, permissions, roles_permissions (RolePermission.java). | Method-level @PreAuthorize("hasAuthority('...')") + service-layer ResidentScopeGuard for *_OWN predicates. | Allows an RA Committee (AJK) member to hold both RESIDENT (/home personal view) and COMMITTEE_ADMIN (/console management view) under a single login (ST02, C14).

## GU085 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

Plane 3: Physical Property Lot / Unit | blocks (block_kind: BUILDING_BLOCK | STREET_LORONG | PHASE_ZONE), units (unit_no, street_address, postcode, latitude, longitude, status). | UNIQUE (tenant_id, block_id, unit_no) prevents duplicate lots; delete restricted while residents or units exist (FR-PROP-03). | Provides the physical address for billing/verification and the static spatial coordinates (latitude/longitude) for ST08 SOS proximity without mobile device tracking.

## GU086 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

Plane 4: Residency & Address Verification | residents (resident_type: OWNER | TENANT, status: ACTIVE | MOVED_OUT, verification_status: UNVERIFIED $\rightarr PENDING_REVIEW $\rightarr VERIFIED | REJECTED ` $\rightar REVOKED). | UNVERIFIED / PENDING_REVIEW sees only PUBLIC_UNVERIFIED announcements (ST04, C13). Live DB check on mutations prevents 15-min JWT revocation lag (C24). | VERIFIED status unlocks full community announcements (ALL/OWNERS/TENANTS), Transparency Summary (ST07), SOS trigger (ST08), and Marketplace (ST10–ST12).

## GU087 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

Plane 5: Association Membership & Fee Liability | residents.fee_enrollment_status (MANDATORY_STATUTORY for Strata; ACTIVE_MEMBER | VOLUNTARY_CONTRIBUTOR | OPTED_OUT_NON_MEMBER | EXEMPT for Landed RA). | Decouples physical occupancy (Plane 4) from contractual/statutory fee liability (Plane 5) in compliance with Au Kean Hoe and SMA 2013. | Triggers MonthlyBillingJob auto-invoicing on the 1st of the month (ST05) and opt-in WhatsApp Utility arrears reminders (ST06) strictly for enrolled payers.

## GU088 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

Separating these five planes resolves every role, property, and verification contradiction in the briefing (C13, C14, C15, and C24). In Plane 1, each registered neighborhood (taman) or condominium is isolated as one row in tenants, while community_type, has_guardhouse, and enabled_modules allow the backend and React shell to adapt terminology and active surfaces dynamically (ST01, C15, C16). In Plane 2, activating the ASM-5 escape path (04_DATABASE_DESIGN.md §4.2) via a users_roles join table allows an elected volunteer committee member to hold the base Resident role alongside RA_Committee_Admin or RA_Safety_AJK under one account (ST02, C14), using the surface switcher in FRONTEND_FOUNDATION_v1.md §4.2 to toggle between /home and /console. In Plane 3, landed streets (Jalan/Lorong) map to blocks and individual houses map to units, augmented with static latitude and longitude (NUMERIC(9,6)) to anchor spatial features without tracking personal phones.   

## GU089 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.1 Five-Plane Identity, Residency, Membership, and Access Model

In Plane 4, the residency verification lifecycle (UNVERIFIED 
→
→ PENDING_REVIEW 
→
→ VERIFIED | REJECTED 
→
→ REVOKED) governs trust boundaries (ST02, ST03, ST04). While UNVERIFIED and PENDING_REVIEW users can authenticate and query GET /api/announcements/public (ST04), all sensitive endpoints (POST /api/sos/alerts, POST /api/marketplace/listings, GET /api/finance/transparency-summary, and GET /api/bills/my) invoke ResidentScopeGuard.requireVerifiedResident(userId) against the database (or a 60-second tenant-scoped cache invalidated on status change), neutralizing the 15-minute JWT claim lag (C24). Furthermore, to honor the PDPA Retention and Security Principles, once an RA Admin (who must not reside in the same unit) marks a residency request VERIFIED, the uploaded utility bill proof in StorageService is automatically purged after 7 days, retaining only the immutable audit metadata (verified_by, verified_at, and document type). Finally, Plane 5 tracks fee_enrollment_status independently of verification: in a STRATA_JMB_MC tenant, every parcel is MANDATORY_STATUTORY (OWNER liable) per SMA 2013 Section 25, whereas in an RA_LANDED tenant, only units in ACTIVE_MEMBER or VOLUNTARY_CONTRIBUTOR status are billed by MonthlyBillingJob (ST05), respecting the voluntary legal nature of Malaysian RAs under the Societies Act 1966.   

## GU090 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.2 Billing, Exact Money, Gateway Webhooks, Refunds, and Transparency Ledger

To reconcile manual v1.0 finance (P10) with automated monthly invoicing (ST05), gateway fees (ST16), compensating reversals (C12), and financial transparency (ST07, C18), the financial domain must enforce strict end-to-end invariants. First, regarding Exact-Money Serialization (D-F2 and FR-FIN-06), all monetary columns use PostgreSQL NUMERIC(12,2) and Java BigDecimal with RoundingMode.HALF_UP. Configuring a global Jackson serializer or @JsonFormat(shape = JsonFormat.Shape.STRING) on all DTO BigDecimal fields forces JSON serialization as exact decimal strings (such as "50.00"), ensuring that openapi-typescript generates string in types.gen.ts and preventing JavaScript IEEE 754 floating-point rounding defects (FRONTEND_FOUNDATION_v1.md §12.3).   

## GU091 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.2 Billing, Exact Money, Gateway Webhooks, Refunds, and Transparency Ledger

Second, Idempotent Scheduled Invoicing (ST05) is executed by MonthlyBillingJob on the 1st of each month at 00:05 Asia/Kuala_Lumpur (16:05 UTC on the final day of the prior month). Following the scheduler tenancy pattern in PACKET_17, the job iterates active tenants, sets TenantContext per tenant (I-8), and inserts bills rows only for units with an active fee enrollment using billing_month = LocalDate.now(ZoneId.of("Asia/Kuala_Lumpur")).withDayOfMonth(1). Because V14__bills.sql enforces CONSTRAINT uq_bills_unit_month_type UNIQUE (tenant_id, unit_id, billing_month, bill_type), re-running the job after a crash or container restart is completely idempotent and cannot generate duplicate invoices.   

## GU092 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.2 Billing, Exact Money, Gateway Webhooks, Refunds, and Transparency Ledger

Third, Bill State Transitions, Gateway Intents, and Webhook Idempotency (ST05, ST16) extend the baseline UNPAID, OVERDUE, PAID, and CANCELLED lifecycle by adding a DISPUTED state that pauses automated WhatsApp arrears reminders while the AJK reviews a billing query. When a Verified Resident initiates an online payment via FPX or DuitNow QR, BAiTI creates a payment_intents row (status = PENDING, bill_amount = 50.00, gateway_fee_amount = 1.25, total_charge_amount = 51.25, idempotency_key = UUID) and calls the tenant's configured Billplz or toyyibPay Collection API. When the payment gateway posts a signed webhook callback (POST /api/webhooks/payments/{provider}), BAiTI verifies the cryptographic HMAC signature (such as Billplz's X-Signature), resolves the tenant from the intent, opens a @Transactional boundary, locks the target bills row with SELECT ... FOR UPDATE, verifies that provider_txn_id has not already been processed via a unique constraint UNIQUE (tenant_id, provider, provider_txn_id), inserts an immutable payments row for amount_paid = 50.00 (recording gateway_fee_paid = 1.25 separately so bill principal arithmetic remains exact), transitions bills.status to PAID, and writes a transactional_outbox event for receipt delivery.   

## GU093 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.2 Billing, Exact Money, Gateway Webhooks, Refunds, and Transparency Ledger

Fourth, to support Compensating Adjustments and Reversals (C12) under V15__payments.sql (CHECK (amount_paid > 0)) and V28__enable_rls.sql (REVOKE UPDATE, DELETE ON payments FROM baiti_app), erroneous manual payment entries or gateway chargebacks are recorded in an append-only payment_adjustments table (id, tenant_id, payment_id, bill_id, adjustment_type in ('REVERSAL', 'REFUND', 'CREDIT_NOTE'), amount NUMERIC(12,2) CHECK (amount > 0), reason TEXT NOT NULL, and approved_by UUID NOT NULL REFERENCES users(id)). The net settled balance of a bill is computed inside the SELECT ... FOR UPDATE transaction lock as:   

## GU094 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.2 Billing, Exact Money, Gateway Webhooks, Refunds, and Transparency Ledger

If a recorded reversal causes 
Net Paid
<
bill.amount
Net Paid<bill.amount, the service atomically transitions bills.status from PAID back to UNPAID or OVERDUE within the same transaction.   

## GU095 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.2 Billing, Exact Money, Gateway Webhooks, Refunds, and Transparency Ledger

Fifth, the Redacted Transparency Ledger (ST07, C18) provides real-time financial visibility without violating the PDPA or relying on brittle bank screen-scraping. Forward migration V29 introduces community_funds (such as Tabung Keselamatan and Tabung Penyelenggaraan) and fund_expenses (category, vendor_display_name, description, amount, expense_date, redacted_receipt_key, recorded_by, and approved_by enforcing a database check approved_by <> recorded_by). The Resident Transparency endpoint (GET /api/finance/transparency-summary) calculates the live fund position as:   

## GU096 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.2 Billing, Exact Money, Gateway Webhooks, Refunds, and Transparency Ledger

Verified Residents view aggregate monthly collection progress (for example, 142 of 180 enrolled households paid for October 2026, or 78.89%), expense breakdowns by category, and dual-approved vendor receipts whose personal bank account and NRIC numbers have been redacted prior to upload, while never exposing individual neighbor arrears lists (C18).   

## GU097 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.3 SOS Panic Broadcast Operational Boundaries (ST08)

A neighborhood panic button carries critical life-safety expectations: if a resident experiencing a break-in or medical emergency triggers SOS and the alert fails silently, both the committee and the platform face severe scrutiny. Conversely, continuously tracking every resident's smartphone GPS in the background is technically infeasible in a web SPA, drains battery in mobile wrappers, and constitutes high-risk systematic surveillance under the Personal Data Protection (Amendment) Act 2024.   

## GU098 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.3 SOS Panic Broadcast Operational Boundaries (ST08)

BAiTI resolves this tension through six operational boundaries. First, Proximity Selection Uses Static Lot Coordinates and Opt-In Responders: proximity is calculated using the triggering resident's verified unit coordinates (units.latitude, units.longitude) against other units in the same tenant_id via the Haversine distance formula in PostgreSQL, dispatching alerts exclusively to active members of the community's Safety_AJK role and up to the 10 nearest Verified Residents who have explicitly toggled sos_responder_opt_in = true (excluding the triggering unit) within a configurable 500-meter radius. Second, the UI enforces a Mandatory "Call 999 First" Interstitial and 5-Second Hold: triggering SOS requires a 5-second continuous press paired with an emergency category (BREAK_IN, FIRE, MEDICAL, SUSPICIOUS_ACTIVITY, or TEST_DRILL), immediately surfacing a prominent one-tap tel:999 (MERS 999 Emergency Services) button with the explicit Malay/English warning that neighborhood alerts do not replace police or ambulance dispatch.   

## GU099 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.3 SOS Panic Broadcast Operational Boundaries (ST08)

Third, an Acknowledgement and Escalation State Machine tracks each alert in sos_incidents (ACTIVE 
→
→ ACKNOWLEDGED 
→
→ RESOLVED | FALSE_ALARM) and dispatches notifications via transactional_outbox to Web Push and high-priority WhatsApp/SMS channels; when any responder taps "Responding" (POST /api/sos/incidents/{id}/acknowledge), the victim's screen updates live with the responder count. Fourth, for Stale or Offline Behavior, if the resident's device has no network connectivity when pressing SOS, the PWA ServiceWorker immediately invokes the native tel:999 dialer and a pre-addressed SMS to the Safety AJK hotline rather than silently queueing an emergency request offline. Fifth, Test Mode and Anti-Abuse Cooldowns allow residents to test the interface via TEST_DRILL (which sends a self-notification without paging neighbors) while rate-limiting real alerts to one active incident per unit with a 10-minute cooldown after a FALSE_ALARM and granting AJK admins a RESIDENT_SOS_SUSPENDED revocation control. Sixth, a Measurable Pilot Gate keeps enabled_modules.sos = false until at least 80% of registered units have verified coordinates, at least 2 Safety AJK members and 15 Verified Residents have opted in as responders, and an AJK-supervised live drill achieves notification delivery in under 10 seconds with at least 3 responder acknowledgements within 120 seconds.   

## GU100 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.4 Volunteer Patrol Checkpoints (ST09), Micro-Marketplace (ST10–ST12, ST14), Carpool (ST13), and Monetization (ST15–ST18)

Each of the remaining community and commercial modules is bounded to deliver immediate pilot utility without incurring statutory or operational liabilities. For QR Patrol Checkpoints (ST09), each lamp-post checkpoint stores a checkpoint_id, location_label, latitude, longitude, and a cryptographic secret_salt in patrol_checkpoints. The weather-resistant QR sticker encodes /patrol/scan?cp={id}&sig={HMAC}. To defeat static QR photo spoofing—where a patroller photographs a lamp-post QR code once and scans the photo from home—POST /api/patrols/scans requires an active patrol_shifts session with at least two checked-in patrollers (complying with Rukun Tetangga Act 2012 Section 18(2)) and browser geolocation coordinates whose Haversine distance to the lamp post is 
≤
50
 m
≤50 m (with reported GPS accuracy 
≤
35
 m
≤35 m). If a patroller encounters a mobile dead-zone, the PWA caches the signed scan payload, GPS fix, and device timestamp in IndexedDB (flagged synced_from_offline = true) for upload within 30 minutes.   

## GU101 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.4 Volunteer Patrol Checkpoints (ST09), Micro-Marketplace (ST10–ST12, ST14), Carpool (ST13), and Monetization (ST15–ST18)

For Zero-Courier Pickup and Home-Cooked Food Pre-Orders (ST10, ST11), marketplace listings are strictly isolated to tenant_id. Sellers publishing in the FOOD category must input their Ministry of Health (MOH) Kursus Pengendali Makanan certificate number and anti-typhoid vaccination expiry date (Food Hygiene Regulations 2009 Regulations 30 and 31), alongside full name, phone, and address disclosures required by CPETTR 2024. To protect seller privacy during casual browsing, listing cards display only the street name (such as Jalan Melawati 5), revealing the exact house number for SELLER_PORCH pickup only after the seller confirms an order; in guardless communities (has_guardhouse = false), the UI hides GUARD_POST pickup and offers SELLER_PORCH or designated COMMUNITY_HUB locations (C16). Pre-order windows enforce order_cutoff_at timestamps and atomic SQL inventory decrement (UPDATE preorder_windows SET reserved_qty = reserved_qty + :qty WHERE id = :id AND reserved_qty + :qty <= max_qty) so concurrent neighbor orders never oversell home-cooked stock.   

## GU102 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.4 Volunteer Patrol Checkpoints (ST09), Micro-Marketplace (ST10–ST12, ST14), Carpool (ST13), and Monetization (ST15–ST18)

For Neighbor Vouching (ST14) and the Local Service Directory (ST12), open-text 1-to-5 star public reviews between next-door neighbors are rejected because they catalyze neighborhood feuds, committee mediation burnout, and defamation claims under the Defamation Act 1957. Instead, ST14 is implemented as structured positive endorsement badges (HIGH_QUALITY, ON_TIME_PICKUP, CLEAN_PACKAGING, HELPFUL_SERVICE), restricted to one vouch per (voucher_unit_id, target_listing_id) from a Verified Resident in a different unit (voucher_unit_id <> seller_unit_id) who holds a completed order, while negative issues route privately to the seller and AJK via a dispute ticket. Similarly, for the School Carpool Introduction Bulletin (ST13), because matching children or charging fares triggers licensing under the Land Public Transport Act 2010 (Act 715) and severe child-safeguarding risks, the schema (carpool_interest_posts) physically prohibits storing child names, ages, genders, photos, or school class numbers, allowing Verified Resident parents to post only their own contact link, target school name, and morning/afternoon commute session under a mandatory non-commercial mutual-assistance declaration.   

## GU103 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.5 Forward-Compatible Schema Additions (V29+ Concept) and API Examples

To preserve applied Flyway history (CON-5, RR-10), V1–V28 (including the working-tree fix to V18__complaint_updates.sql) are never destructively altered. All bug fixes (C04–C14, C23) and new RA and Marketplace capabilities are introduced via forward migrations starting at V29.   

## GU104 | 6. Proposed Product, Domain, Data, and Architecture Design | 6.5 Forward-Compatible Schema Additions (V29+ Concept) and API Examples

-- Conceptual Forward Migration V29: Reconcile RLS/Schema Defects & Add Dual-Profile RA Capabilities
-- 1. Fix C05: Allow owner (baiti_migrator) on privileged admin datasource to manage global tables
-- while keeping non-owner baiti_app (NOBYPASSRLS) strictly bound by ENABLE ROW LEVEL SECURITY.
ALTER TABLE tenants NO FORCE ROW LEVEL SECURITY;
ALTER TABLE super_admins NO FORCE ROW LEVEL SECURITY;

-- 2. Fix C06: Safe UUID helper that handles both NULL and empty string '' after connection RESET
CREATE OR REPLACE FUNCTION app_current_tenant_id() RETURNS UUID
LANGUAGE sql STABLE AS $$
    SELECT NULLIF(current_setting('app.current_tenant', true), '')::uuid;
$$;

-- 3. Fix C23: Global audit log for SuperAdmin & unscoped authentication events
CREATE TABLE platform_activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    super_admin_id UUID NULL REFERENCES super_admins(id) ON DELETE SET NULL,
    target_tenant_id UUID NULL REFERENCES tenants(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    detail JSONB NULL,
    ip_address TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE platform_activity_logs ENABLE ROW LEVEL SECURITY;
-- No policy for baiti_app (deny-all default); baiti_migrator (owner) writes/reads via privileged datasource.

-- 4. Extend tenants & property for Dual-Profile (RA Landed vs Strata) (C15, C16, ST01, ST15)
ALTER TABLE tenants
    ADD COLUMN community_type TEXT NOT NULL DEFAULT 'STRATA_JMB_MC'
        CHECK (community_type IN ('RA_LANDED', 'GUARDED_LANDED', 'STRATA_JMB_MC')),
    ADD COLUMN has_guardhouse BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN enabled_modules JSONB NOT NULL DEFAULT '{"billing":true,"complaints":true,"marketplace":false,"sos":false,"patrol":false}'::jsonb,
    ADD COLUMN subscription_plan TEXT NOT NULL DEFAULT 'PILOT_RA',
    ADD COLUMN subscription_status TEXT NOT NULL DEFAULT 'ACTIVE'
        CHECK (subscription_status IN ('TRIAL', 'ACTIVE', 'PAST_DUE', 'SUSPENDED'));

ALTER TABLE blocks
    ADD COLUMN block_kind TEXT NOT NULL DEFAULT 'BUILDING_BLOCK'
        CHECK (block_kind IN ('BUILDING_BLOCK', 'STREET_LORONG', 'PHASE_ZONE'));

ALTER TABLE units
    ADD COLUMN street_address TEXT NULL,
    ADD COLUMN postcode TEXT NULL,
    ADD COLUMN latitude NUMERIC(9,6) NULL CHECK (latitude BETWEEN -90 AND 90),
    ADD COLUMN longitude NUMERIC(9,6) NULL CHECK (longitude BETWEEN -180 AND 180);

-- 5. Fix C14, ST02, ST03, ST05: Residency Verification & Voluntary RA Fee Enrollment
ALTER TABLE residents
    ADD COLUMN verification_status TEXT NOT NULL DEFAULT 'UNVERIFIED'
        CHECK (verification_status IN ('UNVERIFIED', 'PENDING_REVIEW', 'VERIFIED', 'REJECTED', 'REVOKED')),
    ADD COLUMN verified_by UUID NULL REFERENCES users(id) ON DELETE SET NULL,
    ADD COLUMN verified_at TIMESTAMPTZ NULL,
    ADD COLUMN fee_enrollment_status TEXT NOT NULL DEFAULT 'OPTED_OUT_NON_MEMBER'
        CHECK (fee_enrollment_status IN ('MANDATORY_STATUTORY', 'ACTIVE_MEMBER', 'VOLUNTARY_CONTRIBUTOR', 'OPTED_OUT_NON_MEMBER', 'EXEMPT')),
    ADD COLUMN sos_responder_opt_in BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN whatsapp_opt_in BOOLEAN NOT NULL DEFAULT false;

-- 6. Fix C13 & ST04: Add PUBLIC_UNVERIFIED audience to announcements
ALTER TABLE announcements DROP CONSTRAINT IF EXISTS announcements_target_audience_check;
ALTER TABLE announcements ADD CONSTRAINT announcements_target_audience_check
    CHECK (target_audience IN ('PUBLIC_UNVERIFIED', 'ALL', 'OWNERS', 'TENANTS'));

-- 7. Fix C12 & ST05/ST16: Payment Adjustments (Reversals/Refunds) & Gateway Payment Intents
CREATE TABLE payment_adjustments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    bill_id UUID NOT NULL REFERENCES bills(id) ON DELETE RESTRICT,
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE RESTRICT,
    adjustment_type TEXT NOT NULL CHECK (adjustment_type IN ('REVERSAL', 'REFUND', 'CREDIT_NOTE')),
    amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
    reason TEXT NOT NULL,
    approved_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_by UUID NULL,
    updated_by UUID NULL
);
ALTER TABLE payment_adjustments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_adjustments FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON payment_adjustments
    USING (tenant_id = app_current_tenant_id())
    WITH CHECK (tenant_id = app_current_tenant_id());
REVOKE UPDATE, DELETE ON payment_adjustments FROM baiti_app;

-- 8. Fix C18 & ST07: Transparency Ledger (Community Funds & Approved Redacted Expenses)
CREATE TABLE community_funds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    opening_balance NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    opening_balance_date DATE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_community_funds_name UNIQUE (tenant_id, name)
);
ALTER TABLE community_funds ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_funds FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON community_funds
    USING (tenant_id = app_current_tenant_id())
    WITH CHECK (tenant_id = app_current_tenant_id());

CREATE TABLE fund_expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    fund_id UUID NOT NULL REFERENCES community_funds(id) ON DELETE RESTRICT,
    category TEXT NOT NULL,
    vendor_display_name TEXT NOT NULL,
    description TEXT NOT NULL,
    amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
    expense_date DATE NOT NULL,
    redacted_receipt_key TEXT NOT NULL,
    recorded_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    approved_by UUID NULL REFERENCES users(id) ON DELETE RESTRICT,
    status TEXT NOT NULL DEFAULT 'PENDING_APPROVAL'
        CHECK (status IN ('PENDING_APPROVAL', 'APPROVED', 'VOIDED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT chk_dual_control_expense CHECK (approved_by IS NULL OR approved_by <> recorded_by)
);
ALTER TABLE fund_expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE fund_expenses FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON fund_expenses
    USING (tenant_id = app_current_tenant_id())
    WITH CHECK (tenant_id = app_current_tenant_id());


## GU105 | 6. Proposed Product, Domain, Data, and Architecture Design | Concrete API Contract Example (Exact-Money Strings & Redacted Projections)

The following JSON payload illustrates the GET /api/finance/transparency-summary response returned to a Verified Resident (ST07), demonstrating exact-money string serialization (D-F2), aggregate collection reporting, and dual-approved redacted expense records:   

## GU106 | 6. Proposed Product, Domain, Data, and Architecture Design | Concrete API Contract Example (Exact-Money Strings & Redacted Projections)

{
  "communityName": "Persatuan Penduduk Taman Melawati Fasa 3",
  "asOfTimestamp": "2026-10-22T08:30:00Z",
  "currency": "MYR",
  "funds": [
    {
      "fundId": "7f9c2a10-4b22-41e8-9a11-0242ac120002",
      "name": "Tabung Keselamatan & Kebajikan RA",
      "openingBalance": "12500.00",
      "openingBalanceDate": "2026-01-01",
      "totalCollectedYtd": "48250.00",
      "totalApprovedExpensesYtd": "41800.00",
      "currentAvailableBalance": "18950.00"
    }
  ],
  "currentMonthCollection": {
    "billingMonth": "2026-10-01",
    "enrolledHouseholds": 180,
    "paidHouseholds": 142,
    "collectionRatePercent": "78.89"
  },
  "recentApprovedExpenses": [
    {
      "expenseId": "a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
      "expenseDate": "2026-10-05",
      "category": "LANDSCAPING_AND_CLEANING",
      "vendorDisplayName": "Syarikat Pembersihan Hijau Sdn Bhd",
      "description": "Potong rumput padang permainan & penyelenggaraan lampu solar lorong",
      "amount": "1200.00",
      "redactedReceiptDownloadUrl": "/api/finance/expenses/a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d/receipt",
      "recordedByRole": "Bendahari (Treasurer)",
      "approvedByRole": "Pengerusi (Chairman)"
    }
  ]
}


## GU107 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.1 Official WhatsApp Business Platform vs. Unofficial Automation (ST06)

The stakeholder draft proposes periodic friendly WhatsApp reminders (ST06) to reduce fee arrears. In Malaysia, software teams frequently attempt to avoid per-message fees by using unofficial open-source libraries (such as Baileys or whatsapp-web.js) or grey-market wrapper services that automate a personal WhatsApp Web session over a consumer SIM card. Using unofficial WhatsApp automation is strictly rejected for BAiTI for three operational, legal, and financial reasons. First, Meta's anti-spam enforcement detects bulk programmatic outbound messages sent to recipients who have not recently messaged the sender, resulting in permanent WhatsApp number bans without appeal and halting community communications. Second, under Section 2 and the amended Security Principle of the Personal Data Protection (Amendment) Act 2024 (in force 1 April 2025), routing resident phone numbers, names, and financial arrears balances through an unvetted third-party scraper server without a formal Data Processing Agreement exposes both BAiTI and the RA committee to direct statutory liability, carrying fines up to RM1,000,000 and/or three years' imprisonment.   

## GU108 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.1 Official WhatsApp Business Platform vs. Unofficial Automation (ST06)

Third, the official Meta WhatsApp Business Platform (Cloud API) is highly affordable when architected around Utility templates without a Business Solution Provider (BSP) middleman subscription 1 . Under Meta's official Malaysia rate card (reflecting the 1 April 2026 MYR pricing and the 1 October 2026 service/utility update), Meta charges only when a message is delivered 2 . Delivered Utility templates (such as monthly bill notices, friendly payment reminders, and payment receipt confirmations) cost US
0.0140
𝑡
𝑜
𝑈
𝑆
0.0140toUS0.0161 (~RM0.0564) per message in Malaysia (noting that as of 1 October 2026, Utility templates sent inside a 24-hour window are no longer free and always incur the RM0.0564 fee) 3 . Domestic Authentication templates (OTP codes) likewise cost US$0.0140 (~RM0.0564) 4 , whereas Marketing templates (promotions, marketplace broadcasts, and external business ads) cost US
0.0860
𝑡
𝑜
𝑈
𝑆
0.0860toUS0.0989 (~RM0.3467) per delivered message—more than six times the cost of Utility templates 5 . Meanwhile, Service messages (free-form replies within 24 hours of a resident messaging the number) include 1,000 free delivered replies per month per phone number, after which the 1,001st reply is billed at the Utility rate of US$0.0140 (~RM0.0564) starting 1 October 2026 6 .   
WhatsApp Business API Pricing Malaysia 2026 - Mampu AI
mampuai.com/blog-posts/whatsapp-api-pricing-malaysia
WhatsApp API Cost Malaysia 2026: What SMEs Really Pay
forwardchat.my/blog/whatsapp-api-cost-malaysia
WhatsApp Business API Pricing Malaysia 2026 - Mampu AI
mampuai.com/blog-posts/whatsapp-api-pricing-malaysia
WhatsApp API Cost Malaysia 2026: What SMEs Really Pay
forwardchat.my/blog/whatsapp-api-cost-malaysia
Pricing on the WhatsApp Business Platform | Meta for Developers
developers.facebook.com/documentation/business-messaging/whatsapp/pricing

## GU109 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.1 Official WhatsApp Business Platform vs. Unofficial Automation (ST06)

Consequently, BAiTI must enforce strict template hygiene: monthly invoice notifications and arrears reminders must be registered solely as Utility templates containing unit, invoice, amount, and due-date variables with zero promotional or marketplace copy, preventing Meta from reclassifying them as RM0.3467 Marketing messages. For a 200-house RA where 180 houses are enrolled in billing, sending one monthly invoice notification (180 messages), two arrears reminders to the ~30% unpaid on Day 7 and Day 14 (108 messages), and 150 payment receipts totals 438 Utility messages per month. Calling Meta's Graph API directly from Spring Boot costs just 
438
×
RM0.0564
=
RM24.70/month
438×RM0.0564=RM24.70/month per community, whereas subscribing to commercial BSP platforms such as ForwardChat (RM299–RM499/mo), WATI (~RM138–RM470/mo plus ~20% message markup), or SleekFlow (RM469/mo) would inflate monthly messaging costs by more than tenfold. Finally, residents must explicitly opt in (whatsapp_opt_in = true) during verification, and the scheduled reminder job must re-query bills.status immediately before dispatch so any bill marked PAID, CANCELLED, or DISPUTED (or holding an active gateway payment intent) suppresses the reminder completely.   

## GU110 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.2 Payment Gateway Comparison and Onboarding for Malaysian RAs (ST05, ST16)

To support automated invoicing (ST05) and transaction fee pass-through (ST16), BAiTI requires a Malaysian payment gateway that supports FPX (Online Banking) and DuitNow QR and permits onboarding a Society registered under the Registrar of Societies (ROS / JPPM), rather than restricting merchant accounts to SSM-registered companies.   

## GU111 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.2 Payment Gateway Comparison and Onboarding for Malaysian RAs (ST05, ST16)

As the unit-economics comparison demonstrates, Billplz (primary recommendation) and toyyibPay (secondary alternative) are structurally superior for Malaysian associations. Billplz explicitly supports registering organizations using an SSM or ROS Registration Number (Pertubuhan registered via eROSES), requiring the society's ROS Certificate, committee resolution minutes, and official bank account statement header, with merchant approval completed in one to three business days. On Billplz's free Basic Plan (RM0/year), FPX B2C transactions cost a flat RM1.25 per successful payment (plus 8% SST, totaling ~RM1.35), FPX B2B costs RM3.00, and DuitNow QR or e-wallets cost 1.5%, with Next Business Day (T+1) settlement directly into the RA's bank account. If a large community processes more than 185 FPX payments per month, upgrading to Billplz Standard (RM999/year + 8% SST) lowers the FPX B2C fee to RM0.75 per transaction. Similarly, toyyibPay offers RM1.00 flat FPX and 1% or RM1.00 DuitNow QR fees. By contrast, Stripe Malaysia charges 3% + RM1.00 (costing RM4.00 on a typical RM100 monthly bill) and lacks standard DuitNow QR support, while Razorpay Curlec charges 1.5% (minimum RM1.00) on its Basic plan with slower T+2 settlement.   

## GU112 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

To satisfy Section 15 item 9, the table below synthesizes the verified Malaysian statutory framework governing BAiTI's features, strictly distinguishing primary legislation and appellate court precedent from regulator guidelines and architectural inference.   

## GU113 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

Landed RAs & Guarded Schemes




Societies Act 1966 (Act 335); Street, Drainage and Building Act 1974 (Act 133) s.46(1)(a) | 1. Any association of 
≥
7
≥7 persons must register with ROS (s.2); operating an unregistered society collecting security fees is an offence under s.41.




2. Annual returns (Penyata Tahunan) + audited accounts must be filed via eROSES within 60 days of AGM under s.14(1).




3. Au Kean Hoe v Persatuan Penduduk D'Villa Equestrian [2015] 4 MLJ 204 (Federal Court) & Lim Keng Jit / Chow Hau Mun v MBPJ [2023] (Court of Appeal) & Persatuan Penduduk Taman Bangsar [2023] 2 MLRA 425: Local council-approved guardhouses/boom gates are lawful; requiring non-paying residents to open boom gates themselves without guard assistance is not an actionable nuisance, provided they are never denied entry to public roads. | Primary Legislation & Binding Appellate Case Law | 1. During tenant onboarding (ST01), BAiTI must record the RA's ROS Registration Number (PPM-...) before enabling billing (ST05).




2. Unlike strata properties, an RA has no statutory power to sue a non-member homeowner for monthly fees unless bound by contract. BAiTI must track fee_enrollment_status per unit (Plane 5) and never auto-invoice opted-out non-members.




3. If an RA uses gate/visitor features (P16), BAiTI may restrict convenience features (e.g., visitor pre-registration fast-pass) for non-participating units per Au Kean Hoe / Lim Keng Jit, but must never block resident access.

## GU114 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

Strata Properties (JMB / MC)




Strata Management Act 2013 (Act 757) & 2015 Regulations (P.U.(A) 107/2015) | 1. Parcel owners must pay Charges and Sinking Fund (s.25(1), s.52, s.59) in proportion to allocated share units (s.8(1)); differential rates are lawful only for parcels used for "significantly different purposes" under s.60(3)(b) (Muhamad Nazri; Perbadanan Pengurusan PD1 v SCP Assets 2025 MLJU 2051).




2. Arrears recovery requires a 14-day written demand notice (s.34(1), Form 11/20) before filing at the Strata Management Tribunal (cap RM250,000, s.105(1)); ignoring a demand is a criminal offence up to RM5,000 fine / 3 yrs jail (s.34(3)).




3. Reg. 6 permits deactivating electromagnetic access cards and barring common facilities for defaulters (including their tenants), but forbids locking residents out of their parcel or cutting water/electricity. | Primary Legislation & Binding Appellate Case Law | In STRATA_JMB_MC tenants, bills must support separating MAINTENANCE_FEE and SINKING_FUND (V14 bill_type already supports this!), link fee liability to the OWNER resident record while allowing the TENANT to view/pay if authorized, and enforce the 14-day notice period before flagging statutory defaulter restrictions.

## GU115 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

Data Privacy & Processor Liability




Personal Data Protection Act 2010 (Act 709) & Personal Data Protection (Amendment) Act 2024 | Phased into force on 1 Jan 2025, 1 Apr 2025, and 1 Jun 2025:




1. "Data user" renamed "Data Controller" (s.2).




2. Data Processors (e.g., SaaS platforms like BAiTI) are now directly liable for complying with the Security Principle, facing fines up to RM1,000,000 and/or 3 years imprisonment (effective 1 Apr 2025).




3. Biometric data added to Sensitive Personal Data (s.3).




4. Mandatory Data Protection Officer (DPO) appointment (s.12A, Circular No. 2/2025: 
≥
20
,
000
≥20,000 data subjects, or 
>
10
,
000
>10,000 sensitive data subjects, or regular/systematic monitoring) and mandatory 72-hour Data Breach Notification to the Commissioner (s.12B, effective 1 Jun 2025).




5. Data portability right and revised cross-border transfer rules (s.12, effective 1 Apr/1 Jun 2025). | Primary Legislation & Commissioner Guidelines | 1. BAiTI acts as a Data Processor for community-scoped resident/financial data (where the registered RA or JMB/MC is the Data Controller) and as a Data Controller for platform-wide commerce/ad accounts.




2. BAiTI must never collect biometric data, must purge verification utility bills after review, and must never store walk-in visitor MyKad images (following Teras AKAR's instant-discard pattern).




3. Reaching the blueprint's target of 50 tenants / 20,000 units (NFR-PERF-01) or enabling continuous GPS patrol/SOS monitoring will legally trigger mandatory DPO registration under Circular No. 2/2025.




4. Hosting in Singapore (Fly.io sin / AWS ap-southeast-1) is a cross-border transfer from Malaysia requiring explicit PDPA Notice & Choice consent and equivalent-protection documentation under amended Section 12.

## GU116 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

Neighborhood Patrols




Rukun Tetangga Act 2012 (Act 741) & Rukun Tetangga (Amendment) Act 2026 (Act A1789) | 1. Part III (s.15–s.21) governs the Skim Rondaan Sukarela (SRS): requires application by 
≥
20
≥20 residents aged 
≥
18
≥18 and formal approval by the Director General of JPNIN (s.15–16).




2. s.18(2): SRS members on patrol or guard duty must carry out duties in groups of at least two members per group, and not more than twice a month unless volunteered with employer consent (s.18(3), s.20).




3. s.19: Wilfully giving false information, acting negligently, or using abusive/insulting language on patrol is a criminal offence (fine 
≤
RM2,000
≤RM2,000 / 1 yr jail).




4. s.25 & s.26: Power to stop and inspect requires reasonable grounds and producing the official JPNIN ID card; falsely personating an SRS officer is a criminal offence (fine 
≤
RM2,000
≤RM2,000 / 1 yr jail).




5. Act A1789 (2026) formalizes committee tenure (3-year terms, max 2 consecutive terms) and local authority/police escalation pathways. | Primary Legislation | Critical Legal Distinction (ST09): An RA registered under ROS (Societies Act 1966) is not a Kawasan Rukun Tetangga (KRT) or SRS under JPNIN (Act 741). If an informal RA uses ST09 for volunteer neighborhood walks, the BAiTI UI must label it "Rondaan Komuniti Sukarela" and explicitly warn patrollers that they possess zero statutory stop-and-search powers under Section 25 of Act 741 (which would constitute criminal personation under Section 26) unless the community is an approved SRS scheme and patrollers carry official JPNIN ID cards. Furthermore, BAiTI's patrol shift check-in must require 
≥
2
≥2 patrollers before activating a shift (s.18(2)).

## GU117 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

Home-Cooked Food Pre-Orders




Food Act 1983 (Act 281) & Food Hygiene Regulations 2009 (P.U.(A) 95/2009) | 1. Regulation 30: Every food handler must attend a Food Handler Training Course (Kursus Pengendali Makanan) at an MOH-recognized institution.




2. Regulation 31(1): Every food handler must be medically examined and vaccinated against typhoid (suntikan anti-tifoid, valid 3 years) by a registered medical practitioner.




3. Non-compliance is an offence punishable by a fine up to RM10,000 or imprisonment up to 2 years. | Primary Legislation & Subsidiary Regulations | While home-based food sellers operate from domestic kitchens (ST11), commercial sale of prepared food to the public/neighbors subjects handlers to Reg. 30 and Reg. 31. BAiTI must require sellers in the HOME_COOKED_FOOD category to input their MOH Food Handler Certificate date and Typhoid Vaccination expiry date (displaying a "Sijil Pengendali Makanan & Tifoid Diisytiharkan" badge to buyers) and accept a seller hygiene indemnity before publishing food slots.

## GU118 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

E-Commerce Marketplace Disclosures




Consumer Protection Act 1999 (Act 599) & Consumer Protection (Electronic Trade Transactions) Regulations 2024 (CPETTR 2024) | Enforced by KPDN (commenced 2024 / enforced June 2025):




1. Online marketplace sellers must disclose: Name/Business Name, NRIC/SSM Registration No., Email, Phone Number, and Business Address.




2. All product titles and descriptions must be provided in Bahasa Malaysia (other languages permitted alongside BM).




3. Applicable health/safety product certifications must be uploaded.




4. Penalties: Individual sellers face up to RM50,000 fine / 3 years jail (1st offence); Corporate entities face up to RM100,000 fine. | Primary Legislation & Subsidiary Regulations | Directly resolves C20: BAiTI's Marketplace (ST10, ST11) must require Bahasa Malaysia titles/descriptions and maintain seller disclosure records (showing verified seller identity to confirmed neighborhood buyers while protecting full NRIC numbers from public scraping).

## GU119 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

Payment Aggregation & Float




Financial Services Act 2013 (Act 758) & BNM Merchant Acquiring Services Policy Document | Entities that onboard merchants, process payment instruments, and handle/execute fund settlement between buyers and merchants must be registered with Bank Negara Malaysia (BNM) as a Merchant Acquirer, subject to fit-and-proper assessments, minimum capital adequacy, PCI DSS, and AML/CFT transaction monitoring. | Primary Legislation & Regulator Policy Document | Strictly Prohibits Unlicensed Platform Escrow (ST05, ST10, ST16): BAiTI must never receive RA maintenance fees or marketplace buyer payments into BAiTI's own bank account for later payout. Every RA must connect its own Billplz/toyyibPay merchant account (where Billplz/Curlec is the BNM-regulated acquirer settling directly to the RA), and marketplace buyers must pay sellers directly.

## GU120 | 7. Third-Party Integrations, Malaysian Legal, Regulatory, and Privacy Research | 7.3 Verification of Malaysian Primary Legal and Regulatory Authorities

School Carpool Transport




Land Public Transport Act 2010 (Act 715) | Operating or arranging a public service vehicle or school van/bus for hire or reward without an operator's license issued by APAD (Agensi Pengangkutan Awam Darat) is an offence under Act 715, and invalidates standard private motor insurance policies (Comprehensive Private Car Policy excludes carriage of passengers for hire/reward). | Primary Legislation | Justifies rejecting paid/commercial carpool matching (ST13) and restricting the feature to a non-commercial, zero-child-PII parent introduction noticeboard.

## GU121 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.1 Malaysian Community Platform Landscape (October 2026)

To evaluate BAiTI's commercial positioning (ST15–ST18) and test whether the stakeholder's proposed combination is differentiated, the chart and table below compare BAiTI against eight verified Malaysian competitors using published October 2026 pricing and module inventories.   

## GU122 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.1 Malaysian Community Platform Landscape (October 2026)

Teras (Teras AKAR 1.0)




Cotaq Sdn Bhd

[cite: 20, 25] | Flat per-community rate (unpublished quote); independent of gate count. | WhatsApp + Web Browser (zero resident app install); PWA guard scanner that instantly discards MyKad image for PDPA compliance. | Auto-invoicing, WhatsApp reminders, continuous digital ledger for ROS AGM audit, pay-to-pass gate control. | WhatsApp QR visitor passes, ANPR camera integration. | Strongest direct competitor on Malaysian RA / ROS compliance & handover continuity; mentions civic/commerce tools.

## GU123 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.1 Malaysian Community Platform Landscape (October 2026)

JaGaApp 2.0 (JaGaSolution)




Red Ideas Sdn Bhd

[cite: 25, 31, 66] | Publicly reported at RM600/mo per entry control point (2 gates = RM1,200/mo). | Dedicated iOS/Android mobile app (3.8 App Store / 4.2 Play Store, 100k+ downloads) + dedicated guard app. | JaGaCount property accounting + JaGaPay in-app bill payment. | JaGaID visitors, JaGaRonda guard patrol tracking, panic button, intercom. | Has marketplace & Home Services Concierge (vetted external vendors), but prohibitively expensive for guardless or multi-gate landed RAs.

## GU124 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.1 Malaysian Community Platform Landscape (October 2026)

i-Neighbour / iNeighbour 2.0




TimeTec Cloud Sdn Bhd

[cite: 31, 58, 69] | RM500/mo (Basic), RM650/mo (Advanced w/ accounting), RM800/mo (Premium w/ maintenance/analytics) for 
≤
800
≤800 units in Klang Valley; Guard Patrol add-on RM100/mo (40 NFC checkpoints). | Native iOS/Android app + WhatsApp visitor pass sharing in 2.0. | Full i-Account double-entry GL, Form 11/20 demand notices, LPI, auto knock-off, FPX/card/e-wallet. | IoT smart barriers, LPR (RM20k hardware), NFC guard tour, SOS panic button. | Heavyweight strata JMB/MC and gated-township suite; overkill and too costly for volunteer guardless RAs.

## GU125 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.1 Malaysian Community Platform Landscape (October 2026)

Condo Master + Veemios




Comet Catcher Sdn Bhd

[cite: 31] | Condo Master: RM500/mo (
≤
300
≤300 units) up to RM1,200/mo (1,000–1,199 units) + RM300 setup + 8% SST. Veemios: RM0.75/unit/mo (min RM500/mo, free with Condo Master). | Native mobile app (EN, BM, ZH). | Full JMB/MC accounting, e-billing, payment gateway, e-invoice add-on. | QR visitor gate checks, blacklisting, overnight parking. | Built strictly for stratified JMBs/MCs; no guardless RA verification or neighbor micro-marketplace.

## GU126 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.1 Malaysian Community Platform Landscape (October 2026)

CondoOS




Teh C Labs

[cite: 31] | RM2, RM4, or RM7 per unit/mo with a RM500/building minimum. | Modern web/mobile interface (v0.1 early stage). | Double-entry ledger + billing in RM4 Operations plan. | Visitor management in RM4 plan. | Targets modern strata buildings (RM500/mo floor excludes small RAs).

## GU127 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.1 Malaysian Community Platform Landscape (October 2026)

Laksana.ai & Rumika

[cite: 31] | Laksana.ai: RM89 / RM149 / RM299 per mo (no guardhouse). Rumika: RM0 / RM29 / RM79 / RM149 per mo (launching 2027). | Web / WhatsApp-first lightweight workflows. | Laksana has FPX/DuitNow collections; Rumika focuses on visitor/place logs. | No guardhouse in Laksana; host-controlled arrival pings in Rumika. | Price-competitive for small RAs, but lack integrated ROS transparency ledgers, food pre-order slots, and KRT/SRS patrol validation.

## GU128 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.2 Testable Differentiation Hypothesis

Existing market evidence refutes any naive claim that combining billing, WhatsApp notifications, and a marketplace is globally unique: JaGaApp already offers an in-app marketplace, panic button, and billing, Teras (Teras AKAR 1.0) specifically targets ROS-registered Malaysian RAs with browser-based access, WhatsApp reminders, and continuous AGM audit records, and Laksana.ai offers sub-RM150/month guardless FPX and DuitNow collections.   

## GU129 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.2 Testable Differentiation Hypothesis

However, synthesizing the competitor gap analysis yields a sharp, Testable Differentiation Hypothesis for BAiTI: guardless and semi-guarded Malaysian landed Residents' Associations (100–400 houses) reject RM500–RM1,200/month condo platforms (JaGaApp, i-Neighbour, Condo Master, CondoOS) due to cost and hardware lock-in, and suffer low voluntary fee collection (<50%) because residents distrust spreadsheet accounting and refuse to install dedicated mobile apps. By combining a zero-install mobile-first web SPA plus WhatsApp Utility reminder loop (ST05/ST06), a PDPA-redacted real-time ROS Transparency Ledger (ST07), and an address-verified neighbor food pre-order and micro-marketplace (ST10/ST11/ST14) at a flat RM129/month SaaS tier (ST15), BAiTI can test whether transparent fund accounting and daily neighbor utility increase a pilot RA's voluntary monthly fee collection rate by 
≥
20
≥20 percentage points within 90 days while achieving 
≥
60
%
≥60% household verification without requiring a guardhouse.   

## GU130 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

As identified in CF-30 (C21), the blueprint's assumption in 03_ARCHITECTURE.md §12 that Fly.io Singapore with Managed Postgres costs US$5–$10/month is invalidated by October 2026 pricing. Because a Spring Boot 3.3.5 JVM application with HikariCP, Actuator, and Flyway requires at least 1 GB to 2 GB of RAM to avoid Linux OOM-killer termination under load, and Fly.io's Managed Postgres Basic starts at US$38.00/month, actual hosting options in the Singapore / Malaysia region must be re-baselined.   

## GU131 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

Compute + PostgreSQL Hosting (Singapore) | US$16.39/mo (~RM72) on Fly.io SG (2GB App Machine $12.70 + 256MB PG Machine $2.19 + 10GB Volume $1.50) OR US$27.00/mo (~RM119) on AWS Lightsail / DigitalOcean SG with Managed Postgres ($12 VM + $15 Managed DB) | US
42.15
–
𝑈
𝑆
42.15–US52.48/mo (~RM185–RM231) using Managed PostgreSQL (DO/Lightsail 2GB Managed DB $30 + 2GB/4GB App VM, or Fly.io Managed PG Basic $38 + 2GB App $12.70) | Fly.io Oct 1, 2026 pricing; AWS Lightsail; DigitalOcean.

## GU132 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

Object Storage (StorageService for Receipts/Proofs & pg_dump) | US$0.00/mo (within Cloudflare R2 Free Tier: 10 GB-month storage, 1M Class A writes, 10M Class B reads, free egress) | US
0.15
–
𝑈
𝑆
0.15–US0.45/mo (~RM1–RM2) (
10
–
30
 GB
10–30 GB above free tier @ $0.015/GB-month, zero egress fee) | Cloudflare R2 Pricing (Oct 1, 2026).

## GU133 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

Meta WhatsApp Cloud API (Utility Templates Only) | ~RM24.70/mo (~438 Utility messages @ RM0.0564 / US$0.0140 per delivered message; 0 BSP fee) | ~RM247.00/mo (~4,380 Utility messages across 10 communities @ RM0.0564, passed through or bundled into SaaS tier) | Meta Malaysia Rate Card (Apr / Oct 2026).

## GU134 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

Payment Gateway (Billplz Basic Plan) | RM0/mo fixed; RM1.25 + 8% SST (RM1.35) per FPX B2C payment (absorbed by RA or passed to payer) | RM0/mo fixed (or RM999/yr per high-volume RA for RM0.75 FPX) | Billplz Pricing (Oct 2026).

## GU135 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

Domain & Wildcard TLS (*.baiti.my or *.baiti.app) | ~US
2.00
–
𝑈
𝑆
2.00–US3.00/mo (~RM10–RM13) (annual domain registration amortized + Let's Encrypt / Cloudflare DNS) | ~US
2.00
–
𝑈
𝑆
2.00–US3.00/mo (~RM10–RM13) | Fly.io / Cloudflare DNS.

## GU136 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

Total Monthly Platform Operating Cost | ~RM107 to RM156 / month | ~RM445 to RM493 / month (generating RM1,290–RM2,490/mo revenue at RM129–RM249/community = 62%–80% gross margin) | Synthesized from verified Oct 2026 vendor rates.

## GU137 | 8. Competitor Analysis, Cloud/Integration Cost Modeling, and Pilot Validation | 8.3 Cloud Infrastructure and Operational Cost Model (October 2026)

An earlier cross-workspace research note suggested an RM30/month (~US$6.80) hosting ceiling. As the verified vendor rate cards demonstrate, RM30/month cannot cover a 24/7 2GB JVM application plus a managed PostgreSQL database on any major cloud provider in 2026. However, evaluated on a per-community unit-economics basis, onboarding just two paying RAs at RM129/month (ST15) reduces BAiTI's net infrastructure cost per tenant below RM25/month while preserving full managed database reliability and automated Cloudflare R2 off-site backups.   

## GU138 | 9. Staged Implementation Plan, Dependency Gates, and Recovery

To respect the two-person part-time capacity constraint (CON-3: ~12 hours/week combined between Faisal and Anep) and enforce the non-negotiable G-RLS isolation gate, the implementation roadmap is organized into five sequential stages. No stage may begin until its predecessor's Definition of Done (DoD) is evidenced by captured command output.   

## GU139 | 9. Staged Implementation Plan, Dependency Gates, and Recovery

Stage 0: Baseline Reconciliation & Runtime Proof




(Fixes C01–C10, CF-25–CF-29; closes P02–P04 DoD) | 1. Fix local Docker Desktop daemon (WSL2 / engine pipe).




2. Preserve local working-tree fix in V18__complaint_updates.sql (user_id).




3. Author RolePermission.java (C04), add @Immutable to Payment/ActivityLog (CF-28), fix Complaint.updates (CF-29), and author V29__fix_platform_rls_and_actors.sql (C05, C06, C09, C10, C23).




4. Author missing MigrationIT.java, ArchitectureTest.java, and *RepositoryIT.java; remove fail-on-missing-locations: false from application.yml (CF-25). | Local Docker daemon running (docker version exit 0). | Pos: ./mvnw verify passes HealthIT, MigrationIT (V1–V29 apply cleanly, 27+ tables exist), ArchitectureTest, and *RepositoryIT (including RolePermission insert under RLS).




Neg: Raw JDBC query as baiti_app with app.current_tenant = '' (empty string) returns 0 rows without throwing a UUID syntax exception (C06). | 18–24 hrs




(~1.5–2 weeks) | Local Git working tree only; if V29 fails in Testcontainers, iterate V29 locally before committing. Never edit V1–V28 (except committing the pre-existing V18 working-tree fix after confirming no external DB has applied V18).

## GU140 | 9. Staged Implementation Plan, Dependency Gates, and Recovery

Stage 1: Security, Tenancy Core & CI/FE Rails




(P05 slices 5a–5e, P06, P07 with Bilingual ms+en) | 1. Implement TenantContext, TenantAwareDataSource (with connection eviction on RESET failure), @TenantId resolver (5a).




2. JWT auth (15m HS256) + rotating refresh cookie (5b).




3. Multi-role RBAC (users_roles) + ResidentScopeGuard (5c).




4. SuperAdmin plane (/api/admin/**) + atomic onboarding with community_type (5d).




5. TenantIsolationIT (I-1–I-9 + pool bleed/reset-failure tests) (5e).




6. GitHub Actions CI (P06) + React 18 SPA Shell (P07) with both ms.json (BM) and en.json (C20) and Jackson BigDecimal-as-string (D-F2). | Gate G-RLS: I-1 through I-9 100% green in ./mvnw verify.




Gate G-ANEP: Anep ratifies D-A1–D-A7. | Pos: Tenant A user sees only A's rows (I-1); SuperAdmin onboards RA_LANDED tenant atomically (201); React shell switches between /home and /console for dual-role AJK (ST02) in Bahasa Malaysia.




Neg: Tenant A requesting B's UUID -> 404 (I-2); JWT claim 
≠

= subdomain/header -> 401 (I-4); mid-onboarding failure rolls back 100% (I-9). | 48–64 hrs




(~4–5.5 weeks) | Pre-production stage; if refresh-token rotation causes multi-tab race lockouts (RR-8), toggle break-glass env flag AUTH_REFRESH_ROTATION_ENABLED=false.

## GU141 | 9. Staged Implementation Plan, Dependency Gates, and Recovery

Stage 2: Dual-Profile Property, Address Verification & Public Comms




(Adapted P08, P09, P15 for ST02, ST03, ST04) | 1. Property CRUD (P08) supporting STREET_LORONG (Jalan/Fasa) + unit coordinates and fee_enrollment_status (Plane 5).




2. Resident self-registration (UNVERIFIED), document upload to StorageService (Cloudflare R2 / local FS), and AJK Verification Queue (ST02, ST03) with 7-day auto-purge of proof files.




3. Announcements (P15) with PUBLIC_UNVERIFIED projection (ST04, C13) vs verified ALL/OWNERS/TENANTS. | Stage 1 DoD + G-RLS green. | Pos: Unverified signup sees PUBLIC_UNVERIFIED announcements (200); uploads proof -> AJK approves -> status becomes VERIFIED -> unlocks full ALL announcements.




Neg: Unverified user requesting ALL announcement -> 404; AJK attempting to approve own unit's residency -> 403; immediately after AJK revokes verification (REVOKED), user's existing 15-min JWT is blocked from verified endpoints (403, resolving C24). | 42–56 hrs




(~3.5–4.5 weeks) | Forward-only DB migrations; feature-flag address_verification per tenant so strata JMBs that pre-register owners by office staff can bypass self-signup review.

## GU142 | 9. Staged Implementation Plan, Dependency Gates, and Recovery

Stage 3: Automated Billing, Direct Gateway, WhatsApp & Transparency




(Adapted P10, P17, P11/P12, P18 for ST05, ST06, ST07, ST15, ST16) | 1. Manual Finance (P10) + payment_adjustments (C12) + PaymentConcurrencyIT.




2. MonthlyBillingJob (1st of month 00:05 MYT for enrolled units) + OverdueBillsJob (ST05).




3. Direct-to-RA Billplz / toyyibPay FPX & DuitNow QR integration (payment_intents, signed webhook handler, gateway fee split ST16).




4. transactional_outbox + Meta WhatsApp Cloud API Utility reminders (ST06) with opt-in & paid/disputed suppression.




5. Transparency Ledger (ST07, C18: community_funds, fund_expenses with dual-AJK approval and redacted receipts).




6. Complaints/Maintenance (P11/P12) + Production Go-Live (P18) with nightly R2 pg_dump restore drill. | Stage 2 DoD + Pilot RA ROS Certificate & Billplz API credentials verified. | Pos: PaymentConcurrencyIT (2 parallel payments/webhooks on same bill -> 1 succeeds, 1 rejects/idempotent, balance never negative). MonthlyBillingJob skips OPTED_OUT_NON_MEMBER units. Verified Resident views Redacted Transparency Summary (200).




Neg: Tampered Billplz webhook signature -> 401; Treasurer attempting to approve own recorded expense (chk_dual_control_expense) -> 409; bill marked PAID or DISPUTED sends 0 WhatsApp reminders. | 64–84 hrs




(~5.5–7 weeks) | Webhook & Job Safety: Gateway disable switch reverts UI to manual bank-transfer proof upload (P10 baseline) instantly without downtime. Pre-deploy pg_dump backup + tested restore_drill.sh before DNS cutover.

## GU143 | 9. Staged Implementation Plan, Dependency Gates, and Recovery

Stage 4: Guardless Marketplace, Vouching & Gated Safety Pilot




(ST08–ST14, ST17) | 1. Micro-Marketplace (ST10, ST11) with CPETTR 2024 seller disclosures, BM descriptions, MOH Reg. 30/31 food-handler attestation, atomic pre-order slot caps, and DITAJA pinned listings (ST17).




2. Local Service Directory (ST12), Structured Positive Neighbor Vouching (ST14), and Non-Commercial Parent Carpool Bulletin (ST13).




3. Gated Safety Pilot: Static-coordinate Opt-In SOS (ST08) with 5s hold & tel:999 banner + 2-person GPS-validated QR Patrols (ST09). | Stage 3 Live in Pilot RA + Safety Pilot Gate (≥15 opted-in responders, ≥80% unit coordinates, legal disclaimer signed). | Pos: Concurrent food pre-orders for last slot -> exactly 1 succeeds (201), 1 gets 409. SOS drill pages only opted-in responders within 500m and logs acknowledgements.




Neg: Food listing without MOH Reg. 30/31 attestation -> 422; same-unit neighbor vouch -> 409; patrol QR scan from 300m away or with only 1 patroller -> 422; carpool post containing child age/name fields -> 400. | 60–80 hrs




(~5–6.5 weeks) | Each module (marketplace, sos, patrol, carpool_bulletin) is independently controlled by tenants.enabled_modules JSONB flag; any module can be disabled per community in 
<
5
<5 seconds without redeploying code.

## GU144 | 9. Staged Implementation Plan, Dependency Gates, and Recovery | 9.1 Explicit Non-Goals (Out of Scope to Protect Delivery Capacity)

To prevent the two-developer team from stalling before the first pilot launch, four major boundaries are explicitly excluded from Stages 0 through 4. First, BAiTI will not perform platform escrow or multi-party marketplace split settlement; the platform will never hold, pool, or disburse resident or seller funds in BAiTI's own bank account, avoiding BNM Merchant Acquiring registration under the Financial Services Act 2013. Second, BAiTI will never perform continuous background GPS tracking of residents' personal devices for ST08 (SOS), relying strictly on static verified house coordinates and opted-in responders. Third, no native iOS or Android App Store build will be undertaken during Stages 0 through 3; the mobile-first React 18 PWA combined with Meta WhatsApp Cloud API Utility notifications serves residents without App Store installation friction (mirroring Teras's proven adoption model), while preserving the DOM-free hook guardrails in FRONTEND_FOUNDATION_v1.md §9.4 for a post-pilot React Native wrapper. Fourth, neither the external 3–5 km self-serve ad network (ST18) nor the cross-workspace procurement, policy LLM, and statutory reserve proposals (BT-M01, BT-A1, and BT-A2) will be built until at least five active communities are live in production.   

## GU145 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

While this report provides safe, reversible engineering defaults for every gap, the following 12 concrete business and legal questions must be answered by the stakeholder and collaborators (Faisal and Anep) during consolidation before locking the Stage 2–4 work orders:   

## GU146 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q1 | Pilot Customer Identity & Legal Form | Is the first pilot community a landed Residents' Association (RA) registered under ROS (Societies Act 1966), a gazetted KRT/SRS under JPNIN (Rukun Tetangga Act 2012), or a strata JMB/MC (Strata Management Act 2013)? How many houses/units does it have? | Configure Stage 2/3 for a 150–300 house ROS-registered Landed RA using the Dual-Profile schema (community_type = 'RA_LANDED').

## GU147 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q2 | Definition of "Hybrid" | Does "Hybrid Neighborhood App" mean (a) serving both landed RAs and strata condos, (b) combining RA governance/security with hyper-local commerce, or (c) operating across both guarded and guardless phases? | Support all three via tenants.community_type, has_guardhouse, and enabled_modules JSONB flags.

## GU148 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q3 | Address Verification Evidence & SLA (ST02/ST03) | What proof of residency will the AJK accept (e.g., utility bill header, tenancy agreement, or existing ROS member roster import), and can an existing AJK bulk-import pre-verified households at launch? | Support both CSV roster pre-seeding by AJK at onboarding (instant VERIFIED) and self-signup with 7-day auto-purged proof upload.

## GU149 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q4 | Voluntary Fee Liability & Non-Members (ST05) | In the pilot RA, are monthly fees billed only to registered RA members, or to all consenting households in a guarded scheme? How should non-paying/non-member households be treated regarding SOS and Marketplace access? | Bill only units with fee_enrollment_status in ('ACTIVE_MEMBER', 'VOLUNTARY_CONTRIBUTOR'). Allow all VERIFIED residents to use SOS (safety is communal) while restricting free Marketplace selling or gate convenience to paying members if approved by the RA's AGM.

## GU150 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q5 | Gateway Merchant Account & Fee Absorption (ST05/ST16) | Does the pilot RA already have an official ROS bank account to register directly with Billplz or toyyibPay, and will the RA absorb the RM1.00–RM1.35 FPX fee or pass it to the resident on the invoice? | Onboard the RA directly onto Billplz Basic (RM0/yr); make gateway_fee_mode (ABSORBED_BY_RA vs PASSED_TO_PAYER) a per-tenant setting.

## GU151 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q6 | Transparency Redaction Depth (ST07) | Do residents expect to see uploaded PDF/image receipts for RA expenses, or only ledger line items? Who on the AJK is responsible for redacting personal bank account / IC numbers before upload? | Require dual-AJK approval (Bendahari records, Pengerusi approves) with an explicit checkbox confirming PII redaction on uploaded vendor receipts.

## GU152 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q7 | WhatsApp Sender Ownership (ST06) | Should arrears reminders come from a single shared BAiTI Official WhatsApp Business Account (WABA) (simplest onboarding; RM0.0564/msg rebilled to RA) or individual WABA numbers per RA? | Use one shared BAiTI WABA number for v1.0 pilot (including the community name in the Utility template header), avoiding per-RA Meta Business Manager verification delays.

## GU153 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q8 | SOS Responder Recruitment & Liability (ST08) | Who in the pilot taman will commit to acting as the Safety AJK and initial opted-in responders, and is the committee comfortable launching Billing/Comms first while running SOS as a Stage 4 opt-in pilot? | Gate SOS activation behind the Stage 4 readiness checklist (
≥
15
≥15 opted-in responders + live drill + tel:999 mandatory banner).

## GU154 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q9 | Patrol Statutory Authority (ST09) | Does the pilot neighborhood operate a gazetted JPNIN Skim Rondaan Sukarela (SRS) or an informal RA night watch, and who owns the lamp posts (TNB vs Majlis/PBT) where QR stickers will be placed? | Default to Informal RA Community Watch mode (no stop-and-inspect powers displayed; 2-person shift + 50m GPS check) unless JPNIN SRS approval reference is entered.

## GU155 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q10 | Marketplace Payment & Food Hygiene Enforcement (ST10/ST11) | Are stakeholders aligned that Marketplace orders in v1.0 use direct buyer-to-seller payment (DuitNow QR / cash on pickup) and that home food sellers must attest to MOH Food Handler & Typhoid compliance? | Enforce direct buyer-to-seller settlement and mandatory Reg. 30/31 + CPETTR 2024 seller attestations.

## GU156 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q11 | Carpool Scope (ST13) | Given APAD (Act 715) and child-safeguarding risks, does the stakeholder accept replacing automated child carpool matching with a non-commercial Parent Commute Introduction Bulletin? | Implement only the zero-child-PII Parent Bulletin (or omit ST13 entirely if the pilot RA does not prioritize it).

## GU157 | 10. Unresolved Stakeholder Questions Requiring Consolidation Sign-Off

Q12 | SaaS Pricing, Hosting Budget & Anep Alignment (ST15) | Does the pilot RA accept a RM99–RM149/month subscription (plus WhatsApp Utility pass-through), does Faisal approve the ~US$16–$27/month (~RM72–RM119/mo) Singapore hosting budget (replacing the outdated RM30/mo assumption), and has Anep reviewed FRONTEND_FOUNDATION_v1.md? | Price Guardless RA tier at RM129/month; deploy pilot on AWS Lightsail SG ($27/mo) or Fly.io SG self-managed PG + R2 ($16.39/mo); record Anep's sign-off on D-A1–D-A7 before starting P07.

## GU158 | 11. Verification Limits and Epistemic Boundaries

To ensure complete transparency for the consolidation step, the table below records the exact verification boundaries of this report, distinguishing what was established from primary sources versus what remains unverified due to environment or access constraints:   

## GU159 | 11. Verification Limits and Epistemic Boundaries

BAiTI Codebase, Schema & Git State | Verified via supplied-file inspection of BAITI_CONTEXT_FOR_GEMINI.md and BAITI_SOURCE_APPENDIX.md (178 files, SHA-256 digests, full SQL V1–V28 text, full Java entity/config/test text, blueprint 00–08, and offline mvn -o test-compile log). | Runtime execution against PostgreSQL 16: Not executed because dockerDesktopLinuxEngine is down on the host machine. Starting Docker and running ./mvnw verify with the new MigrationIT and TenantIsolationIT (I-1–I-9) will settle runtime behavior.

## GU160 | 11. Verification Limits and Epistemic Boundaries

Applied Flyway History (V18 Dirty State) | Verified that committed V18 had duplicate updated_by columns (invalid SQL) and that the working tree renames the actor FK to user_id matching ComplaintUpdate.java. | Whether any local Docker volume (baiti_pgdata) or external database ever recorded a flyway_schema_history row for V1–V17 or V18. Running SELECT version, checksum, success FROM flyway_schema_history; on the dev container once Docker starts will settle it.

## GU161 | 11. Verification Limits and Epistemic Boundaries

Malaysian Primary Statutes & Case Law | Verified statutory provisions and appellate holdings for Societies Act 1966 (s.2, s.14(1), s.41), Au Kean Hoe [2015] 4 MLJ 204 (FC), Lim Keng Jit / Chow Hau Mun v MBPJ [2023] (CA), Persatuan Penduduk Taman Bangsar [2023] 2 MLRA 425, Strata Management Act 2013 (s.8, 21, 25, 34, 35, 52, 59, 60(3)(b), 105, 123; PD1 v SCP Assets 2025 MLJU 2051), PDPA Amendment Act 2024 (Jan/Apr/Jun 2025 phases, s.12A/12B, Circular 2/2025), Rukun Tetangga Act 2012 (s.8, 15–21, 25, 26) & Amendment Act 2026 (Act A1789), Food Hygiene Regulations 2009 (Reg. 30, 31(1)), CPETTR 2024 (KPDN), Land Public Transport Act 2010 (Act 715), and Financial Services Act 2013 (BNM Merchant Acquiring PD). | Legal Counsel Opinion: Statutory and case-law verification in an engineering report is not a substitute for formal Malaysian legal counsel representation. Specific local council (PBT / Majlis) Guarded Neighbourhood guidelines vary by municipality (e.g., MBPJ vs MBSJ vs DBKL vs Majlis Bandaraya Seremban) and must be checked against the pilot taman's exact municipality.

## GU162 | 11. Verification Limits and Epistemic Boundaries

Third-Party Vendor & Cloud Pricing (Oct 2026) | Verified October 2026 published rate cards for Meta WhatsApp Cloud API (Malaysia Utility RM0.0564 / US$0.0140–$0.0161; Marketing RM0.3467; Oct 1, 2026 service reply cap of 1,000 free/mo), Billplz (Basic RM0/yr, FPX RM1.25, DuitNow QR 1.5%; Standard RM999/yr, FPX RM0.75), toyyibPay (FPX RM1.00), Curlec (FPX 1.5%/min RM1, T+2), Stripe MY (3% + RM1), Cloudflare R2 (10GB free, $0.015/GB-mo, $0 egress), Fly.io (Oct 1, 2026 RAM increase to $6/GB/mo; Managed PG Basic $38/mo), AWS Lightsail ($12 2GB VM, $15 Managed PG), and DigitalOcean ($15.15 Managed PG). | Exact custom enterprise quotes for unpublished competitors (Teras, MyTaman, GPROP, CSS Home) and whether the pilot RA qualifies for non-profit / charity fee waivers with specific payment gateways.

## GU163 | 12. Conclusion and Strategic Synthesis

BAiTI possesses a rigorously engineered architectural blueprint and a clean, compile-verified Spring Boot 3.3.5 and PostgreSQL 16 foundation (V1–V28 and 55 Java source files) that already addresses the most unforgiving requirement in multi-tenant SaaS: database-enforced tenant isolation via dual roles (baiti_migrator and baiti_app) and Row-Level Security.   

## GU164 | 12. Conclusion and Strategic Synthesis

The stakeholder's preliminary "Hybrid Neighborhood App" draft (ST01–ST19) identifies a genuine, underserved gap in the Malaysian market: while condominium JMB/MC platforms cluster at RM500 to RM1,200+ per month and rely on guardhouse hardware, landed Residents' Associations (Persatuan Penduduk) struggle with low voluntary fee collection, spreadsheet distrust, and WhatsApp group chaos. By adopting Option 2 (Bounded Dual-Profile Platform on the Existing Stack), fixing the static schema and RLS contradictions (C01–C24 and CF-25–CF-30) in Stage 0, separating residency verification from voluntary fee liability, integrating direct-to-RA FPX/DuitNow gateways and Meta Cloud API Utility reminders, and enforcing strict statutory guardrails around the PDPA 2024 Amendment, ROS financial transparency, MOH food hygiene, and child safeguarding, Faisal and Anep can deliver a high-trust, legally defensible Malaysian community platform without discarding a single line of working backend code.   

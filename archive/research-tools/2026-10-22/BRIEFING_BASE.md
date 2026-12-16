# BAiTI: neutral project briefing and stakeholder research assignment

**Snapshot date:** 22 October 2026, Asia/Kuala_Lumpur. **Brief ID:** BAITI-2026-10-22-v1.
**Status:** evidence pack for independent research; no revised product scope is approved by this report.
**Project:** BAiTI, previously MyComunity. **Repository:** `projects/baiti/` under the Development workspace.
**Revision:** `ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`, branch `main`, with existing local changes listed below.

## 1. Why this briefing exists

Faisal asked for an exhaustive reconstruction of BAiTI's planning and implementation, searching the entire Development root for related material, so Gemini and Codex can independently research the same problem. A stakeholder has supplied an initial Malay-language draft for a hybrid neighborhood/RA application. That draft may conflict with the condominium-oriented baseline. Improvements are invited, but each must carry a justification. Codex will consolidate the independent reports into a later implementation plan.

This document supplies common evidence and questions. Codex's recommendations are deliberately in the separate `CODEX_INDEPENDENT_RESEARCH.md`; Gemini should form its own conclusions before reading that report. The original stakeholder message is reproduced below. The full sanitized project-source companion is `BAITI_SOURCE_APPENDIX.md`.

Authority distinctions:

- **Observed:** directly inspected current files, Git metadata or fresh command output.
- **Historical:** a dated source reports a decision or execution. This preserves provenance, not current runtime proof.
- **Planned:** a blueprint, packet or proposal describes future behavior.
- **Reasoned concern:** static evidence suggests a failure; its settling integration test has not run.
- **Unknown:** evidence is missing or the applicable business decision has not been made.
- **Stakeholder draft:** user-supplied input dated this review; explicitly preliminary, not an instruction to replace the product or stack immediately.

No deployment, commercial adoption, live database contents, production Flyway ledger, collection rate, safety outcome, or market demand was established. The review created research artifacts and refreshed the project resume pointer. Application source, migrations and infrastructure definitions were preserved.

## 2. Discovery scope and completeness limits

The physical root examined was `C:/Users/asbou/Desktop/Work/Development`. It contains independent application repositories, shared engineering material, research, archives, private files, and generated artifacts. This is not one Git repository.

The metadata traversal examined **139,174 files, 17,212 subdirectories and 8,873,865,955 logical bytes**, including hidden folders and ignored files. It recorded no traversal errors. One symbolic link was not followed: `workspace/implementation-2026-10-17/private/python/cpython-3.11-windows-x86_64-none`. The new review folder was excluded to prevent the scan indexing its own growing outputs.

Content discovery then read **9,334 eligible text files outside BAiTI**, finding **56 files with BAiTI/MyComunity/Anep-project references**. It did not read secret/environment/private content, Git object payloads, dependency trees, application storage, build output, browser traces or log stores as product requirements. One file exceeded the 4 MiB content-scan ceiling: `projects/Sen2Nal/.mypy_cache/3.11/numpy/__init__.data.json` (7,079,776 bytes), generated NumPy type-check cache rather than a BAiTI development artifact. File paths for all of these areas were still included in the root metadata inventory. Archive-container metadata was inventoried (116 eligible candidates); unrelated CREAMS/Portfolio trace and backup containers were not unpacked. Compressed private historical manifests were not treated as current implementation sources. This is a thorough current-workspace discovery, not a claim to inspect inaccessible cloud material, every Git blob, or every compressed payload.

The BAiTI authored/local artifact manifest contains **178 files**, excluding `.git/` internals and `backend/target/`. Of those, `.claude/settings.local.json` was inventoried by path only as potentially sensitive local configuration. `.env.example` was recognized as a configuration contract, but its literal values are omitted from the shareable source appendix. Two 19-byte `.memsearch` stubs and zero-byte directory placeholders are accounted for. The appendix contains **165 nonempty, selected project text files**; it excludes local settings, environment-example values, memory stubs, the PDF binary and placeholders. A collaborator email in original project documents is replaced with a redaction marker in that appendix. Original file hashes refer to original bytes, before that redaction.

Git's all-local-ref path history contains **174 unique historical paths**; `.gitmessage` is the only one absent from the current working tree. Its deletion predates this review. Shared commit guidance now lives in `standards/COMMIT_MESSAGES.md`; this review does not restore or remove the historical file.

Evidence: `evidence/ROOT_SCAN_SUMMARY.json`, `PROJECT_FILE_MANIFEST.csv`, `EXTERNAL_REFERENCE_MANIFEST.json`, `GIT_HISTORICAL_PATHS.json`. The exhaustive root path list is `ROOT_FILE_INVENTORY.local.ndjson`; it is local evidence and is unnecessary for Gemini. File-level inventory and summaries follow this briefing.

## 3. What BAiTI was designed to do

The approved historical baseline describes a multi-tenant SaaS platform for condominium/apartment/community management. One deployment serves multiple customer communities; each is a software tenant. A renting resident is a different meaning of the word tenant. UI language should call the software tenant a community.

The original value proposition combines property records, residents, staff permissions, bills and recorded payments, complaints, maintenance, facilities, announcements/events, visitors, notifications and an activity trail. The intended paying organizational user was the management office. Resident self-service reduces office visits and exposes the resident's own bills and requests.

The original v1.0 includes authentication/RBAC, property setup, resident records, manually recorded finance, complaints and maintenance. Facilities, community communications, visitor handling and fuller notifications/jobs are v1.x. React Native and real payment processing are later directions. In particular, the baseline says **payments are recorded, not processed, in v1.0**. A database table for a later module does not mean that module is shipped.

The new draft changes both the organizational audience and release priorities: RA committees in neighborhoods, including places without guards; address-verified membership; automatic monthly invoicing; payment gateways; WhatsApp reminders; financial transparency; SOS; volunteer patrol checkpoints; neighborhood commerce; carpool matching; and monetization. It is possible to preserve the software-tenancy foundation while revisiting product assumptions. Whether this is a replacement initial market, a second community profile, or a broad hybrid product remains undecided.

## 4. Collaborators, decisions and chronology

The repository names **Faisal** as backend/architecture lead and **Anep** as frontend lead. `meeting/05_OUTCOME.md` records Faisal's confirmation of the proposed collaboration and stack. It explicitly permits reopening affected decisions if Anep later differs; it is not a new direct interview with Anep.

| Date/source | Recorded development | Present interpretation |
|---|---|---|
| Original ERD; PDF file dated March 2026 in older inventory | MyComunity relational community-management model | Historical domain input. Direct PDF inspection confirms 23 table boxes. |
| 2026-04-01 imported session prompt | Stack options; initial scaffolding proposal | Superseded; do not execute its rename/push instructions. |
| `MyComunity_PLAN.txt`, 2026-04-08 | Spring Boot/PostgreSQL/React SDLC plan | Earlier stack and engineering rationale; corrected by blueprint. |
| `meeting/01` through `04` | Collaboration agenda, stack rationale, framework refreshers | Reference sources, not completed application behavior. |
| 2026-05-10 AI archive | Context protocol, assumptions, empty bug/test templates | Many pre-code statements are now stale. |
| 2026-05-19 audit and launch prompt | Delivery gaps and BAiTI rename | Explains SRS/analysis/architecture/testing/packet creation. |
| June migration prompts | Cross-workspace handoff and old zero-code state | Historical; duplicate BAiTI master prompt found in Archive and core import. |
| 2026-07-07 blueprint and meeting outcome | Nine blueprint documents and 19 packets; stack/name/MVP ratified by Faisal | Existing implementation authority pending deliberate requirement revisions. |
| 2026-07-08 bootstrap | Backend skeleton authored; commit `794a641`; full runtime verification Docker-gated | Current repository contains that foundation. |
| 2026-07-25 frontend strategy | Draft role-shaped SPA surfaces, journeys and design contracts | Untracked planning document; no frontend exists. |
| 2026-08-23/24 P03 and P04 session records | V1-V28 migrations, JPA entities/repositories, compilation | Files and commits exist; no database application or full test proof inferred. |
| 2026-10-16 workspace reorganization | Repository moved to `projects/baiti`; existing local work retained | Current physical path is confirmed. Old rename-pending statements are stale. |
| 2026-10-17 through 21 workspace research | State/support/isolation/exact-money recommendations and later procurement ideas | Proposals/reviews; no matching added BAiTI feature implementation found. |
| 2026-10-22 this review | Stakeholder intake, root discovery, source reconstruction, fresh offline compilation | Research evidence; no product implementation. |

Historical decisions recorded in `meeting/05_OUTCOME.md`: multi-tenancy from day one; existing MVP split; Spring Boot/Java/PostgreSQL/React; Faisal/Anep ownership; private repository target `FaisalHanafi98/baiti`; Fly.io Singapore as intended deployment target; BAiTI naming; MYR only with a currency column; EN initially with i18n scaffolding. Domain purchase, actual hosting provisioning, present provider costs and region suitability were not verified. The new draft's Node.js/Python examples do not themselves revoke the existing stack decision.

## 5. Current repository state and verified build boundary

Existing dirty state at review entry:

```text
 D .gitmessage
 M CLAUDE.md
 M backend/src/main/resources/db/migration/V18__complaint_updates.sql
 M docs/ai-context/01_CURRENT_STATUS.md
 M docs/ai-context/ENGINEERING_HANDOVER_2026-07-08.md
 M docs/plans/EXECUTION_PLAN_v1.md
?? docs/ai-context/02_SESSION_HISTORY/2026-10-16_workspace_reorganization.md
?? docs/plans/FRONTEND_FOUNDATION_v1.md
```

These are pre-existing changes, not changes authored by this research task. The V18 local change is material: the actor FK is renamed from `updated_by` to `user_id`, and an index on `user_id` is added. The committed V18 version also declares a base `updated_by` audit column; the old actor spelling collides with it. The working tree has already separated them. Its motivation, approval and application to any database are not inferred. Preserve it and determine actual Flyway history before deciding how to fix shared/applied history.

Static counts from the working tree:

| Artifact | Observed count/state | Meaning |
|---|---|---|
| Main Java source files | **55** | Authored backend foundation. |
| `@Entity` classes | **25** | Maps 25 entity tables; the 26th relation is the role-permission join table. |
| Spring Data repository interfaces | **24** | `ComplaintUpdate` is reached through complaint updates collection; join table has no standalone entity. |
| Flyway SQL files | **28**, V1-V28 | 26 `CREATE TABLE` statements, plus extension/grant baseline and RLS pass. |
| Test Java files | **1**, `HealthIT.java` | Two `@Test` methods: context load and anonymous health check. |
| Business controllers/services | **0 / 0** | No end-to-end business workflows in current Java source. |
| Frontend directory/package | **Absent** | React stack is a plan. No screenshots or UI behavior can be verified. |
| GitHub workflow directory | **Absent** | CI design exists; no workflows observed. |
| JWT filter, TenantContext, tenant-aware pool wrapper/resolver | **Absent** | Planned P05 security/tenancy core, not completed protections. |
| Gateway, WhatsApp, billing scheduler, SOS, patrol, marketplace, carpool, ad/subscription modules | **Absent** | No implementation found in the reviewed working tree. |

Fresh command: `mvn -o test-compile` from `projects/baiti/backend` using installed Maven 3.9.16. **Exit 0, BUILD SUCCESS, 11.813 s**, 55 main sources and one test source compiled. It also ran the configured Spotless **check**, not `spotless:apply`. The project targets Java 17; the machine's compiler is Temurin JDK 21.0.11. The wrapper declares Maven 3.9.9; the installed Maven was used to stay offline and avoid bootstrap downloads.

This did **not execute tests**. `HealthIT` is a Failsafe integration test and is excluded from Surefire unit tests. A bare `mvn test` with no ordinary unit test classes would not prove the integration path. `mvn verify` was not run because a read-only `docker version` check failed to connect to `dockerDesktopLinuxEngine`; client version 29.5.3 exists, but the Linux engine pipe is unavailable. No Docker service was started, container created, application booted or database queried. Logs are `evidence/MAVEN_TEST_COMPILE.log` and `DOCKER_VERSION.log`.

## 6. Existing technical architecture: intent versus code

### 6.1 Modular monolith and client

`docs/blueprint/03_ARCHITECTURE.md` and ADR-0002 prescribe one Spring Boot deployable, one React SPA and one shared-schema PostgreSQL cluster. Backend packages are organized by feature. Intended layering is controller -> service -> repository -> entity, with DTO records at API boundaries. This avoids distributed transactions and the operating overhead of microservices for two part-time developers.

The code has the entity/repository and configuration layer only. No controller/service/DTO implementation, generated OpenAPI artifact or client generator output was found. ArchUnit is a dependency, but there is no ArchUnit test source enforcing the documented boundaries. Repository interfaces are currently public; claims that package boundaries are enforced should remain planned.

POM baseline: Spring Boot **3.3.5**, Java target **17**, springdoc **2.6.0**, ArchUnit **1.3.0**, Spotless **2.43.0**, Google Java Format **1.21.0**, JaCoCo **0.8.12**, Dependency-Check **10.0.4** in the optional `ci` profile. Dependencies include MVC, validation, actuator, Spring Security, JPA, Flyway/PostgreSQL support, PostgreSQL driver, Prometheus registry, Lombok and Testcontainers. JWT/bucket4j is deferred. JaCoCo agent/report wiring exists, but there is no active coverage-check execution or current coverage result. Dependency declarations are not evidence of completed features or security scans.

Planned client: React 18, TypeScript, Vite, React Router, TanStack Query for server data, Zustand for session/UI state, React Hook Form + Zod, Tailwind/Headless UI, Axios and react-i18next. Server-generated OpenAPI should produce TypeScript types. The frontend draft proposes resident `/home`, management `/console`, later guard `/gate`, and separate platform `/admin` surfaces within one app. Resident journeys are mobile-first while management is desktop-oriented. Token-based tenant theming, accessible error/empty/loading states, and DOM-free reusable hooks are proposals, not installed components.

### 6.2 Identity, roles and tenant isolation

Intended global principals live in `super_admins`; tenant users live in `users` with exactly **one role** each. Per-tenant `roles`, `permissions` and `roles_permissions` support Admin, Manager, Resident and Guard defaults. Super Admin must be isolated from tenant RBAC. Own-record authorization is separate from tenant isolation: a resident should not read another resident's private information merely because both share a community.

The planned three layers are:

1. Signed JWT `tenantId` must match the tenant resolved from the dev header or production subdomain.
2. Hibernate `@TenantId` uses a `TenantContext` and identifier resolver to scope/stamp JPA work.
3. PostgreSQL policies compare each row's `tenant_id` with `app.current_tenant`.

The exact GUC is **`app.current_tenant`**. Existing contracts do not use `app.current_tenant_id`. `TenantAwareBaseEntity` declares `@TenantId` but its resolver/context is absent. `DataSourceConfig` returns an ordinary Hikari datasource with a P05 wrapper TODO. The desired wrapper sets session context when a connection is borrowed and clears it before reuse, also handling missing/invalid context, exceptions and reset failure. `SET LOCAL` is not an interchangeable substitute outside a real transaction.

The two existing database roles are **`baiti_migrator`** (schema owner/Flyway) and **`baiti_app`** (non-owner runtime, `NOBYPASSRLS`). They must not collapse into one role. V28 authors ENABLE+FORCE RLS on 24 tenant tables and on `tenants`/`super_admins`. The owner/admin access path needs reconciliation; see the issue register. Authenticated foreign-tenant resource requests are intended to produce neutral **404** responses. Authentication mismatch is **401**; same-tenant insufficient permission can be **403**. These are distinct cases.

### 6.3 Authentication and security intent

Planned access tokens: HS256, 15-minute TTL, user/tenant/role/permission/jti claims. Refresh tokens: opaque random values, stored hashed, rotating families with reuse detection, seven-day baseline. Browser access token lives in memory; refresh token uses an HttpOnly/Secure/SameSite cookie scoped to refresh; a body-token path was proposed for future mobile. Cookie/CSRF/origin and logout behavior still need consistency review. Permission changes with up to a 15-minute claim lag were historically accepted, but the new verification-revocation and safety workflows may require faster checks.

Current `SecurityConfig` only permits anonymous `/actuator/health` and requires authentication elsewhere. It does not implement JWT, RBAC or the platform plane. `JpaConfig` supplies an empty auditor, pending security wiring. Health details are configured `always`; this is a skeleton setting to review before external exposure. Application profiles separate runtime and Flyway credentials; no production connection was attempted.

### 6.4 Events, storage, jobs and financial data

Existing plans use in-process events for audit/notification side effects, with explicit tenant IDs across async boundaries. No durable outbox is implemented. The architecture already states that stronger delivery requirements should introduce an outbox before a broker. The draft adds money notifications and SOS, whose loss/retry requirements must be considered separately from best-effort logs.

`StorageService`, protected proof downloads, upload size/type enforcement and production object storage are planned, not built. The current finance model uses **NUMERIC(12,2)** and Java **BigDecimal**. P10 requires amounts serialized as decimal **strings**; frontend D-F2 still calls for a formal serialization decision. No DTO/Jackson/OpenAPI implementation currently proves this contract. Do not silently widen all amounts or change rounding without a stated business need.

## 7. Database and domain reconstruction

The current DDL authority is `docs/blueprint/04_DATABASE_DESIGN.md`, with observed divergences tracked separately. The one-page original PDF contains **23 relations**, not the 22 repeatedly stated in older material. The blueprint adds `tenants`, `super_admins` and `refresh_tokens`, making **26**. Naming/spelling, enum, normalization, tenancy and audit changes are intentional corrections; the PDF is historical evidence rather than migration input.

General schema conventions: UUID identifiers; TIMESTAMPTZ for instants and DATE for calendar concepts; TEXT+CHECK for domain statuses; CITEXT for case-insensitive email/slug uniqueness; tenant-scoped uniqueness and indexes; explicit FK behavior; nullable audit UUIDs, with real FKs for meaningful actor references. `roles_permissions` is a composite-key exception to the usual entity ID. A standalone FK to a target ID does not itself prove same-tenant relationship integrity.

| Domain | Relations | Important baseline rules and current limits |
|---|---|---|
| Platform | `tenants`, `super_admins` | Community slug/name/status; separate platform password principal. No RA legal-entity profile or SaaS plan/billing implementation. |
| Access | `permissions`, `roles`, `roles_permissions`, `users`, `refresh_tokens` | Per-tenant permission catalog intended in code; one role per user; active/inactive account; forced-password-change flag; rotating-token persistence shape. Catalog/auth services absent. |
| Property | `blocks`, `units` | Every unit requires a block. Unit number unique per tenant/block, occupancy status and floor text. No street/landed address or geofence model. |
| Residency | `residents`, `family_members` | Resident links a unit and optional user, OWNER/TENANT, ACTIVE/MOVED_OUT; one active residency per portal user. Family records have age/contact, not login credentials. No address-review status, review evidence, appeal, expiry or multi-community membership workflow. |
| Finance | `payment_methods`, `bills`, `payments` | Bills against units, first-day billing month, due date, type/currency/amount/status; one per tenant/unit/month/type. Positive recorded payments reference resident, bill, method, receipt and proof key. No scheduler, payment intent/event/refund/settlement or expense ledger. |
| Issues | `complaint_categories`, `complaints`, `complaint_updates`, `maintenance_requests` | Complaint history and separate maintenance workflow; actor naming drift in V18; no implemented transition services. |
| Facilities | `facilities`, `facility_bookings` | Facility state/capacity; date plus text slot; partial unique prevents identical active slot labels. Arbitrarily overlapping, differently named slot strings are a separate limitation. |
| Communications | `announcements`, `events` | Audience ALL/OWNERS/TENANTS; event interval. No explicit unverified/public/moderated commercial audience. |
| Visitors | `visitor_pre_registrations`, `visitors` | Codes, date, host, entry/exit history. Guardhouse workflow planned for v1.x. No patrol rounds/checkpoints. |
| System | `notifications`, `activity_logs` | In-app notification/read state and tenant audit metadata. No channel consent/preferences/delivery attempts or global audit table. |

Migration order:

```text
V1     citext and default grants
V2-V3  tenants, super_admins
V4-V8  permissions, roles, roles_permissions, users, refresh_tokens
V9-V12 blocks, units, residents, family_members
V13-V15 payment_methods, bills, payments
V16-V19 complaint_categories, complaints, complaint_updates, maintenance_requests
V20-V23 facilities, facility_bookings, announcements, events
V24-V27 visitor_pre_registrations, visitors, notifications, activity_logs
V28    RLS policies and append-only runtime grant revocations
```

All 26 table definitions exist in SQL; this is not proof they have ever been successfully applied. There is no `MigrationIT` in the test tree. Current database identities, Flyway checksums, prior installations and recovery paths remain unknown. Never edit a migration on the assumption that compile success established it is unapplied.

Key intended state machines:

- Complaint: OPEN -> IN_PROGRESS -> RESOLVED -> CLOSED; rejection path and reopening rules must be reconciled between SRS, analysis and frontend draft.
- Maintenance: PENDING -> APPROVED -> IN_PROGRESS -> COMPLETED; rejection from pending.
- Bill: UNPAID/OVERDUE -> PAID when approved recorded payments cover amount; cancellation rules; overpayment rejected with a locked bill transaction.
- Facility booking: PENDING -> APPROVED/REJECTED, with cancellation; immutable history and overlap enforcement need behavior tests.
- Visitor pre-registration: PENDING -> USED/EXPIRED/CANCELLED; code single-use and date-valid.

Payment grants revoke UPDATE/DELETE; audit grants do likewise. Existing plans describe compensating financial corrections, but payment CHECK constraints require positive amounts and there is no modeled reversal/refund linkage. Do not assume full correction accounting exists merely from the word append-only.

## 8. Testing, deployment and operational intent

The permanent G-RLS gate is I-1 through I-9. No feature packet should begin until real PostgreSQL isolation evidence exists. Required controls include A sees A, B sees B, A cannot access B; foreign IDs produce 404; claim/slug mismatch is rejected; no-context SQL reads/writes fail closed; runtime role is non-owner/NOBYPASSRLS; async context is correct; onboarding rolls back atomically. Pool reuse, exception, rollback and reset-failure cases are necessary extensions already discussed in later workspace research.

Backend test plan: JUnit/Mockito units, PostgreSQL Testcontainers integration, ArchUnit structure, exact-money/concurrency assertions and authorization matrix. Frontend: Vitest/RTL, generated contracts, user journeys and later Playwright. Targets such as backend 70%, frontend 60%, API p95 <200 ms, route bundle <250 KB and uptime 99.5% are **targets**, not measurements. Scale statements conflict: 20k total units appears in quality/SRS, while database estimates use 50 communities x2,000 units=100k. Neither workload is verified. Do not turn a design estimate into a capacity claim.

Planned production: Docker artifacts, static React hosting, PostgreSQL, CI, retained images, manual production release approval and forward-only database fixes. Backup objective: nightly dumps, 30-day retention, RPO 24 h, RTO 4 h, tested restore before launch. No Dockerfiles, CI workflows, restore evidence, deployment or uptime result were observed. Fly.io SG is a historical target, not a current costed hosting decision. Existing comparative provider prices/regions are dated and need fresh verification before choosing a host.

## 9. Existing execution packets and actual status

| Packet | Existing purpose/dependency | Evidence-calibrated state |
|---|---|---|
| P00 | Environment verification | Historical records exist; Java/Maven currently usable; Docker engine unavailable. |
| P01 | Repo/governance bootstrap | Repository and governance exist; Git location current. |
| P02 | Backend skeleton after P01 | Authored and committed; fresh compile passes; runtime DoD not established. |
| P03 | V1-V28 after P02 | Authored/committed, V18 locally modified; applied/runtime status unknown. |
| P04 | Entities/repositories after P03 | 25 entities + join mapping, 24 repositories; fresh compilation only. |
| P05 | Tenancy/auth/RBAC/admin/onboarding after P04 | Not implemented; G-RLS remains unproven. |
| P06 | CI after P05 | Planned; no workflow files. |
| P07 | Frontend shell after P05 and collaborator alignment | Planned; no frontend. |
| P08 | Property after P05/P07 | Entity/schema material only. |
| P09 | People after P08 | Entity/schema material only. |
| P10 | Finance after P09 | Entity/schema material only; gateway explicitly excluded. |
| P11 | Complaints after P09 | Entity/schema material only. |
| P12 | Maintenance after P09 | Entity/schema material only. |
| P13 | Dashboards/observability after P10-P12 | Planned. |
| P18 | Deployment/go-live after P13 and hardening | Planned; numbering intentionally precedes v1.x execution. |
| P14 | Facilities after P18 | Schema/entities only, feature later. |
| P15 | Community after P18 | Schema/entities only; new draft pulls public announcements earlier. |
| P16 | Visitors after P18 | Schema/entities only; relevance changes for guardless pilot. |
| P17 | Notification center/overdue jobs after P18 | Notification entity only; scheduled billing/WhatsApp absent. |

P03/P04 authored completion does not establish that P02's runtime dependency gate was satisfied. Preserve the distinction instead of restarting or claiming every packet's DoD is complete. The new draft needs a proposed revision to priorities and work orders, not an undocumented skip through the old packets.

## 10. Neutral contradiction and uncertainty register

These entries are inputs for both reviewers. They are not authorization to repair source or schema.

| ID | Evidence/conflict | What would settle it |
|---|---|---|
| C01 | README/CLAUDE still say pre-code/P02, while files/commits show P03/P04 authored. Status files contain both stages. | Use dated static counts and fresh execution evidence in one current resume section. |
| C02 | Archive protocol requests `08_DOC_ALIGNMENT/deviation_register.md`, which is absent. Two other alignment files exist. | Correct the resume pointer later; schema deviation register actually lives in blueprint 04 section 9. |
| C03 | Old 22/23-table arithmetic versus 23 PDF boxes, 26 SQL tables and 25 entity classes. | PDF/SQL count and role-permission join mapping explain the numbers. |
| C04 | Role's `@ManyToMany` joins only role_id/permission_id; join DDL also requires tenant_id with no default. | Positive permission-assignment integration test with real RLS and explicit pivot tenancy design. |
| C05 | Blueprint relies on migrator ownership as privileged admin access, yet V28 FORCEs RLS; super_admins has no policy, tenants has SELECT only. | Deliberate privilege/function/policy design and real login/onboarding positive tests without weakening runtime isolation. |
| C06 | `current_setting(...,true)::uuid` covers a never-set NULL, but reset/reused connection behavior can involve an empty string. Wrapper absent. | Fresh/cleared/malformed context probes and safe reset-failure handling. |
| C07 | Single-ID FKs do not explicitly carry tenant_id; row policies constrain the referencing row. | Raw-SQL and application foreign-tenant association tests; determine composite-key/validation requirements. |
| C08 | V18 actor is user_id in local SQL/entity, updated_by in blueprint/committed SQL; prior checksum/application unknown. | Preserve dirty work; inspect authorized DB history later, then approve a versioned correction path. |
| C09 | Event creator shares audit `created_by`, while auditor returns empty; required actor cannot yet be supplied by security. | Persist-event test after actor mapping/auditing contract is established. |
| C10 | ActivityLog Java ipAddress is String; DB is INET. No runtime schema validation evidence. | Real Hibernate validation/persistence test; do not label compatibility established from compilation. |
| C11 | Async audit failure is allowed by the old SRS; new financial/safety accountability may demand durable delivery. | Define required events and durability by use case, including replay and loss handling. |
| C12 | Payments are positive-only; text promises compensating corrections without a modeled reversal. | Refund/reversal/credit adjustment contract and accounting tests. |
| C13 | ALL announcement audience concerns resident type, not explicitly unauthenticated/unverified visibility. | Define safe public content projection and tests with both verified and unverified users. |
| C14 | Existing resident is single-unit ACTIVE/MOVED_OUT; new draft needs address verification and possible moves/dual committee+resident capabilities. | Membership/verification state machine and permission model. |
| C15 | Landed RA neighborhoods versus mandatory block->unit structure; no address/geofence/coordinates. | Confirm first pilot property form, address authority and membership rules. |
| C16 | Guardless focus versus pickup at guard post and existing guard UI. | Make pickup infrastructure/community capabilities explicit. |
| C17 | Manual finance v1.0 versus monthly automatic invoices plus FPX/QR. | Revise finance scope, settlement ownership and idempotent job/payment contracts. |
| C18 | Receipts/payments model versus real-time funds/expense transparency. | Define opening balances, funds, expenses, approvals, reconciliation and resident disclosure. |
| C19 | Optional later notifications versus early public announcements/WhatsApp/SOS. | Separate routine communication, urgent alerts and consent/delivery requirements. |
| C20 | Old EN-only delivery and no marketplace versus Malay audience and new commercial disclosures. | Pilot language validation and applicable marketplace legal review. |
| C21 | Old scale/cost/support assumptions differ across documents. | Cost/workload/support evidence at the actual proposed deployment revision. |
| C22 | Cross-workspace procurement/AI/arrears additions described as proposed; current BAiTI has no matching classes/tables. | Require attributable source/tests for any implementation claim; do not import other projects' status. |
| C23 | Global security/admin audit is planned but `activity_logs.tenant_id` is NOT NULL. | Specify global event store/access path and test unscoped authentication/admin events. |
| C24 | Generic permission claim lag may allow previously verified residents to act after revocation. | Define freshness/server-side status checks for sensitive actions; add stale-token denied cases. |

## 11. Related materials found elsewhere in Development

The appended cross-workspace manifest accounts for all 56 matching files. Their relevance varies: some preserve application evidence, others only mention BAiTI in a workspace table.

Material sources:

- `core/knowledge/imported/orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md`: early stack-choice prompt; old naming/table count and push/scaffold tasks are superseded.
- `Archive/Migration PROMPTS/Baiti MASTER_SESSION_MIGRATION_PROMPT.md` and matching `core/knowledge/imported/migration-prompts/` file: byte-identical historical handoff, with old zero-code/folder facts and substantial unrelated personal/workspace context. Only BAiTI-relevant context is needed for the external review.
- `core/prompts/audits/baiti-frontend-foundation.md`: original frontend planning assignment; explains why `FRONTEND_FOUNDATION_v1.md` exists. Its pre-code language is stale for the backend, still consistent with no frontend.
- Root `.memsearch/memory/2026-05-19.md`: cross-project prioritization recollection; historical context, not current implementation proof.
- `workspace/reorganization-2026-10-16/`: manifests, verification and second-opinion pack for the move. Useful for preservation/location provenance; older broad inventories are not current counts.
- `workspace/research-review-2026-10-17/`: original external report, local evidence, decisions and reconciliation. Relevant themes: preserve application work; verify stack lifecycle; don't mistake declared DB versions for running databases; avoid unproven memory/cost promises.
- `workspace/reels-improvement-2026-10-19/REELS_IMPROVEMENT_PLAN.md`: BT03 state reconciliation, BT01 actual tenancy gates, BT02 exact-money/API contract. Additional **BT-M01** vendor/procurement, **BT-A1** scoped policy lookup/assistant, **BT-A2** arrears/statutory/reserve planning are **proposals**. These do not appear as implemented BAiTI business modules in current code.
- Shared standards/skills/reviewer definitions mention BAiTI's approval/RLS gates. They are engineering policy, not product requirements or evidence of a running service.
- Portfolio's August lightsail/streamlining session mentions aligning documentation with BAiTI. It does not establish BAiTI deployment or development completion.

There is no basis to merge procurement, a local policy LLM, or statutory notices into the new neighborhood MVP merely because they appear in cross-workspace suggestions. Review each against the stakeholder's actual problem and capacity.

## 12. Stakeholder draft as received

The following is the user-supplied draft, preserved without substantive rewriting. It is an initial proposal; improvements need justification.

<!-- STAKEHOLDER_DRAFT_INSERT -->

## 13. Requirement-to-baseline map for independent review

The 19 IDs below cover the draft's 18 bullets plus its architecture paragraph. “Geofencing” also appears in a heading, but has no explicit rule; it is an unresolved dimension rather than an assumed implementation mandate.

| ID | Draft item | Existing baseline/code | Main question |
|---|---|---|---|
| ST01 | Super Admin manages system and registered neighborhoods | Separate platform principal and tenant model planned; admin APIs absent | What platform support/data access is actually required? |
| ST02 | RA Admin verifies addresses, manages finance/security | Admin/Manager permissions planned; no address verification or RA security workflows | Committee roles, conflicts of interest, finance approval authority? |
| ST03 | Verified Resident may pay dues, SOS, sell | Resident entity exists; no verification state/endpoint/services | Is verification per household, person or membership, and when is it revoked? |
| ST04 | Unverified Resident reads public neighborhood announcements only | Announcements entity exists, no public/unverified projection | What is safe to disclose, and how is a community joined/chosen? |
| ST05 | Automatic invoices every 1st; DuitNow QR/FPX | Bill schema/entity exists; manual issue/payment baseline; no gateway/job | Who owes what, timezone, retry, eligibility, provider/account ownership? |
| ST06 | Periodic friendly WhatsApp arrears reminders | In-app notification persistence shape only; jobs/channel later | Consent, sender ownership, templates, cost, pause when paid/disputed? |
| ST07 | Real-time funds balance and expense receipts | Bills/payments are not expense/bank accounting | Which balance, whose approvals, how fresh, what redaction? |
| ST08 | SOS to 10 nearest neighbors plus safety AJK | No implementation, addresses/coordinates/subscriptions absent | Nearest by home or device; willing responders; acknowledgment/failure? |
| ST09 | QR lamp-post patrol checkpoints | Visitor QR is a different workflow; no patrol model | KRT/SRS authority, physical permission, scan authenticity and offline handling? |
| ST10 | Porch or guard-post pickup, zero courier | No commerce/orders/pickup model | Guardless pickup option, address privacy, disputes/no-shows? |
| ST11 | Food preorders/time slots | No listings/inventory/reservations | Capacity, cutoffs, cancellations/refunds, food seller obligations? |
| ST12 | Local service directory | No provider model | Listing versus booking/payment, eligibility/moderation and evidence? |
| ST13 | School carpool matching | No model; family records are not safeguarding workflow | Parent consent, child privacy, insurance/licensing applicability, matching scope? |
| ST14 | Neighbor-vouched reputation | No reviews/vouch evidence model | What was verified; abuse/retaliation/appeals and review eligibility? |
| ST15 | Affordable RA SaaS subscription | No plan/invoice/entitlement module | Payer, price willingness, support costs and suspension policy? |
| ST16 | Small transaction/gateway fee | No payment processing or fee ledger | Who pays; gateway permission; fees/refunds/disclosure; direct seller settlement? |
| ST17 | Paid promoted/pinned local posts | Announcements are official comms, not ad inventory | Labeling, moderation, refund/expiry and emergency priority? |
| ST18 | Outside-business ads within 3-5 km | No advertiser/campaign/location model | Business location validation, relevance, privacy and community approval? |
| ST19 | Suitable stack and third-party integrations | Existing Spring Boot/PostgreSQL/React decision and partial Java code | Evaluate retain/adapt/rewrite with evidence, not examples treated as a mandate. |

## 14. Decisions still requiring stakeholder evidence

These are research questions to resolve in consolidation; research need not wait for every answer.

1. **First customer:** one real RA, a JMB/MC, a registered KRT/SRS, or several? Landed, strata, mixed? How many homes and active administrators? Who has authority to contract and approve dues?
2. **Meaning of hybrid:** hybrid property types, online/offline operations, RA plus commerce, or another intended meaning?
3. **Membership and verification:** verification evidence accepted, authorized reviewers, review turnaround, rejects/appeals, moves, renters, owners living elsewhere and multiple communities.
4. **Fee obligation:** liable person/household/property, association membership versus occupancy, exemptions, arrears/disputes, proration, approved fee schedules and opening balances. Do not assume every occupant legally owes an RA bill.
5. **Money ownership:** RA merchant/bank account, sellers' accounts, provider onboarding eligibility, refunds, chargebacks, fees, tax/e-invoice applicability and who performs reconciliation.
6. **Transparency:** aggregate reports versus full receipts; who can see vendor/person/bank details; approval and redaction policy.
7. **SOS:** responsible response organization, recruitment/consent, incident radius, reliability target and operational fallback. Is a safety pilot acceptable before launch?
8. **Patrol:** actual KRT/SRS participation, checkpoint ownership/location permission, safe volunteer procedures and evidence expectations.
9. **Marketplace:** classified listings only or actual on-platform orders and money? Food/service obligations, moderator capacity, pickup custody, disputes and seller exit.
10. **Carpool:** parent introductions only or booking/paid transport? Child information, trusted contacts, safeguarding and local operating requirements.
11. **Commercial viability:** acceptable RA subscription, whether fees discourage payment, transaction/WhatsApp volumes, hosting/support/backups budget and service hours. An earlier workspace research ceiling was RM30/month; its applicability to this expanded commercial BAiTI service must be confirmed, not silently assumed.
12. **Delivery:** Anep's current involvement, available engineering hours, first pilot date, primary language(s), devices/connectivity and required accessibility support.

## 15. Common independent research assignment

Both reviewers should use **this same briefing, stakeholder original and source appendix**. Gemini should explicitly state it has supplied-file access rather than direct access to the local repository or runtime. Codex has direct local evidence; that difference must remain visible in confidence labels.

Please return a dated report covering:

1. Reconstruct the existing product and actual implementation boundary; identify errors or omissions in this briefing with evidence.
2. For **every ST01-ST19**, classify retain/adapt/add/defer/reject/needs evidence. Give user value, relevant source, engineering impact, failure modes, acceptance cases, uncertainty and why your disposition improves the draft.
3. Compare three product directions: adapt current platform for an RA-first pilot; add explicitly bounded community capabilities for RA and strata; rewrite in another stack. Include reuse costs and evidence that would change your recommendation.
4. Establish user/household/property/community identity and access states. Keep tenant isolation, user permissions, residency verification, association membership and fee liability distinct.
5. Define billing and payment states, exact money, idempotency, refunds/corrections, settlement reconciliation, expense transparency and merchant ownership.
6. Assess official WhatsApp integration and provider terms, monthly pricing assumptions, consent and reminder suppression. Explain why ordinary chat automation is or is not suitable with sources.
7. Define SOS operational boundaries, responder selection, privacy, acknowledgements, stale/offline behavior, test mode and measurable pilot gates. Do not promise automatic access to all neighbors' live location.
8. Define patrol, pickup/preorder, services, neighbor reviews, carpool and monetization boundaries. Separate buildable pilot value from legal/safety/operational unresolved issues.
9. Verify relevant Malaysian primary authorities and current provider documentation. Distinguish legal text, regulator guidance, provider marketing and your inference. Record inaccessible or merely indexed sources. No legal compliance claim from model agreement.
10. Propose a schema concept and API/workflow examples, identify migration risks, preserve applied history, and address C01-C24. Do not supply commands to mutate unidentified databases.
11. Provide a small release sequence with dependency gates, observable positive/negative tests, non-goals, resource/cost estimates and recovery. Use ranges and explicit assumptions; no fabricated benchmark or completion percentage.
12. Compare official competitor features and identify a testable differentiation hypothesis. Do not call the combination unique without evidence.

Required output structure: executive decision; evidence baseline; complete requirement matrix; contradictions and findings with source locations; justified options/tradeoffs; proposed product/data/architecture; integration/legal/privacy research; costs and pilot validation; staged implementation plan; unresolved stakeholder questions; sources and verification limits. Preserve a separate independent report before consolidation.

## 16. Consolidation and implementation handoff contract

Codex will ingest Gemini's full original report, preserving its bytes and provenance. Every recommendation will receive an ID and a disposition: adopt, revise, experiment, defer, reject, duplicate or insufficient evidence. The consolidation must account for all ST requirements and all material reviewer disagreements; agreement alone is not evidence.

For each accepted change, state the source requirement, old behavior, proposed behavior, source paths, roles/data affected, dependency, testable permitted/denied cases, migration/recovery plan, cost and unresolved gate. Changes to SRS/schema/architecture/packets should be made in their owning documents after the product decisions are resolved. This research pack is a dated dossier, not a competing permanent blueprint.

The user has appointed Codex as implementation consolidator. Current authorization is research, documentation and later reconciliation. It is not automatic approval for a backend rewrite, applied-migration edit, production change, purchase, commit/push, vendor contact or message campaign. BAiTI commits require Faisal's approval of the concrete commit message; pushes require explicit instruction. The next implementation work order must be bounded to the accepted slice and preserve existing local changes.

## 17. How to use the files

- **Normal Gemini input:** `BAITI_CONTEXT_FOR_GEMINI.md` (assembled version of this briefing with the exact stakeholder message and file-level inventory). It is self-contained for the initial review.
- **Deep source review:** also supply `BAITI_SOURCE_APPENDIX.md`; it carries the selected original project text, including full authoritative blueprint, packets and backend source. The ERD's text transcription and table count are incorporated into the briefing evidence; the original PDF can be supplied if visual inspection is needed.
- **Keep independent initially:** `CODEX_INDEPENDENT_RESEARCH.md` and local evidence logs. Share Codex's research only after Gemini has produced its first independent report, unless intentionally requesting a critique instead.
- **Local audit:** `evidence/` and `scripts/` retain inventories, hashes, logs and reproducible discovery. Private/root inventories and unrelated personal context are not required external input.

The rest of the assembled context file is generated from this dated snapshot: per-file summaries for all 178 project artifacts; all 56 cross-workspace reference dispositions; selected primary code excerpts; and legacy PDF text. These sections describe source contents rather than prove runtime correctness.

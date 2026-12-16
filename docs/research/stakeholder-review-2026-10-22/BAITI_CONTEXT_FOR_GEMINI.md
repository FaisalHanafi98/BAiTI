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

~~~~text
Hybrid Neighborhood App - Business Logic

1. Pengesahan Identiti & Tahap Akses (Trust & Geofencing)

  - Super Admin: Urus tetapan sistem dan senarai taman berdaftar.
  - RA Admin (AJK Persatuan Penduduk): Sahkan alamat rumah penduduk, urus kewangan, dan pantau isu keselamatan.
  - Verified Resident: Penduduk yang disahkan alamatnya oleh RA. Layak bayar yuran, guna butang SOS, dan berniaga di Marketplace.
  - Unverified Resident: Penduduk baru daftar. Hanya boleh lihat pengumuman umum taman.

2. Modul Pengurusan RA (Guardless Focus)

  - Kutipan Yuran Auto (Digital Billing): Invois dijana automatik setiap 1hb; sokongan bayaran melalui DuitNow QR dan FPX.
  - Peringatan Automatik: Notifikasi mesra dihantar secara berkala melalui WhatsApp untuk kurangkan tunggakan yuran.
  - Tabung & Rekod Telus (Transparency Ledger): Paparan baki akaun masa nyata (real-time) dan senarai resit perbelanjaan untuk tingkatkan kepercayaan penduduk.
  - Butang SOS / Panik Kejiranan: Amaran kecemasan terus dipancarkan kepada 10 jiran terdekat dan AJK keselamatan taman.
  - Laporan Rondaan Rukun Tetangga: Checkpoint digital menggunakan imbasan QR di tiang lampu terpilih.

3. Modul Marketplace Mikro Komuniti

  - Logistik Tanpa Orang Tengah (Zero-Courier): Urus niaga menggunakan konsep ambil sendiri di rumah penjual (porch pick-up) atau pos pengawal.
  - Pre-Order Makanan Home-Cooked: Tetapan slot masa dan tempahan awal untuk elak pembaziran stok penjual makanan rumah.
  - Direktori Servis Tempatan: Senarai tukang paip, tukang rumput, kelas tuisyen, dan pengasuh dalam kawasan taman.
  - Sistem Matchmaker Carpool: Padanan ibu bapa untuk kongsi kenderaan hantar anak ke sekolah yang sama.
  - Vouched by Neighbor: Sistem reputasi/ulasan berasaskan pengesahan jiran sekampung, bukan rating awam luar.

4. Model Perniagaan & Monetisasi

  - Langganan SaaS kepada RA: Caj bulanan berpatutan kepada Persatuan Penduduk untuk penyelenggaraan sistem.
  - Gateway / Transaksi Fee: Caj perkhidmatan minimum untuk setiap transaksi bayaran yuran atau pesanan marketplace.
  - Promosi / Pin Post Berbayar: Pilihan kepada penjual tempatan untuk iklankan produk di bahagian atas papan kenyataan.
  - Iklan Perniagaan Luar: Ruang iklan untuk perniagaan sekitar 3km–5km dari taman (bengkel, klinik, kedai runcit).

Seni Bina Sistem (System Architecture): Pilih timbunan teknologi (tech stack) yang sesuai (contoh: Node.js, Python, PostgreSQL, React). Tentukan sama ada sistem memerlukan integrasi pihak ketiga (seperti payment gateway Billplz/FPX atau sistem SMS).


REMEMBER THESE ARE VERY INITIAL DRAFT, if we can improve we will improve but must make justification

~~~~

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


## Appendix A. All 178 project artifacts, file by file

Paths below are workspace-relative. Counts/hashes describe the pre-review snapshot. Outlines are structural extraction from source; they are not runtime validation.

### `projects/baiti/.claude/settings.local.json`

Local tool settings; path/size only, content deliberately not inspected or exported.

Bytes: 1950; SHA-256: not read: local settings.

### `projects/baiti/.env.example`

Configuration-variable contract. Literal example values excluded from the shareable source appendix.

Bytes: 1184; SHA-256: 87c800258579f52a3ae95040728118f86750c52a90d000ed697b8cd1248ae20f.

### `projects/baiti/.gitattributes`

Line-ending and file treatment configuration.

Bytes: 333; SHA-256: ab2a40caed63b345233c33b6c5dfe757a26847bd825c7e5290378c11019aa0dc.

### `projects/baiti/.gitignore`

Repository exclusions for dependencies, generated files and local secret/configuration data.

Bytes: 463; SHA-256: f64a53abee07185cdcc9635ce75b587725d7791268351533b9ca1f1a6722acda.

### `projects/baiti/.memsearch/memory/2026-05-10.md`

19-byte historical session marker; no substantive project requirements.

Bytes: 19; SHA-256: ecc16d8bbf264fad3aae38ef04f24e59db398ea75f80caf9a88084f1be461b15.

### `projects/baiti/.memsearch/memory/2026-06-02.md`

19-byte historical session marker; no substantive project requirements.

Bytes: 19; SHA-256: b5201150e4439abf0d7795a96d92fcae4cdc53a1a5079a36f6c2d64e59362386.

### `projects/baiti/AGENTS.md`

Agent entry point, archive resume protocol, schema authority and approval/isolation rules.

Bytes: 1086; SHA-256: a3128c5db932f16566277458d60dbcf82c18dc5a4ba6ad4635c1f62230fac826.

- On session start
- Hard floor (even if you read nothing else)

### `projects/baiti/backend/.mvn/wrapper/maven-wrapper.properties`

Maven wrapper distribution version and bootstrap URL contract.

Bytes: 287; SHA-256: 06176702d76897d7223cbf74e4e08dfff7215fefc91050c9c6d25b1460af7457.

### `projects/baiti/backend/mvnw`

Unix Maven wrapper bootstrap; not evidence Maven/application ran.

Bytes: 11790; SHA-256: cae96cef89ebea3531221f4ae17c23cf8edf67d00eae8306d4186ae1bbed4d02.

### `projects/baiti/backend/mvnw.cmd`

Windows Maven wrapper with historical single-quote path handling repair.

Bytes: 8634; SHA-256: e44dd0f7334bccc2aa5e76f2443744eb5a46bfb8559839f229837c839d23d22d.

### `projects/baiti/backend/pom.xml`

Actual Spring Boot 3.3.5/Java 17 dependency/build/plugin declaration; integration tests use Failsafe.

Bytes: 9399; SHA-256: 0fd6c104591b3ab27187d1027312ea9637a3be15907b10e1c94f5277801988bc.

### `projects/baiti/backend/src/main/java/my/baiti/BaitiApplication.java`

Spring Boot application entry point.

Bytes: 626; SHA-256: 5bb9778aaba65d3a77627877e077af84aeedfcd6e77dbb851aca5e3975b87b5f.

### `projects/baiti/backend/src/main/java/my/baiti/common/TenantAwareBaseEntity.java`

Mapped superclass: UUID, @TenantId, timestamps and auditor UUIDs. Resolver/context not yet wired.

Bytes: 1457; SHA-256: 158e15d95c175c884074b710d116a668df1862a4ae04b33d03a2c28dd48499fe.

- private UUID id;
- @TenantId
- private UUID tenantId;
- private Instant createdAt;
- private Instant updatedAt;
- private UUID createdBy;
- private UUID updatedBy;

### `projects/baiti/backend/src/main/java/my/baiti/community/Announcement.java`

JPA entity mapping for announcements; workflow behavior is not implemented by this class.

Bytes: 1265; SHA-256: d920cea2c150146a1fb07d8cc0f6fd201a1ba4215a0e0b1bdaadbc9b421c469f.

- public enum TargetAudience {
- private String title;
- private String content;
- private User postedBy;
- private String attachment;
- private TargetAudience targetAudience = TargetAudience.ALL;
- private Instant postedAt = Instant.now();

### `projects/baiti/backend/src/main/java/my/baiti/community/AnnouncementRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 311; SHA-256: a22942ae8330e64330dc01c892a5d0200aafe32023e79a6075e4c1a802616bba.

- public interface AnnouncementRepository extends JpaRepository<Announcement, UUID> {
- List<Announcement> findByTargetAudience(Announcement.TargetAudience targetAudience);

### `projects/baiti/backend/src/main/java/my/baiti/community/Event.java`

JPA entity mapping for events; workflow behavior is not implemented by this class.

Bytes: 1032; SHA-256: d34846b932dcd32322323539da6ac7e219cfd4f5c384f8ac932d7dcf41a887a3.

- private String title;
- private Instant startDate;
- private Instant endDate;
- private String location;
- private String description;
- private User createdByUser;

### `projects/baiti/backend/src/main/java/my/baiti/community/EventRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 287; SHA-256: 7646f5526793b66482ff5e19a02a53e337e348a12e1acbbebbc31145aac999f6.

- public interface EventRepository extends JpaRepository<Event, UUID> {
- List<Event> findByStartDateAfter(Instant start);

### `projects/baiti/backend/src/main/java/my/baiti/complaints/Complaint.java`

JPA entity mapping for complaints; workflow behavior is not implemented by this class.

Bytes: 1763; SHA-256: fe514527c3a4cfd3acbe191cc2e06ee672f8fcf3f237b378e40cf1eb0a68405a.

- public enum Status {
- private Resident resident;
- private Unit unit;
- private ComplaintCategory category;
- private String title;
- private String description;
- private Status status = Status.OPEN;
- private Instant submittedAt = Instant.now();
- private List<ComplaintUpdate> updates = new ArrayList<>();

### `projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintCategory.java`

JPA entity mapping for complaint_categories; workflow behavior is not implemented by this class.

Bytes: 743; SHA-256: f198b92b2d0c8adebef46693c71f4dcda7ba92724d1e441dc5e8fad10bb18a04.

- private String name;
- private String description;

### `projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintCategoryRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 294; SHA-256: efd834bfa5a9a783e5c26e63abf96c561cd895c16e17f9440f71b8ef6c9d8f39.

- public interface ComplaintCategoryRepository extends JpaRepository<ComplaintCategory, UUID> {
- Optional<ComplaintCategory> findByName(String name);

### `projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 376; SHA-256: 4f12c70abb5dc32aa517ff98e77bc891014cd650a5fa6cfa480afe7451d83154.

- public interface ComplaintRepository extends JpaRepository<Complaint, UUID> {
- List<Complaint> findByResidentId(UUID residentId);
- List<Complaint> findByUnitId(UUID unitId);
- List<Complaint> findByStatus(Complaint.Status status);

### `projects/baiti/backend/src/main/java/my/baiti/complaints/ComplaintUpdate.java`

JPA entity mapping for complaint_updates; workflow behavior is not implemented by this class.

Bytes: 1037; SHA-256: 021262010c01799b9d087ea21cfacafc919e7997777bdea2eb7e8f2be52f7c2f.

- private Complaint complaint;
- private User user;
- private String message;
- private Complaint.Status status;

### `projects/baiti/backend/src/main/java/my/baiti/config/DataSourceConfig.java`

Primary ordinary Hikari app datasource; tenant-aware set/reset wrapper is a P05 TODO.

Bytes: 1998; SHA-256: 65b8ca7e63ce7a0943d7ec9097828d291a68798265519b3c80111eeab94ab55a.

### `projects/baiti/backend/src/main/java/my/baiti/config/JpaConfig.java`

JPA auditing enabled with empty auditor stub pending P05 identity.

Bytes: 555; SHA-256: 7945f63a70154bea9dc7f64a230c5013aef7f6a6f6e8aaa223d353c6b11dfec4.

### `projects/baiti/backend/src/main/java/my/baiti/config/SecurityConfig.java`

Health-only anonymous access skeleton; real JWT/RBAC/admin chains absent.

Bytes: 1106; SHA-256: caf8aff3d31a7cdd1d6cd6bc3a7121d51c08f451a2435d7eab6d518064da05c4.

### `projects/baiti/backend/src/main/java/my/baiti/config/StartupDiagnostics.java`

Startup current_user/context debug query; a log formatter does not prove production role flags.

Bytes: 1511; SHA-256: 16140893e4e3f9078ca0707533014d1d4212ca3018279570009c8c5ab7e90c03.

- private final JdbcTemplate jdbc;

### `projects/baiti/backend/src/main/java/my/baiti/facilities/Facility.java`

JPA entity mapping for facilities; workflow behavior is not implemented by this class.

Bytes: 1085; SHA-256: dbcf2a47b14ef9579a02a7a54291aa86f2d82346bd9484e55a1e5ce0a673a8de.

- public enum Status {
- private String name;
- private String location;
- private Integer capacity;
- private String rules;
- private Status status = Status.AVAILABLE;

### `projects/baiti/backend/src/main/java/my/baiti/facilities/FacilityBooking.java`

JPA entity mapping for facility_bookings; workflow behavior is not implemented by this class.

Bytes: 1386; SHA-256: da3533819016940b2bb9fd899d55687de219f2c9fd73e7940d156f03e94f3325.

- public enum Status {
- private Facility facility;
- private Resident resident;
- private LocalDate bookingDate;
- private String timeSlot;
- private Status status = Status.PENDING;
- private User approvedBy;

### `projects/baiti/backend/src/main/java/my/baiti/facilities/FacilityBookingRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 415; SHA-256: c49c5f13ce3b5c420808291255029c07bd5aff687714fd22ba4fb8d36ace5b94.

- public interface FacilityBookingRepository extends JpaRepository<FacilityBooking, UUID> {
- List<FacilityBooking> findByFacilityIdAndBookingDate(UUID facilityId, LocalDate bookingDate);
- List<FacilityBooking> findByResidentId(UUID residentId);

### `projects/baiti/backend/src/main/java/my/baiti/facilities/FacilityRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 267; SHA-256: a966170d117aac2778c85a7e9a5425cb991e3958a32ea1e64d06853f65cd255d.

- public interface FacilityRepository extends JpaRepository<Facility, UUID> {
- Optional<Facility> findByName(String name);

### `projects/baiti/backend/src/main/java/my/baiti/finance/Bill.java`

JPA entity mapping for bills; workflow behavior is not implemented by this class.

Bytes: 1779; SHA-256: ce8b7fe79eceaaf62dcd1df74040d477b88160169adac8b80bf9d49284f4f762.

- public enum Status {
- private Unit unit;
- private LocalDate billingMonth;
- private String billType = "MAINTENANCE_FEE";
- private String description;
- private BigDecimal amount;
- private String currency = "MYR";
- private Status status = Status.UNPAID;
- private LocalDate dueDate;
- private String cancelledReason;

### `projects/baiti/backend/src/main/java/my/baiti/finance/BillRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 468; SHA-256: e7defbf230b1454cd9f37807372e129dfe0bc3778be3f0dbb848562c0422e9fa.

- public interface BillRepository extends JpaRepository<Bill, UUID> {
- Optional<Bill> findByUnitIdAndBillingMonthAndBillType(
- List<Bill> findByUnitId(UUID unitId);
- List<Bill> findByStatus(Bill.Status status);

### `projects/baiti/backend/src/main/java/my/baiti/finance/Payment.java`

JPA entity mapping for payments; workflow behavior is not implemented by this class.

Bytes: 1269; SHA-256: da003faf460a9c5136e54fc595c492b5c23813e78a0b1de8f2a5e8f73de69c5d.

- private Bill bill;
- private Resident resident;
- private BigDecimal amountPaid;
- private PaymentMethod paymentMethod;
- private String receiptNo;
- private String proofFile;
- private Instant paidAt = Instant.now();

### `projects/baiti/backend/src/main/java/my/baiti/finance/PaymentMethod.java`

JPA entity mapping for payment_methods; workflow behavior is not implemented by this class.

Bytes: 810; SHA-256: 02092d4e64ffc83d91504f0d40264a4e6e660ad1f5260ae4c5c71ba958549f39.

- private String name;
- private String description;
- private boolean isActive = true;

### `projects/baiti/backend/src/main/java/my/baiti/finance/PaymentMethodRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 347; SHA-256: a1a79e9a906b485c09abee150bf9fdab7d11d4330adfefa86dd32944f366875b.

- public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, UUID> {
- Optional<PaymentMethod> findByName(String name);
- List<PaymentMethod> findByIsActiveTrue();

### `projects/baiti/backend/src/main/java/my/baiti/finance/PaymentRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 307; SHA-256: d155ec43f172f3795a7a0da99c75b0d3ea07244f29bf905d787c78cbf7997e19.

- public interface PaymentRepository extends JpaRepository<Payment, UUID> {
- List<Payment> findByBillId(UUID billId);
- List<Payment> findByResidentId(UUID residentId);

### `projects/baiti/backend/src/main/java/my/baiti/maintenance/MaintenanceRequest.java`

JPA entity mapping for maintenance_requests; workflow behavior is not implemented by this class.

Bytes: 1385; SHA-256: a5602deae0a7e68ea86e590a8fd9bb375c3913800f78c3663b23f84f863c9835.

- public enum Priority {
- public enum Status {
- private Unit unit;
- private User requestedBy;
- private String description;
- private Priority priority = Priority.MEDIUM;
- private Status status = Status.PENDING;

### `projects/baiti/backend/src/main/java/my/baiti/maintenance/MaintenanceRequestRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 368; SHA-256: a004d4f9a3cad318833477768bedd416777c612af05f1ceb5d41aa75c8a8d3b4.

- public interface MaintenanceRequestRepository extends JpaRepository<MaintenanceRequest, UUID> {
- List<MaintenanceRequest> findByUnitId(UUID unitId);
- List<MaintenanceRequest> findByStatus(MaintenanceRequest.Status status);

### `projects/baiti/backend/src/main/java/my/baiti/people/FamilyMember.java`

JPA entity mapping for family_members; workflow behavior is not implemented by this class.

Bytes: 863; SHA-256: d2a8e4fd61f7e88393187a4c9c90408ff8a46ebcafa38debf037e93cc942aeb1.

- private Resident resident;
- private String name;
- private String relationship;
- private Short age;
- private String contactNo;

### `projects/baiti/backend/src/main/java/my/baiti/people/FamilyMemberRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 277; SHA-256: 5f155afcc63c815c87cbae484cf30935cddd8955428158ed89e6062fa8d64262.

- public interface FamilyMemberRepository extends JpaRepository<FamilyMember, UUID> {
- List<FamilyMember> findByResidentId(UUID residentId);

### `projects/baiti/backend/src/main/java/my/baiti/people/Permission.java`

JPA entity mapping for permissions; workflow behavior is not implemented by this class.

Bytes: 785; SHA-256: df0552ce2847ed9e7a82ea7d6128762060c415ecf0c565953ddda3f4c5b606dd.

- private String code;
- private String module;
- private String description;

### `projects/baiti/backend/src/main/java/my/baiti/people/PermissionRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 341; SHA-256: 079dfa384e92050cf48ec0d79ade0c30df6b6c7aacf00065d4e2292fefd7cad9.

- public interface PermissionRepository extends JpaRepository<Permission, UUID> {
- Optional<Permission> findByCode(String code);
- List<Permission> findByModule(String module);

### `projects/baiti/backend/src/main/java/my/baiti/people/Resident.java`

JPA entity mapping for residents; workflow behavior is not implemented by this class.

Bytes: 1349; SHA-256: 942488100b3dd7fa037098a04222b40387caedfd0df031b44a75a2bed05ad4f0.

- public enum ResidentType {
- public enum Status {
- private User user;
- private Unit unit;
- private String name;
- private String phone;
- private String email;
- private ResidentType residentType;
- private Status status = Status.ACTIVE;

### `projects/baiti/backend/src/main/java/my/baiti/people/ResidentRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 366; SHA-256: 1217ffdac4e00c965d51ba5de9deb0883f6a56aad438f3b7f6571db84aeb18f7.

- public interface ResidentRepository extends JpaRepository<Resident, UUID> {
- List<Resident> findByUnitId(UUID unitId);
- Optional<Resident> findByUserIdAndStatus(UUID userId, Resident.Status status);

### `projects/baiti/backend/src/main/java/my/baiti/people/Role.java`

JPA entity mapping for roles; workflow behavior is not implemented by this class.

Bytes: 1180; SHA-256: 925722652d21a8f75dc0b73771412b1637a5cc35e50d46fffd9763eca4a1b103.

- private String name;
- private String description;
- private boolean isSystem = false;
- @JoinTable(
- private Set<Permission> permissions = new HashSet<>();

### `projects/baiti/backend/src/main/java/my/baiti/people/RoleRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 289; SHA-256: 73f8203941eda899db674b5a0c5f4ca91f549c12983e99d7f2d38c907ec96462.

- public interface RoleRepository extends JpaRepository<Role, UUID> {
- Optional<Role> findByName(String name);
- boolean existsByName(String name);

### `projects/baiti/backend/src/main/java/my/baiti/people/User.java`

JPA entity mapping for users; workflow behavior is not implemented by this class.

Bytes: 1486; SHA-256: a0c4d35e9e81c181e1b7bb55346e7ebdfbd73f66180793da88d758ce6c03de83.

- public enum Status {
- private String name;
- private String email;
- private String passwordHash;
- private Role role;
- private Status status = Status.ACTIVE;
- private boolean mustChangePassword = false;
- private Instant lastLoginAt;

### `projects/baiti/backend/src/main/java/my/baiti/people/UserRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 293; SHA-256: e6d1bda8527181a8294aaa63468015a99623816d4727c9f443f275e1e91902e5.

- public interface UserRepository extends JpaRepository<User, UUID> {
- Optional<User> findByEmail(String email);
- boolean existsByEmail(String email);

### `projects/baiti/backend/src/main/java/my/baiti/property/Block.java`

JPA entity mapping for blocks; workflow behavior is not implemented by this class.

Bytes: 701; SHA-256: 05bdbcc39648508443d71350675c7ce6cb2fc333d5cf80967f7220abfeb50f9f.

- private String name;
- private String description;

### `projects/baiti/backend/src/main/java/my/baiti/property/BlockRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 256; SHA-256: 7ba6a4d36036bcb9f8f60c3b36c8318ec0dda62942f977a27597a4d1f502943c.

- public interface BlockRepository extends JpaRepository<Block, UUID> {
- Optional<Block> findByName(String name);

### `projects/baiti/backend/src/main/java/my/baiti/property/Unit.java`

JPA entity mapping for units; workflow behavior is not implemented by this class.

Bytes: 1240; SHA-256: 521b3c0b0c8fd34246aa1d6dcdbc59bceb6e6ed5637a230185eb3b289569f86f.

- public enum Status {
- private Block block;
- private String unitNo;
- private String type;
- private String floorNo;
- private Status status = Status.VACANT;

### `projects/baiti/backend/src/main/java/my/baiti/property/UnitRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 395; SHA-256: 00846fc3e8e01b3e54f2233d50e45f8b5ae0acbce543785132917b4b90e0624e.

- public interface UnitRepository extends JpaRepository<Unit, UUID> {
- Optional<Unit> findByBlockIdAndUnitNo(UUID blockId, String unitNo);
- List<Unit> findByBlockId(UUID blockId);
- List<Unit> findByStatus(Unit.Status status);

### `projects/baiti/backend/src/main/java/my/baiti/security/RefreshToken.java`

JPA entity mapping for refresh_tokens; workflow behavior is not implemented by this class.

Bytes: 1061; SHA-256: 17c3ff214cbdea52033e5f9e315c150f56dc237ab2ea79ea56d08b7a3423122a.

- private User user;
- private String tokenHash;
- private UUID familyId;
- private Instant expiresAt;
- private Instant rotatedAt;
- private Instant revokedAt;

### `projects/baiti/backend/src/main/java/my/baiti/security/RefreshTokenRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 371; SHA-256: 690774ab35dfbb47008418f8b721c10a9eac47fdc56bb137f463471e1955baaa.

- public interface RefreshTokenRepository extends JpaRepository<RefreshToken, UUID> {
- Optional<RefreshToken> findByTokenHash(String tokenHash);
- void deleteByExpiresAtBefore(Instant expiryThreshold);

### `projects/baiti/backend/src/main/java/my/baiti/security/SuperAdmin.java`

JPA entity mapping for super_admins; workflow behavior is not implemented by this class.

Bytes: 1965; SHA-256: 8e4fae15968de970995b856ab0d852338a3421d92a09119f3e8777a38d6477b3.

- public enum Status {
- private UUID id;
- private String email;
- private String name;
- private String passwordHash;
- private Status status = Status.ACTIVE;
- private Instant lastLoginAt;
- private Instant createdAt;
- private Instant updatedAt;
- private UUID createdBy;
- private UUID updatedBy;

### `projects/baiti/backend/src/main/java/my/baiti/security/SuperAdminRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 273; SHA-256: 5aa6ed82a510351008a462be852144e4f4f6418c267a946ecd324616a31fef63.

- public interface SuperAdminRepository extends JpaRepository<SuperAdmin, UUID> {
- Optional<SuperAdmin> findByEmail(String email);

### `projects/baiti/backend/src/main/java/my/baiti/system/ActivityLog.java`

JPA entity mapping for activity_logs; workflow behavior is not implemented by this class.

Bytes: 788; SHA-256: 974897afd3953cd910249cdc5eb1ead9d8e8b37a198d54d2a511470609163806.

- private UUID userId;
- private String action;
- private String detail;
- private String ipAddress;

### `projects/baiti/backend/src/main/java/my/baiti/system/ActivityLogRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 316; SHA-256: 561f939bdc066cba26a332fed20653979bbf9771229d71cf8d5968ea6aacb746.

- public interface ActivityLogRepository extends JpaRepository<ActivityLog, UUID> {
- List<ActivityLog> findByUserId(UUID userId);
- List<ActivityLog> findByAction(String action);

### `projects/baiti/backend/src/main/java/my/baiti/system/Notification.java`

JPA entity mapping for notifications; workflow behavior is not implemented by this class.

Bytes: 864; SHA-256: b3f18b737e35728f9045b771a6e0be0e7506b3e3672c8033f69e44a22f4ae047.

- private User user;
- private String title;
- private String message;
- private boolean isRead = false;

### `projects/baiti/backend/src/main/java/my/baiti/system/NotificationRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 332; SHA-256: 9942be712cf1e5627c889433e9cfda76cfc19f08ee0a75d25723f0f2cec9dd23.

- public interface NotificationRepository extends JpaRepository<Notification, UUID> {
- List<Notification> findByUserIdAndIsReadFalse(UUID userId);
- List<Notification> findByUserId(UUID userId);

### `projects/baiti/backend/src/main/java/my/baiti/tenancy/Tenant.java`

JPA entity mapping for tenants; workflow behavior is not implemented by this class.

Bytes: 1803; SHA-256: 11c9bba8a2423a1dbe63855951e873b782db0138cc906bcab80bfa1383d0f6ee.

- public enum Status {
- private UUID id;
- private String slug;
- private String name;
- private Status status = Status.ACTIVE;
- private Instant createdAt;
- private Instant updatedAt;
- private UUID createdBy;
- private UUID updatedBy;

### `projects/baiti/backend/src/main/java/my/baiti/tenancy/TenantRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 296; SHA-256: 1460ee3f18ced15535f3dd06a08c82c285d9e52f5068ae5b261d0501067e6c0d.

- public interface TenantRepository extends JpaRepository<Tenant, UUID> {
- Optional<Tenant> findBySlug(String slug);
- boolean existsBySlug(String slug);

### `projects/baiti/backend/src/main/java/my/baiti/visitors/Visitor.java`

JPA entity mapping for visitors; workflow behavior is not implemented by this class.

Bytes: 1376; SHA-256: 2e55d0d1f00c095a51c43d801cdf673b8913c97c9e5a7e06c2cd62bc04307ab3.

- public enum Status {
- private Resident resident;
- private VisitorPreRegistration preRegistration;
- private String name;
- private String vehicleNo;
- private String visitReason;
- private Instant entryTime;
- private Instant exitTime;
- private Status status = Status.CHECKED_IN;

### `projects/baiti/backend/src/main/java/my/baiti/visitors/VisitorPreRegistration.java`

JPA entity mapping for visitor_pre_registrations; workflow behavior is not implemented by this class.

Bytes: 1444; SHA-256: 3e56af5db98a504dd86bc499cfd2a9652d6ce210f20d589a8d7a5ef1d834c6bb.

- public enum Status {
- private Resident resident;
- private String visitorName;
- private LocalDate visitDate;
- private String approvalCode;
- private Status status = Status.PENDING;

### `projects/baiti/backend/src/main/java/my/baiti/visitors/VisitorPreRegistrationRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 515; SHA-256: 7dce6dfa64ffbbc1fd63cdded99d80bd25d91123c639c73e20fed1731b211d60.

- extends JpaRepository<VisitorPreRegistration, UUID> {
- Optional<VisitorPreRegistration> findByApprovalCode(String approvalCode);
- List<VisitorPreRegistration> findByResidentId(UUID residentId);
- List<VisitorPreRegistration> findByVisitDate(LocalDate visitDate);

### `projects/baiti/backend/src/main/java/my/baiti/visitors/VisitorRepository.java`

Spring Data repository declaration; persistence API, not a business service or authorization boundary.

Bytes: 318; SHA-256: 0cf0377790dd30c7c382ac77b374c6dd9ea92d23bb5eb90f50f8be60b784eaf4.

- public interface VisitorRepository extends JpaRepository<Visitor, UUID> {
- List<Visitor> findByResidentId(UUID residentId);
- List<Visitor> findByStatus(Visitor.Status status);

### `projects/baiti/backend/src/main/resources/application-dev.yml`

Spring profile/base application configuration. Structural contract; no live connection verified.

Bytes: 864; SHA-256: ac419c76ff8f131e7224b651750ff93ed36d42c743d07a0f0388200c6ced768d.

- import: "optional:file:.env[.properties]"
- pool-name: baiti-app-pool
- maximum-pool-size: 10

### `projects/baiti/backend/src/main/resources/application-prod.yml`

Spring profile/base application configuration. Structural contract; no live connection verified.

Bytes: 816; SHA-256: e33140505e13db206fb7a4fdf0eeb616d6371bbb66d102a0ef8140870ca23f38.

- pool-name: baiti-app-pool
- maximum-pool-size: ${DB_POOL_MAX:20}
- show-details: never

### `projects/baiti/backend/src/main/resources/application-test.yml`

Spring profile/base application configuration. Structural contract; no live connection verified.

Bytes: 422; SHA-256: 5db3d0c5c1baf3c804852b8b723f6f01d140de28605b23be21a2881728de9a4f.

- pool-name: baiti-test-pool
- maximum-pool-size: 5

### `projects/baiti/backend/src/main/resources/application.yml`

Spring profile/base application configuration. Structural contract; no live connection verified.

Bytes: 835; SHA-256: eea140588859214e80e2dee085e52142d0f04e1802413a77a16cdb6ab137bf44.

- ddl-auto: validate
- open-in-view: false
- fail-on-missing-locations: false
- port: 8080
- include: health,info
- show-details: always
- packet: P02

### `projects/baiti/backend/src/main/resources/db/migration/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 169; SHA-256: acf096d7456a47da4d1950b5f5af85dd59da0fe49837d14e27100f71a0700f2b.

### `projects/baiti/backend/src/main/resources/db/migration/V1__baseline_extensions_and_grants.sql`

Flyway extension/default-privilege baseline; roles are created separately.

Bytes: 412; SHA-256: 5242b593a52d07485a8b376ec7b11580dc4aaa547ffa52b21b87738280e21e86.

### `projects/baiti/backend/src/main/resources/db/migration/V10__units.sql`

Flyway authored table definition: units. Applied status unknown.

Bytes: 748; SHA-256: 98a48b3fe1c13a92215bfe0f633071868f50777877492b3735f2fcb079bd2a16.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- block_id UUID NOT NULL REFERENCES blocks(id) ON DELETE RESTRICT,
- unit_no TEXT NOT NULL,
- type TEXT NULL,
- floor_no TEXT NULL,
- status TEXT NOT NULL DEFAULT 'VACANT' CHECK (status IN ('OCCUPIED', 'VACANT')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_units_tenant_id ON units(tenant_id);
- CREATE INDEX idx_units_block_id ON units(block_id);

### `projects/baiti/backend/src/main/resources/db/migration/V11__residents.sql`

Flyway authored table definition: residents. Applied status unknown.

Bytes: 1017; SHA-256: 753f366f547b36b1f1ec72387af9bc5bdf46b8cfff9c73bf481cb7ff32b1fa40.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- user_id UUID NULL REFERENCES users(id) ON DELETE RESTRICT,
- unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
- name TEXT NOT NULL,
- phone TEXT NULL,
- email CITEXT NULL,
- resident_type TEXT NOT NULL CHECK (resident_type IN ('OWNER', 'TENANT')),
- status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'MOVED_OUT')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_residents_tenant_id ON residents(tenant_id);
- CREATE INDEX idx_residents_unit_id ON residents(unit_id);
- CREATE INDEX idx_residents_user_id ON residents(user_id);
- CREATE UNIQUE INDEX uq_residents_active_portal_account ON residents(tenant_id, user_id) WHERE user_id IS NOT NULL AND status = 'ACTIVE';

### `projects/baiti/backend/src/main/resources/db/migration/V12__family_members.sql`

Flyway authored table definition: family_members. Applied status unknown.

Bytes: 699; SHA-256: 02c5f67b6cf1a1040cb95d3815ccbb417d919c8b8c0ddf373ff7a4c096b163b2.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE CASCADE,
- name TEXT NOT NULL,
- relationship TEXT NULL,
- age SMALLINT NULL CHECK (age BETWEEN 0 AND 150),
- contact_no TEXT NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_family_members_tenant_id ON family_members(tenant_id);
- CREATE INDEX idx_family_members_resident_id ON family_members(resident_id);

### `projects/baiti/backend/src/main/resources/db/migration/V13__payment_methods.sql`

Flyway authored table definition: payment_methods. Applied status unknown.

Bytes: 589; SHA-256: 402f0bb364ff1585bca7afc12f76752b287ee02d7d720e763868b824fa5ecf39.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- name TEXT NOT NULL,
- description TEXT NULL,
- is_active BOOLEAN NOT NULL DEFAULT true,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_payment_methods_tenant_id ON payment_methods(tenant_id);

### `projects/baiti/backend/src/main/resources/db/migration/V14__bills.sql`

Flyway authored table definition: bills. Applied status unknown.

Bytes: 1202; SHA-256: 50cccfbd0a1f7414afccb87401888e6544b5a4dcbd1a34da334a912fb75d5137.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
- billing_month DATE NOT NULL CHECK (date_trunc('month', billing_month) = billing_month),
- bill_type TEXT NOT NULL DEFAULT 'MAINTENANCE_FEE',
- description TEXT NULL,
- amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
- currency CHAR(3) NOT NULL DEFAULT 'MYR',
- status TEXT NOT NULL DEFAULT 'UNPAID' CHECK (status IN ('UNPAID', 'PAID', 'OVERDUE', 'CANCELLED')),
- due_date DATE NOT NULL,
- cancelled_reason TEXT NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_bills_tenant_id ON bills(tenant_id);
- CREATE INDEX idx_bills_unit_id ON bills(unit_id);
- CREATE INDEX idx_bills_tenant_status ON bills(tenant_id, status);
- CREATE INDEX idx_bills_tenant_unpaid_due ON bills(tenant_id, due_date) WHERE status = 'UNPAID';

### `projects/baiti/backend/src/main/resources/db/migration/V15__payments.sql`

Flyway authored table definition: payments. Applied status unknown.

Bytes: 989; SHA-256: e59e83bafa7e7116e87960857a49e59fe7298baee718d62250cf1e42e9bc7beb.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- bill_id UUID NOT NULL REFERENCES bills(id) ON DELETE RESTRICT,
- resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
- amount_paid NUMERIC(12,2) NOT NULL CHECK (amount_paid > 0),
- payment_method_id UUID NOT NULL REFERENCES payment_methods(id) ON DELETE RESTRICT,
- receipt_no TEXT NULL,
- proof_file TEXT NULL,
- paid_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_payments_tenant_id ON payments(tenant_id);
- CREATE INDEX idx_payments_bill_id ON payments(bill_id);
- CREATE INDEX idx_payments_resident_id ON payments(resident_id);
- CREATE INDEX idx_payments_payment_method_id ON payments(payment_method_id);

### `projects/baiti/backend/src/main/resources/db/migration/V16__complaint_categories.sql`

Flyway authored table definition: complaint_categories. Applied status unknown.

Bytes: 564; SHA-256: 3e1a5910b820ba8bd5e2fa28027fcc39f09836303402cddbe219f0fc7bc1c3e9.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- name TEXT NOT NULL,
- description TEXT NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_complaint_categories_tenant_id ON complaint_categories(tenant_id);

### `projects/baiti/backend/src/main/resources/db/migration/V17__complaints.sql`

Flyway authored table definition: complaints. Applied status unknown.

Bytes: 1072; SHA-256: 53b7b1f905b6356d67f3208aa34aa7156af74b5d28338be6dc4e99e394ffdd03.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
- unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
- category_id UUID NOT NULL REFERENCES complaint_categories(id) ON DELETE RESTRICT,
- title TEXT NOT NULL,
- description TEXT NOT NULL,
- status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED')),
- submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_complaints_tenant_id ON complaints(tenant_id);
- CREATE INDEX idx_complaints_resident_id ON complaints(resident_id);
- CREATE INDEX idx_complaints_category_id ON complaints(category_id);
- CREATE INDEX idx_complaints_tenant_status ON complaints(tenant_id, status);

### `projects/baiti/backend/src/main/resources/db/migration/V18__complaint_updates.sql`

Flyway authored table definition: complaint_updates. Applied status unknown.

Bytes: 858; SHA-256: 753ed2f8116550363489f8a901c7ae26713e3556e788b89daa909c535e1f3d6e.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- complaint_id UUID NOT NULL REFERENCES complaints(id) ON DELETE RESTRICT,
- user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
- message TEXT NOT NULL,
- status TEXT NOT NULL CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_complaint_updates_tenant_id ON complaint_updates(tenant_id);
- CREATE INDEX idx_complaint_updates_complaint_id ON complaint_updates(complaint_id);
- CREATE INDEX idx_complaint_updates_user_id ON complaint_updates(user_id);

### `projects/baiti/backend/src/main/resources/db/migration/V19__maintenance_requests.sql`

Flyway authored table definition: maintenance_requests. Applied status unknown.

Bytes: 1028; SHA-256: 23bf1c10c62e737bb370e69f725a130c47f2d47f1218dfa251be278d45565e38.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- unit_id UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
- requested_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
- description TEXT NOT NULL,
- priority TEXT NOT NULL DEFAULT 'MEDIUM' CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH', 'URGENT')),
- status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'IN_PROGRESS', 'COMPLETED', 'REJECTED')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_maintenance_requests_tenant_id ON maintenance_requests(tenant_id);
- CREATE INDEX idx_maintenance_requests_unit_id ON maintenance_requests(unit_id);
- CREATE INDEX idx_maintenance_requests_tenant_status_priority ON maintenance_requests(tenant_id, status, priority);

### `projects/baiti/backend/src/main/resources/db/migration/V2__tenants.sql`

Flyway authored table definition: tenants. Applied status unknown.

Bytes: 443; SHA-256: 482a9ef78899674d52eae7ca5fc8a2396b52fe713a14f145afdad8a2396b47a1.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- slug CITEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{3,50}$'),
- name TEXT NOT NULL,
- status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'SUSPENDED')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL

### `projects/baiti/backend/src/main/resources/db/migration/V20__facilities.sql`

Flyway authored table definition: facilities. Applied status unknown.

Bytes: 693; SHA-256: 8392d300db12bff8851b1ad9c7b0b5930649f8f8c2a60b1d18fe2f1b7ea77b66.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- name TEXT NOT NULL,
- location TEXT NULL,
- capacity INTEGER NULL CHECK (capacity > 0),
- rules TEXT NULL,
- status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'MAINTENANCE', 'CLOSED')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_facilities_tenant_id ON facilities(tenant_id);

### `projects/baiti/backend/src/main/resources/db/migration/V21__facility_bookings.sql`

Flyway authored table definition: facility_bookings. Applied status unknown.

Bytes: 1138; SHA-256: 96ab4691d14a7452083b04674181220e3de4bab30fb3a7a0be118b46708864e5.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- facility_id UUID NOT NULL REFERENCES facilities(id) ON DELETE RESTRICT,
- resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
- booking_date DATE NOT NULL,
- time_slot TEXT NOT NULL,
- status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED')),
- approved_by UUID NULL REFERENCES users(id) ON DELETE SET NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_facility_bookings_tenant_id ON facility_bookings(tenant_id);
- CREATE INDEX idx_facility_bookings_facility_id ON facility_bookings(facility_id);
- CREATE INDEX idx_facility_bookings_resident_id ON facility_bookings(resident_id);
- CREATE UNIQUE INDEX uq_facility_bookings_slot ON facility_bookings(tenant_id, facility_id, booking_date, time_slot) WHERE status IN ('PENDING', 'APPROVED');

### `projects/baiti/backend/src/main/resources/db/migration/V22__announcements.sql`

Flyway authored table definition: announcements. Applied status unknown.

Bytes: 807; SHA-256: 0c6741f8f81d64b8f936b0b0e8e2ef15d2885430730ccd07b0d0a5a43c940d53.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- title TEXT NOT NULL,
- content TEXT NOT NULL,
- posted_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
- attachment TEXT NULL,
- target_audience TEXT NOT NULL DEFAULT 'ALL' CHECK (target_audience IN ('ALL', 'OWNERS', 'TENANTS')),
- posted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_announcements_tenant_id ON announcements(tenant_id);
- CREATE INDEX idx_announcements_tenant_posted ON announcements(tenant_id, posted_at DESC);

### `projects/baiti/backend/src/main/resources/db/migration/V23__events.sql`

Flyway authored table definition: events. Applied status unknown.

Bytes: 726; SHA-256: a9a93a8baa833adf08b2e3e60242d17b7500891f7561970af94ed769e7df99e3.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- title TEXT NOT NULL,
- start_date TIMESTAMPTZ NOT NULL,
- end_date TIMESTAMPTZ NOT NULL,
- location TEXT NULL,
- description TEXT NULL,
- created_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_by UUID NULL,
- CREATE INDEX idx_events_tenant_id ON events(tenant_id);
- CREATE INDEX idx_events_tenant_start ON events(tenant_id, start_date);

### `projects/baiti/backend/src/main/resources/db/migration/V24__visitor_pre_registrations.sql`

Flyway authored table definition: visitor_pre_registrations. Applied status unknown.

Bytes: 987; SHA-256: b69f87501abebb6f6770839d7a949b84a1a40eb2763118dcf2a665c3ed36875b.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
- visitor_name TEXT NOT NULL,
- visit_date DATE NOT NULL,
- approval_code TEXT NOT NULL,
- status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'USED', 'EXPIRED', 'CANCELLED')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_visitor_pre_reg_tenant_id ON visitor_pre_registrations(tenant_id);
- CREATE INDEX idx_visitor_pre_reg_resident_id ON visitor_pre_registrations(resident_id);
- CREATE INDEX idx_visitor_pre_reg_tenant_visit ON visitor_pre_registrations(tenant_id, visit_date);

### `projects/baiti/backend/src/main/resources/db/migration/V25__visitors.sql`

Flyway authored table definition: visitors. Applied status unknown.

Bytes: 1082; SHA-256: 38e11be7789e6611ae7a827185a5e9209f8bb9a4cc851baeb59f1299fecbfb21.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- resident_id UUID NOT NULL REFERENCES residents(id) ON DELETE RESTRICT,
- pre_registration_id UUID NULL REFERENCES visitor_pre_registrations(id) ON DELETE SET NULL,
- name TEXT NOT NULL,
- vehicle_no TEXT NULL,
- visit_reason TEXT NULL,
- entry_time TIMESTAMPTZ NULL,
- exit_time TIMESTAMPTZ NULL,
- status TEXT NOT NULL DEFAULT 'CHECKED_IN' CHECK (status IN ('CHECKED_IN', 'CHECKED_OUT')),
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_visitors_tenant_id ON visitors(tenant_id);
- CREATE INDEX idx_visitors_resident_id ON visitors(resident_id);
- CREATE INDEX idx_visitors_tenant_active ON visitors(tenant_id) WHERE exit_time IS NULL;

### `projects/baiti/backend/src/main/resources/db/migration/V26__notifications.sql`

Flyway authored table definition: notifications. Applied status unknown.

Bytes: 656; SHA-256: 804329211af20a2486a6a629150dba4211c1c6e5fe2a3c0da71db53396c47a33.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
- title TEXT NOT NULL,
- message TEXT NOT NULL,
- is_read BOOLEAN NOT NULL DEFAULT false,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_notifications_tenant_id ON notifications(tenant_id);
- CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read);

### `projects/baiti/backend/src/main/resources/db/migration/V27__activity_logs.sql`

Flyway authored table definition: activity_logs. Applied status unknown.

Bytes: 686; SHA-256: 48df62df4c540122730af20ddf9e9e024aa679f4e7aea787f3c7be384d0681ab.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- user_id UUID NULL,
- action TEXT NOT NULL,
- detail JSONB NULL,
- ip_address INET NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_activity_logs_tenant_id ON activity_logs(tenant_id);
- CREATE INDEX idx_activity_logs_tenant_created ON activity_logs(tenant_id, created_at DESC);
- CREATE INDEX idx_activity_logs_tenant_user ON activity_logs(tenant_id, user_id);

### `projects/baiti/backend/src/main/resources/db/migration/V28__enable_rls.sql`

RLS/grant pass: 24 domain tables plus platform tables; runtime behavior unverified.

Bytes: 9079; SHA-256: a1a24fd2d2e843468bfb42a57298d6a434122f20717304d40a2a6d709a01a214.

- CREATE POLICY tenant_isolation ON permissions
- CREATE POLICY tenant_isolation ON roles
- CREATE POLICY tenant_isolation ON roles_permissions
- CREATE POLICY tenant_isolation ON users
- CREATE POLICY tenant_isolation ON refresh_tokens
- CREATE POLICY tenant_isolation ON blocks
- CREATE POLICY tenant_isolation ON units
- CREATE POLICY tenant_isolation ON residents
- CREATE POLICY tenant_isolation ON family_members
- CREATE POLICY tenant_isolation ON payment_methods
- CREATE POLICY tenant_isolation ON bills
- CREATE POLICY tenant_isolation ON payments
- CREATE POLICY tenant_isolation ON complaint_categories
- CREATE POLICY tenant_isolation ON complaints
- CREATE POLICY tenant_isolation ON complaint_updates
- CREATE POLICY tenant_isolation ON maintenance_requests
- CREATE POLICY tenant_isolation ON facilities
- CREATE POLICY tenant_isolation ON facility_bookings
- CREATE POLICY tenant_isolation ON announcements
- CREATE POLICY tenant_isolation ON events
- CREATE POLICY tenant_isolation ON visitor_pre_registrations
- CREATE POLICY tenant_isolation ON visitors
- CREATE POLICY tenant_isolation ON notifications
- CREATE POLICY tenant_isolation ON activity_logs
- CREATE POLICY tenant_self_select ON tenants
- REVOKE UPDATE, DELETE ON payments FROM baiti_app;
- REVOKE UPDATE, DELETE ON activity_logs FROM baiti_app;

### `projects/baiti/backend/src/main/resources/db/migration/V3__super_admins.sql`

Flyway authored table definition: super_admins. Applied status unknown.

Bytes: 483; SHA-256: 6ca024729e6938439a5fd5ceecde910d7bd59387feb21a84d77520db7f1aa7fa.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- email CITEXT NOT NULL UNIQUE,
- name TEXT NOT NULL,
- password_hash TEXT NOT NULL,
- status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'SUSPENDED')),
- last_login_at TIMESTAMPTZ NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL

### `projects/baiti/backend/src/main/resources/db/migration/V4__permissions.sql`

Flyway authored table definition: permissions. Applied status unknown.

Bytes: 553; SHA-256: 648763f74380dba84d00284bbf56dc09e94ba2c377760b2e9dcffa8c18074ded.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- code TEXT NOT NULL,
- module TEXT NOT NULL,
- description TEXT NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_permissions_tenant_id ON permissions(tenant_id);

### `projects/baiti/backend/src/main/resources/db/migration/V5__roles.sql`

Flyway authored table definition: roles. Applied status unknown.

Bytes: 549; SHA-256: f113629f3ad8af23571418ddcd1b7f14810d1ea6cf03450e98955823f49df983.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- name TEXT NOT NULL,
- description TEXT NULL,
- is_system BOOLEAN NOT NULL DEFAULT false,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_roles_tenant_id ON roles(tenant_id);

### `projects/baiti/backend/src/main/resources/db/migration/V6__roles_permissions.sql`

Flyway authored table definition: roles_permissions. Applied status unknown.

Bytes: 647; SHA-256: 79c86d04e5e4ee42ec4698d73e24da42dd1a67003841044c6e88dbc30c2e7063.

- role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
- permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_roles_permissions_tenant_id ON roles_permissions(tenant_id);
- CREATE INDEX idx_roles_permissions_permission_id ON roles_permissions(permission_id);

### `projects/baiti/backend/src/main/resources/db/migration/V7__users.sql`

Flyway authored table definition: users. Applied status unknown.

Bytes: 832; SHA-256: 6bc4a2319bc6e2775d7bb153161c90121898df52317bff650c4953a205aa974b.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- name TEXT NOT NULL,
- email CITEXT NOT NULL,
- password_hash TEXT NOT NULL,
- role_id UUID NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
- status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE')),
- must_change_password BOOLEAN NOT NULL DEFAULT false,
- last_login_at TIMESTAMPTZ NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_users_tenant_id ON users(tenant_id);
- CREATE INDEX idx_users_role_id ON users(role_id);

### `projects/baiti/backend/src/main/resources/db/migration/V8__refresh_tokens.sql`

Flyway authored table definition: refresh_tokens. Applied status unknown.

Bytes: 866; SHA-256: a5b7c09300d3188724725337f1adeedcd3e4093cf7ff26fe6db288b23690a4a5.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
- token_hash TEXT NOT NULL UNIQUE,
- family_id UUID NOT NULL,
- expires_at TIMESTAMPTZ NOT NULL,
- rotated_at TIMESTAMPTZ NULL,
- revoked_at TIMESTAMPTZ NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL
- CREATE INDEX idx_refresh_tokens_tenant_id ON refresh_tokens(tenant_id);
- CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
- CREATE INDEX idx_refresh_tokens_family_id ON refresh_tokens(family_id);
- CREATE INDEX idx_refresh_tokens_expires_at ON refresh_tokens(expires_at);

### `projects/baiti/backend/src/main/resources/db/migration/V9__blocks.sql`

Flyway authored table definition: blocks. Applied status unknown.

Bytes: 507; SHA-256: acba49864b036d6830a9f6564414c601e3226b0e65963091b87eddd97a517a39.

- id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
- tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
- name TEXT NOT NULL,
- description TEXT NULL,
- created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
- created_by UUID NULL,
- updated_by UUID NULL,
- CREATE INDEX idx_blocks_tenant_id ON blocks(tenant_id);

### `projects/baiti/backend/src/test/java/my/baiti/HealthIT.java`

PG16 Testcontainers role bootstrap, context-load and anonymous-health tests; compilation verified, execution not performed.

Bytes: 3593; SHA-256: 0fbcf4595c58a6c6357f087d797bd0266ede116e4d21c7f8519255e46293e990.

### `projects/baiti/CLAUDE.md`

Project instruction authority; engineering/approval rules remain relevant, pre-code heading is stale.

Bytes: 3218; SHA-256: 93e04fe7e0c79e58c3b70dd933626b8727e8a852c5ea8da40f793b1ef622779b.

- Source of truth, in order
- Stack
- Non-negotiables
- Commit & git workflow (approval required)
- Allowed commands
- Forbidden
- Session duties

### `projects/baiti/CURRENT_MODULE_STATE.md`

Mixed state: P04 committed summary with older P02/P03 blocker and rename-pending statements.

Bytes: 2914; SHA-256: 2858a681113ca02c2a2279d8279e691d990b8297e6c1c5a14fcc8526240cedee.

### `projects/baiti/docs/adr/0001-project-naming.md`

Planning, decision or reference document: ADR-0001 — Project Naming: BAiTI

Bytes: 1439; SHA-256: e40bfcb133958e0e488d801e6c47c91e53ed9a7d46bf1f25485ad99c6c7688c5.

- Context
- Decision
- Consequences

### `projects/baiti/docs/adr/0002-monolith-monorepo.md`

Planning, decision or reference document: ADR-0002 — Modular Monolith in a Monorepo

Bytes: 1243; SHA-256: 58e15fa68ad6309129a6606a5d3b4bc4c801827d1ecddd397053cd8870a556fb.

- Decision
- Why
- Revisit triggers

### `projects/baiti/docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md`

Resume/archive record, may retain historical pre-code statements: MyComunity — Project Source of Truth

Bytes: 7903; SHA-256: 289bb02813dfbee3b836ba60cad1575c10558f0ea8bd34d1184e238df151339b.

- Stable Project Facts
- Purpose
- Collaborators
- Confirmed Tech Stack (VERIFIED — documented in `MyComunity_PLAN.txt` 2026-04-08)
- Repository Layout (PLANNED — not yet created)
- Naming Conventions
- User Roles (from data model + plan)
- Architecture Principles (NON-NEGOTIABLE)
- Data Model — 23 Tables (22 from PDF + tenants added)
- Planned Flyway Migration Sequence (PLANNED)
- JWT + Auth Design (PLANNED)
- Test Coverage Targets (PLANNED)
- Links to Planning Documents
- What Is NOT Stable (Do Not Treat as Fixed)

### `projects/baiti/docs/ai-context/01_CURRENT_STATUS.md`

Resume/archive record, may retain historical pre-code statements: BAiTI — Current Status

Bytes: 8316; SHA-256: e6d8ce79b3b696cad0f7ab96196ecd9da994f0edc9f2ce30a0b8f469e30a53c5.

- Workspace location update — 16 October 2026
- Current Goal
- What Changed 2026-08-23 (P03 Database Migrations V1–V28)
- What Changed 2026-08-24 (P04 Core Domain Entities & Repositories)
- What Changed This Session (2026-07-07)
- What Changed This Session (2026-07-08, session 2 — P02 authoring)
- What Changed 2026-07-25 (frontend strategy session — paper only)
- Current Blockers (updated 2026-07-08, session 2)
- Current Code / Database / Testing State
- SDLC Phase Status (blueprint milestones)
- Next 5 Recommended Actions
- Do-Not-Repeat List (updated)

### `projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-07_blueprint_session.md`

Dated historical session evidence: Session — 2026-07-07 · Engineering Blueprint Programme

Bytes: 2695; SHA-256: 1f21e1bc9b1ed5eea723cf827770bd0c869270463809ac0ed885b0837ddd1d3c.

- What was done
- Key findings (defects in prior planning, now corrected)
- Decisions taken (decided-but-reversible baselines, flagged in blueprint 00 §5)
- Open items for the user
- State on exit

### `projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-08_bootstrap_session.md`

Dated historical session evidence: Session — 2026-07-08 · P00 + P01 Execution & Handover

Bytes: 1599; SHA-256: adfdae6b5a82246aabc224f4f9584da7509ef5019005040d0a141ac5cf02385c.

- Done
- Deviations / notes
- State on exit

### `projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-08_p02_authoring_session.md`

Dated historical session evidence: Session — 2026-07-08 · P02 Backend Skeleton Authoring

Bytes: 3889; SHA-256: bcc62b157ddd38b47a846a78a0243dc519f60914ed1bc31e8da97703ac7e43fe.

- Context on entry
- Decisions taken (with user)
- Done
- Deviations / notes
- State on exit

### `projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-07-25_frontend_foundation_strategy.md`

Dated historical session evidence: Session — 2026-07-25 · Frontend foundation strategy (paper only)

Bytes: 2396; SHA-256: 59adc55676e645b72e31a4aa1cfb26636fcd551859faa628d722607f3f4a58e1.

- What was produced
- Basis
- Open items created
- Explicitly NOT done

### `projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-08-23_p03_database_migrations.md`

Dated historical session evidence: Session — 2026-08-23 · P03 Database Migrations (V1–V28)

Bytes: 2337; SHA-256: 8cd686227048101c11a59f0524ec4dca9c6a62e765f87040ae184d9273fec3bb.

- Context & Objectives
- Work Accomplished (Who, When, What)
- Verification & Commits
- State on Exit & Next Steps

### `projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-08-24_p04_core_domain_entities.md`

Dated historical session evidence: Session — 2026-08-24 · P04 Core JPA Domain Entities & Repositories

Bytes: 2889; SHA-256: 4db5fa168403ca7e1008710759f9a24698f48fc0dcae061668afbe00c69bc5f4.

- Context & Objectives
- Work Accomplished (Who, When, What)
- Verification & Commits
- State on Exit & Next Steps

### `projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-10-16_workspace_reorganization.md`

Dated historical session evidence: Workspace reorganization — 16 October 2026

Bytes: 887; SHA-256: 6fa36e931325a1471d0ce4ca25ca1e6583727505ed4ee6c61916da9252238c9c.

### `projects/baiti/docs/ai-context/03_BUG_HISTORY/failed_attempts.md`

Resume/archive record, may retain historical pre-code statements: Failed Attempts

Bytes: 654; SHA-256: 5607d97d187f24fcc1dfad88fd513962d92fcd22e33a120139c3af8b6a0dd949.

- Template for Future Entries
- ATTEMPT-{n}: {Short title of what was tried}

### `projects/baiti/docs/ai-context/03_BUG_HISTORY/resolved_bugs.md`

Resume/archive record, may retain historical pre-code statements: Resolved Bugs

Bytes: 609; SHA-256: 446ca3c478c0698da917d2e280ad5b610516cec5c99deb3959bc3cacc20baccb.

- Template for Future Entries
- BUG-{n}: {Short title}

### `projects/baiti/docs/ai-context/03_BUG_HISTORY/unresolved_bugs.md`

Resume/archive record, may retain historical pre-code statements: Unresolved Bugs

Bytes: 1628; SHA-256: 3bf88f3dc495d2bf60e78dd9c05096442e9e9d6fc9031a3b0bc4496c611b0e2e.

- Known Pre-Implementation Risks (Not Bugs Yet — Watch For These)
- Template for Future Entries
- BUG-{n}: {Short title}

### `projects/baiti/docs/ai-context/04_DATABASE_STATE/migration_status.md`

Resume/archive record, may retain historical pre-code statements: Database Migration Status

Bytes: 3796; SHA-256: b2a8c9c659c7bcc03ca9791663ab901aecc3aac7bb8a917baaf9e95f5930ebb0.

- Current State
- Planned Migrations (PLANNED — not created yet)
- Pending Migrations
- Known Migration Risks
- How to Check Migration State Once Database Exists

### `projects/baiti/docs/ai-context/04_DATABASE_STATE/schema_assumptions.md`

Resume/archive record, may retain historical pre-code statements: Database Schema Assumptions

Bytes: 2947; SHA-256: bb6b1a0852fe46eb2ffcd7fcf242cd2de66645175252d40c509a724faa6112b3.

- What the Plan Expects (From Source Documents)
- Universal Column Pattern (Every Domain Table)
- RLS Policy Pattern (V26 — to be applied to every domain table)
- Composite Unique Constraints
- Key Enum Types
- Mismatches Between PDF and Plan
- Required Validation Before Schema Changes
- Current Database State

### `projects/baiti/docs/ai-context/04_DATABASE_STATE/seeders_status.md`

Resume/archive record, may retain historical pre-code statements: Seeders / Seed Data Status

Bytes: 2610; SHA-256: 79aaa3f8b8fbae7db12f0be57b894f4dbaa9557be1b4d06420ecd67b41488c0b.

- Current State
- Planned Seed Strategy (From `MyComunity_PLAN.txt`)
- Required Seed Data (for Phase 0 dev environment to function)
- Known Seeder Order Issues
- PDPA / Data Safety Rules
- Risks

### `projects/baiti/docs/ai-context/06_TESTING_EVIDENCE/browser_verification.md`

Resume/archive record, may retain historical pre-code statements: Browser Verification Evidence

Bytes: 2128; SHA-256: ba89f71de35d6c09992a0e9b7c04cdd9eb787b30e632791950311683fb7e0d2c.

- Current State
- Planned Critical Browser Test Flows (for when implementation begins)
- Phase 5 (Security + Auth) — Minimum Viable Browser Tests
- Phase 8 (Core CRUD) — Minimum Viable Browser Tests
- Template for Future Entries
- Browser Test: {Feature} — {Date}
- Flow Tested
- Issues Found
- Screenshots / Evidence

### `projects/baiti/docs/ai-context/06_TESTING_EVIDENCE/playwright_results.md`

Resume/archive record, may retain historical pre-code statements: Playwright Test Results

Bytes: 1282; SHA-256: a305046022df2881b4b9aaa8f4e9e045d0dd2d18f94c4ec9ce4676eceeeab311.

- Current State
- Planned E2E Test Scope (Post-MVP)
- Template for Future Entries
- Playwright Run: {Date} — {Feature or Suite}
- Failures
- Gaps (Flows Not Yet Covered)

### `projects/baiti/docs/ai-context/06_TESTING_EVIDENCE/test_commands.md`

Resume/archive record, may retain historical pre-code statements: Test Commands Reference

Bytes: 2400; SHA-256: 360493e149ea2305be91a1ee0799cce1c3d10ff8e762ad28bdd2202dcda3cc92.

- Current State
- Backend Test Commands (Planned — Phase 2+)
- Frontend Test Commands (Planned — Phase 6+)
- Database Test Commands (Planned — Phase 3+)
- Phase Exit Verification Commands
- Last Actual Test Run

### `projects/baiti/docs/ai-context/08_DOC_ALIGNMENT/docs_vs_code_alignment.md`

Resume/archive record, may retain historical pre-code statements: Docs vs Code Alignment Matrix

Bytes: 3904; SHA-256: 53fba2503363d1bf0c004993497bfb7a84f4eeedb847afa7079e5f2c86fd0015.

- Alignment Matrix
- Summary
- Note on Stale April 1 Session Document

### `projects/baiti/docs/ai-context/08_DOC_ALIGNMENT/documentation_inventory.md`

Resume/archive record, may retain historical pre-code statements: Documentation Inventory

Bytes: 3544; SHA-256: 5fc8f132b7ad91295aa32b1cb7285fd1b02fcdf850e04e7fba8b1120a5d69818.

- Documents Found in This Project (`Anep's Project/`)
- Documents Found in `.orchestrator/` (Root Development Folder)
- Documents NOT Found (But Should Exist)
- Root-Level Documentation (Sibling Projects — Context Only)

### `projects/baiti/docs/ai-context/ENGINEERING_HANDOVER_2026-07-08.md`

Resume/archive record, may retain historical pre-code statements: BAiTI — Engineering Handover Package

Bytes: 11694; SHA-256: 43e26669d046f785dbd95aaf622917aedc5884fab8722303de73bf16f1996c6c.

- Section 1 — Project Overview
- Section 2 — Current Execution Status
- Section 3 — Completed Work
- Section 4 — Current Module State
- Section 5 — Next Execution Steps
- Section 6 — Validation Status
- Section 7 — Known Issues
- Section 8 — Backlog (discovered, intentionally deferred)
- Section 9 — Next Model Instructions
- Section 10 — Final Checklist

### `projects/baiti/docs/ai-context/README.md`

Resume/archive record, may retain historical pre-code statements: AI Context Archive — MyComunity

Bytes: 3843; SHA-256: 32cfb09fc1df2a61074cd2ad5ffc781a225c031d1bf20c6e125797c4cefd74ae.

- Purpose
- How Future AI Agents Must Use This Archive
- On Session Start (or `/resume`)
- After Reading
- Resume Report
- Update Rules
- Status Label Definitions
- Critical Rule

### `projects/baiti/docs/architecture/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 0; SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

### `projects/baiti/docs/audits/BAITI_LAUNCH_PROMPT.md`

Planning, decision or reference document: BAiTI — Launch Board Prompt

Bytes: 10961; SHA-256: 92593c3e24b2d6951d92de77631f18d8aeb445c5ccddcb0a32de8a9ecb6305f6.

- The Prompt
- Rename Cheat Sheet (MyComunity → BAiTI)

### `projects/baiti/docs/audits/PHASE0_VERIFICATION.md`

Planning, decision or reference document: BAiTI — Phase 0 Environment Verification (Packet P00)

Bytes: 2910; SHA-256: 24a281e7b8492b93437218ad6dd2d10a2716690bf28c0b6cfedebe88fe8866e1.

- Captured outputs (verbatim)
- Requirement vs reality
- Install actions taken
- Outstanding before P02
- Java note for sibling projects

### `projects/baiti/docs/audits/PHASE1_BACKEND_BOOTSTRAP_EVIDENCE.md`

Planning, decision or reference document: P02 — Backend Skeleton Bootstrap Evidence

Bytes: 7111; SHA-256: e0878e568cf884b759b1b82275e86d4f5bc972ed483decf0819e60758a775a2f.

- 1. Files created (P02 scope)
- Files added beyond the packet's explicit list (justified)
- 2. Dependency & plugin manifest (pom.xml)
- 3. Dual-datasource design (ED-4 / 03_ARCHITECTURE §6.2)
- 4. Verification — VERIFIED this session (no Docker needed)
- 5. Verification — UNVERIFIED (blocked on Docker daemon)
- 6. TDD note
- 7. Decision: bucket4j deferred to P05

### `projects/baiti/docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md`

Planning, decision or reference document: MyComunity — Project State Audit

Bytes: 20519; SHA-256: 11e726707bb34dac7c59c82126b347ff5f26722e27630c6d1b08eb2f898532ad.

- 1. Executive Progress Verdict
- 2. Project-State Classification Matrix
- 3. Current System State Report
- Project Identity
- What Exists
- What Appears Complete (planning only)
- What Is Partial
- What Is Broken
- What Is Unknown
- 4. Documentation Gap Analysis
- 5. Feature / Module Progress Map
- 6. Risk Register
- 7. Test & Verification Reality Check
- 8. AI-Readiness Assessment
- 9. Recommended Next Documentation Stack
- Must create before coding continues
- Must create before UAT
- Must create before production
- Can wait
- Do not waste time on yet
- 10. 7-Day Recovery / Continuation Plan
- Day 1 — Reality audit & source-of-truth refresh
- Day 2 — Environment verification (Phase 0)
- Day 3 — Repo bootstrap (Phase 1)
- Day 4 — Backend skeleton + first Flyway migration
- Day 5 — Tenancy + RLS hardening
- Day 6 — Deployment readiness (local)
- Day 7 — Handoff package
- 11. Final Answer

### `projects/baiti/docs/blueprint/00_REPOSITORY_INVENTORY.md`

Existing engineering blueprint: BAiTI — Repository Inventory & Discovery Report

Bytes: 12592; SHA-256: dcb60d5f61f634d6aa60490527b2603026a7a6a9ce9c435039503946dd9b9904.

- 1. Complete Artifact Inventory
- 1.1 Root-level artifacts
- 1.2 `meeting/` — Anep alignment materials (2026-04-08)
- 1.3 `docs/ai-context/` — AI memory archive (2026-05-10)
- 1.4 `docs/audits/` — most recent authority (2026-05-19)
- 1.5 Tooling residue
- 1.6 What does NOT exist (confirmed by direct inspection)
- 2. Canonical Source Ruling
- 3. Contradictions & Defects Found During Discovery
- 3.1 The "22 tables" count is wrong — the PDF contains 23
- 3.2 The PDF contains more typos than the plan's correction list
- 3.3 Migration-sequence defects in the plan
- 3.4 Normalization gap in the PDF
- 3.5 Naming
- 4. Blueprint Package Map (what this discovery feeds)
- 5. Open Items Carried Into the Blueprint (decision register)

### `projects/baiti/docs/blueprint/01_SRS.md`

Existing engineering blueprint: BAiTI — Software Requirements Specification (SRS)

Bytes: 21105; SHA-256: a4042d7db7f260da8c0e8c9c54ce2cdb9df3908ebd99b30c8197fd31652062bf.

- 1. Introduction
- 1.1 Purpose
- 1.2 Intended audience
- 1.3 Definitions
- 1.4 Product scope (one paragraph)
- 2. Business Requirements
- 3. User Classes (Personas)
- 4. Functional Requirements
- 4.1 Tenancy (FR-TEN) — foundation, Must
- 4.2 Authentication (FR-AUTH) — Must
- 4.3 RBAC (FR-RBAC) — Must
- 4.4 Property (FR-PROP) — Must
- 4.5 Residents & family (FR-RES) — Must
- 4.6 Finance (FR-FIN) — Must
- 4.7 Complaints (FR-CMP) — Must
- 4.8 Maintenance (FR-MNT) — Must
- 4.9 Facilities (FR-FAC) — Should (v1.x)
- 4.10 Community (FR-COM) — Should (v1.x)
- 4.11 Visitors (FR-VIS) — Should (v1.x)
- 4.12 Notifications (FR-NOT) — Should (interface from day 1)
- 4.13 Audit (FR-AUD) — Must (lightweight from day 1)
- 5. Non-Functional Requirements
- 6. Constraints
- 7. Assumptions
- 8. Unknowns & Open Questions (carried from decision register, 00_INVENTORY §5)
- 9. Acceptance of this SRS

### `projects/baiti/docs/blueprint/02_SYSTEM_ANALYSIS.md`

Existing engineering blueprint: BAiTI — System Analysis

Bytes: 15885; SHA-256: 7cdbaef28ad76be8eff46c93c0b9b07ec21680e3767bf2d4d44e0c59ee52cfd4.

- 1. Scope
- In scope (v1.0)
- In scope (v1.x)
- Explicitly out of scope (non-goals until re-decided)
- 2. Module Map & Boundaries
- 3. Use Case Inventory
- Tenancy & platform
- Auth & account
- Property & people
- Finance
- Complaints & maintenance
- v1.x
- 4. Key Business Workflows
- 4.1 Tenant onboarding (UC-T1) — must be atomic
- 4.2 Login & tenant resolution (UC-A1)
- 4.3 Bill → payment lifecycle (UC-F1/F2)
- 4.4 Complaint lifecycle (UC-C1/C2)
- 4.5 Facility booking (UC-B1/B2, v1.x)
- 4.6 Visitor flow (UC-V1/V2, v1.x)
- 5. User Journeys (v1.0 critical paths)
- 6. Data Flow Views
- 6.1 The one request path everything follows
- 6.2 Side-effect flow (decoupled)
- 6.3 Reporting/dashboard flow
- 7. External Integrations
- 8. Access-Control Matrix (role × permission)
- 9. Analysis-Level Risks Surfaced

### `projects/baiti/docs/blueprint/03_ARCHITECTURE.md`

Existing engineering blueprint: BAiTI — Architecture Design

Bytes: 17910; SHA-256: da09c1431cf3558b1e107bdcf1bc707486a5978db6cc1815ab9d508e17eece2a.

- 1. Architecture Style
- 2. Technology Stack (locked — CON-1)
- 3. Backend Layering
- 4. API Strategy
- 5. Frontend Architecture
- 6. Multi-Tenancy — Normative Design
- 6.1 Three independent layers
- 6.2 [FIX] Two database roles — RLS does not bind table owners
- 6.3 [FIX] Propagating the tenant to the database — pool-safe
- 6.4 Tenant resolution
- 6.5 Global (non-tenant) data and the super-admin path
- 7. Security Architecture
- 7.1 AuthN flow
- 7.2 Refresh tokens — rotation with reuse detection
- 7.3 AuthZ
- 7.4 Token storage in the browser **[decision]**
- 7.5 Super-admin isolation
- 7.6 Boundary hardening
- 8. Configuration Management
- 9. Logging & Observability
- 10. Caching & Async
- 11. Scalability Path (documented, not built)
- 12. Deployment Strategy & Target Matrix (decision D3 pending — architecture is target-agnostic)
- 13. Disaster Recovery
- 14. Future Extensibility (kept-open doors)
- 15. ADR Index (to be written as short records during bootstrap — Packet 01)

### `projects/baiti/docs/blueprint/04_DATABASE_DESIGN.md`

Existing engineering blueprint: BAiTI — Database Design

Bytes: 21610; SHA-256: a6c8e06207b7e6bda59915f44512acc074f11521d238b754673d102fd2418864.

- 1. Design Rules (apply to every table unless marked global)
- 2. Relation Inventory — 26 relations
- 3. ERD (corrected, compact)
- 4. Table Specifications
- 4.1 Platform-global
- 4.2 People & access (tenant-scoped)
- 4.3 Property
- 4.4 Residency
- 4.5 Finance
- 4.6 Complaints & maintenance
- 4.7 Facilities, community, visitors (v1.x tables — created with the rest; features later)
- 4.8 System
- 5. Row-Level Security (normative DDL pattern)
- 6. Migration Sequence — corrected (supersedes plan §5.4 and §8)
- 7. Integrity Summary (beyond FKs)
- 8. Volume & Scalability Notes
- 9. Deviation Register (vs the PDF — the complete list; supersedes all earlier partial lists)

### `projects/baiti/docs/blueprint/05_QUALITY_ATTRIBUTES.md`

Existing engineering blueprint: BAiTI — Quality Attributes Plan

Bytes: 8821; SHA-256: bb041731ed9e1138ec18752843561c26e9d34b395f4c8f487cc6df709dbc9118.

- 1. Performance (NFR-PERF)
- 2. Scalability (NFR-PERF/ASM-3)
- 3. Security (NFR-SEC) — threat model (STRIDE × main assets)
- 4. Reliability (NFR-REL)
- 5. Availability (NFR-AVL)
- 6. Maintainability (NFR-MNT)
- 7. Accessibility (NFR-ACC-01) — WCAG 2.1 AA
- 8. Internationalisation (NFR-I18N-01)
- 9. Monitoring & Observability (NFR-OBS-01)
- 10. Attribute Trade-offs Made Explicit

### `projects/baiti/docs/blueprint/06_TESTING_STRATEGY.md`

Existing engineering blueprint: BAiTI — Testing Strategy

Bytes: 8710; SHA-256: ac756990f25c0b33528c246aedd6ba39f00f7b6809ff0bcfb4eedefb5a00f9ce.

- 1. Philosophy & Pyramid
- 2. Backend Unit Tests
- 3. Backend Integration Tests (Testcontainers — the backbone)
- 4. Frontend Tests
- 5. The Tenant-Isolation Test Suite (RELEASE GATE — every build, forever)
- 6. System & UAT Testing
- 7. Performance & Stress Testing (milestone M5, pre-go-live)
- 8. Security Testing
- 9. Regression & Gates Summary
- 10. Acceptance-Criteria & Evidence Conventions

### `projects/baiti/docs/blueprint/07_IMPLEMENTATION_ROADMAP.md`

Existing engineering blueprint: BAiTI — Implementation Roadmap

Bytes: 8607; SHA-256: 7ff26c07fae4b77e12fc09b927b344b7d5ccde58eeaf1223d2c846e663bed880.

- 1. Epic Map
- 2. Milestones, Gates & Exit Criteria
- 3. Dependency Rules (machine-checkable)
- 4. Complexity & Calendar Estimate
- 5. Consolidated Risk Register (supersedes plan §9 and audit §6 lists)
- 6. Rollback Considerations by Stage
- 7. Standing Instructions for Every Packet Executor

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_00_environment.md`

Implementation work order/protocol: P00 — Environment Verification & Provisioning

Bytes: 1838; SHA-256: d468e43f34432ee510bbdf1d9e450cc83a38e705567c2c154a18f7ee9514550b.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_01_repo_bootstrap.md`

Implementation work order/protocol: P01 — Repo Bootstrap & Governance

Bytes: 3968; SHA-256: fd85dc221d54f3840f5bedd29be52477cf18e8c939faa552d9dd5a9d84db56f0.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_02_backend_skeleton.md`

Implementation work order/protocol: P02 — Backend Skeleton

Bytes: 3167; SHA-256: 99f873abdd24b75bbadf6bfd2867f454b5519a5d2382b8a4c492beba3f384e3e.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_03_database_migrations.md`

Implementation work order/protocol: P03 — Database Migrations V1–V28

Bytes: 4013; SHA-256: bd5e416f8f977cf350725b5adf2bf8dda050df8b6668dce6f2886b5cd44651be.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_04_entities_repositories.md`

Implementation work order/protocol: P04 — JPA Entities & Repositories

Bytes: 3154; SHA-256: dbbc6a37d8da57b4575468b9c4c34eb57b1217dda1f6a7b24e72cb52f304ec49.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_05_security_tenancy.md`

Implementation work order/protocol: P05 — Security & Tenancy Core (XL — execute as five sequential slices)

Bytes: 5003; SHA-256: 555e8b06b7a20b99830c714a7bac71da41de6761ee77b398b8fc8e1ff48482ad.

- Slice 5a — Tenant context & fail-closed datasource
- Slice 5b — JWT authentication
- Slice 5c — RBAC enforcement
- Slice 5d — Super-admin plane & tenant onboarding
- Slice 5e — Dev seed + the isolation suite

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_06_cicd.md`

Implementation work order/protocol: P06 — CI/CD Foundation

Bytes: 2382; SHA-256: 2ec132a372eb739dc5fa808ba45dd03da2a1807c431dd467d09792dd7bed78af.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_07_frontend_shell.md`

Implementation work order/protocol: P07 — Frontend Shell

Bytes: 3318; SHA-256: 457218b80eb4b910f19dee1cc700a87e73f9740f442959865b51006bb96c67af.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_08_property.md`

Implementation work order/protocol: P08 — Property Module (blocks, units)

Bytes: 1663; SHA-256: 45b936b77c8181c59d26cc91a91483aac8c800180f823d86922e28cbc7243e2d.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_09_people.md`

Implementation work order/protocol: P09 — People Module (user admin, residents, family members)

Bytes: 2759; SHA-256: 759ab1e9086affe95fdd6aae563eff1d882e6533a6115c926cf6f278b6fd6ebe.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_10_finance.md`

Implementation work order/protocol: P10 — Finance Module (payment methods, bills, payments)

Bytes: 3145; SHA-256: 2e8f4676d5fd2082946e96ce9d429f259f799cee2be41cb7a52921d96e12741e.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_11_complaints.md`

Implementation work order/protocol: P11 — Complaints Module (categories, complaints, update trail)

Bytes: 2782; SHA-256: 280c496b1431a5ae9cf0b8e52d67c7f40f4c1ef68dde5b2efb8a60cced95dbff.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_12_maintenance.md`

Implementation work order/protocol: P12 — Maintenance Module (requests & queue)

Bytes: 1652; SHA-256: 63e3a896e5eb508d68b32147ede2dacaf6733f093e0ef2a852d33b0d8d5b5d03.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_13_dashboards_observability.md`

Implementation work order/protocol: P13 — Dashboards & Observability Hardening

Bytes: 2020; SHA-256: 5c940099f6ec4065a9d681da4cb6f087d298b8cb4064a7e03ccc106c89b99152.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_14_facilities.md`

Implementation work order/protocol: P14 — Facilities Module (v1.x)

Bytes: 1539; SHA-256: 833f4b2c1fc204a9bac31536b361393ff58fbc2ebaac1f04aa956889566495ed.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_15_community.md`

Implementation work order/protocol: P15 — Community Module (announcements, events) (v1.x)

Bytes: 1560; SHA-256: 0f393510c88f8df8f5ab177dfffa21901e8a5a7d07eca03c91dc0a3fb4fa4fd8.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_16_visitors.md`

Implementation work order/protocol: P16 — Visitors Module (v1.x)

Bytes: 2037; SHA-256: 0e9fde20ad5f7ea1438975ff8ccedd2ce7755bb7b615537ae9956c32c75e21cc.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_17_notification_centre.md`

Implementation work order/protocol: P17 — Notification Centre & Scheduled Jobs (v1.x)

Bytes: 2178; SHA-256: c52722f88611577728de54217b267f2c409891cb6a68dbe3474a1790a38c903e.

### `projects/baiti/docs/blueprint/08_ai_packets/PACKET_18_deployment.md`

Implementation work order/protocol: P18 — Deployment & Go-Live

Bytes: 2711; SHA-256: a76cc01449cfbe9418633c720b07b8b813885aa23bade58f1205eae2e06493b6.

### `projects/baiti/docs/blueprint/08_ai_packets/README.md`

Implementation work order/protocol: BAiTI — AI Implementation Packets · Protocol & Index

Bytes: 5107; SHA-256: 46a3a4af278b45dac669a427674a3b87b314d7f3d74b4f9ded1b4fd1b4dc7097.

- 1. Executor Protocol (read before any packet)
- 2. Packet Index
- 3. Common Pattern for Module Packets (P08–P12, P14–P17)

### `projects/baiti/docs/blueprint/README.md`

Existing engineering blueprint: BAiTI — Engineering Blueprint (Master Index)

Bytes: 5484; SHA-256: 9abec3c8513970c7cdd4572da012d2d435db8781d27dc540e06eca168179b16c.

- The Package
- How to Use This Package
- What Discovery Fixed (the reasons this package isn't just a re-format of the old plan)
- Ground Rules Carried Everywhere (non-negotiable)

### `projects/baiti/docs/database/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 0; SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

### `projects/baiti/docs/deployment/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 0; SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

### `projects/baiti/docs/plans/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 0; SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

### `projects/baiti/docs/plans/EXECUTION_PLAN_v1.md`

Planning, decision or reference document: BAiTI — Master Execution Plan v1

Bytes: 46382; SHA-256: fc61a54072b6b451b5d82d0ab1dcc1391ad814baf6226995bf2040c1565fce7c.

- 1. Executive Overview
- 2. Engineering Objectives
- 3. Architectural Principles (non-negotiable)
- 4. Overall Execution Strategy (greenfield — there is no refactoring programme)
- 5. Complete Implementation Roadmap (milestones and integration checkpoints)
- 6. Epics
- 7. Modules (all 19 — objectives, scope, dependencies, acceptance criteria, DoD)
- 8. Module Dependencies (machine-checkable)
- 9. Recommended Execution Order (from the current position)
- 10–11. Acceptance Criteria & Validation Requirements (programme-wide)
- 12. Testing Strategy (full text: `docs/blueprint/06_TESTING_STRATEGY.md`)
- 13. Quality Gates
- 14. Engineering Decisions (decision · rationale · alternatives · constraints/assumptions · impact)
- 15. Rollback Strategy
- 16. Deferred Work (with reasons, priority, dependencies, impact)
- 17. Future Roadmap (post-M7, direction only — not commitments)
- 18. Known Risks (consolidated register — supersedes all earlier lists)
- 19. Success Criteria
- 20. Definition of Done — per phase
- Self-verification (final checklist)

### `projects/baiti/docs/plans/FRONTEND_FOUNDATION_v1.md`

Planning, decision or reference document: BAiTI — Frontend Foundation Strategy (v1, DRAFT)

Bytes: 45365; SHA-256: 7cae8b5064fed17a3a5e579045fd3b800d689f7359faab7eb07609a68f56f731.

- 1. Executive summary
- 2. Inputs, constraints, and what is still open
- 3. Personas → jobs-to-be-done (read off the schema)
- 4. Information architecture
- 4.1 One app, three surfaces (+1 platform area)
- 4.2 Landing by permission, not by role name
- 4.3 Navigation model per surface
- 4.4 Guard surface hardware assumptions (provisional — pilot profile open)
- 4.5 Tenancy in the URL — and the platform-admin "switching" story
- 5. The five adoption journeys — mobile-first wireflows
- J-A · Pay a bill (v1.0 — payments are *recorded*, not processed)
- J-B · File & track a complaint (v1.0)
- J-C · Book a facility (v1.x — designed now, shipped at P14)
- J-D · Pre-register a visitor + guard verification (v1.x, P16)
- J-E · Committee publishes an announcement (v1.x, P15)
- 6. Design-system foundation
- 6.1 Token architecture (two layers, theming-ready from day one)
- 6.2 Type scale & spacing
- 6.3 Tailwind conventions
- 6.4 Form patterns (this is a forms-and-lists product)
- 6.5 Table/card responsive strategy
- 6.6 Empty / loading / error / fail-closed standards
- 6.7 Status vocabulary
- 7. Per-tenant theming architecture
- 8. Identity direction — "Baiti" means *my home*
- 9. Technical foundation
- 9.1 Package-by-feature, mirroring the backend
- 9.2 State boundaries (hard lines, lint-visible)
- 9.3 Generated contract discipline
- 9.4 React-Native portability guardrails (rules, enforced now, cheap now)

### `projects/baiti/docs/security/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 0; SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

### `projects/baiti/docs/specs/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 0; SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

### `projects/baiti/docs/testing/.gitkeep`

Zero-byte directory placeholder; no implementation.

Bytes: 0; SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

### `projects/baiti/infra/db-init/01_roles.sh`

First-start shell provisioning for separate migrator/app DB roles; not proof it has run.

Bytes: 975; SHA-256: 11f3a1f3ed4d0e4f26acad599f970b5db56fdb87608d50bfad4a12e8d6880c79.

### `projects/baiti/infra/docker-compose.yml`

Local PG16 and optional pgAdmin services, persistent volume, init scripts and host-port definitions; no container started.

Bytes: 1133; SHA-256: f564925075308f2cf3c730f634fae4c9d5d10b59dade52789ab856207a3b351a.

### `projects/baiti/meeting/01_MEETING_BRIEF.md`

Planning, decision or reference document: MyComunity — Meeting Brief with Anep

Bytes: 6776; SHA-256: 74d4bc7adb3262d4d26a2f08ce5bc6d1d784285fd85abc4be3f8ddb89844d67d.

- Open with this (2 min)
- 1. Vision alignment (15 min) — most important
- 2. Scope of MVP (15 min)
- 3. Tech stack (10 min)
- 4. Collaboration model (15 min) — biggest source of friction if unclear
- 5. Timeline & commitment (10 min)
- 6. Open questions to resolve tonight (5 min)
- 7. After the meeting — concrete next steps
- 8. Things to NOT say tonight
- 9. Things to LISTEN for
- 10. Closing line (1 min)

### `projects/baiti/meeting/02_STACK_RATIONALE.md`

Planning, decision or reference document: MyComunity — Tech Stack Rationale

Bytes: 10527; SHA-256: 2a8dda3a18bec5afb2dd97fa0b184925f32ecede9a01a280f3af740b752c1db6.

- TL;DR
- 1. Why Spring Boot (backend)
- What it is
- Why for MyComunity specifically
- Why not Laravel?
- Why not Node.js / Express?
- Why not Django / FastAPI (Python)?
- 2. Why PostgreSQL (database)
- What it is
- Why for MyComunity specifically
- Why not MySQL / MariaDB?
- Why not MongoDB?
- 3. Why React + TypeScript + Vite (frontend)
- What it is
- Why for MyComunity specifically
- Why not Vue?
- Why not Angular?
- Why not Next.js?
- 4. Why multi-tenant from day 1
- What it means
- Why
- How we make it bulletproof — Three-layer defence
- 5. Why a monorepo (one repo, two modules)
- Why
- Why not two separate repos?
- 6. What we're explicitly NOT using (and why)
- 7. Honest risks (be upfront with Anep)
- 8. The pitch in three sentences

### `projects/baiti/meeting/03_SPRINGBOOT_REFRESHER.md`

Planning, decision or reference document: Spring Boot 3 — Refresher Cheat Sheet

Bytes: 16933; SHA-256: 4c8daba9a3a355861ff046c0cd06756c687f7c278eb48901816e4e75565ba474.

- 1. Mental model: Laravel → Spring Boot
- 2. Project structure (what lives where)
- 3. The 4 layers of a feature
- Example: a Complaint feature
- 4. Annotations you'll see daily — the cheat sheet
- 5. application.yml — config explained
- 6. Security in 30 seconds
- 7. Testing in Spring Boot — the modern way
- 8. The 5 commands you'll run all the time
- 9. Common pitfalls (and how to avoid them)
- 10. The one-page mental model
- 11. If Anep asks you to explain Spring Boot in 60 seconds

### `projects/baiti/meeting/04_REACT_REFRESHER.md`

Planning, decision or reference document: React 18 + TypeScript + Vite — Refresher Cheat Sheet

Bytes: 16931; SHA-256: 34fb1030f3077d1c022e21a6e56570da4d93dbad1769e5533438a0e9967b159d.

- 1. The modern React stack (what we're using and why)
- 2. Functional components — the only kind we write
- 3. The 6 hooks you'll use 95% of the time
- `useState` — local state
- `useEffect` — side effects (avoid for fetching — use TanStack Query instead!)
- `useMemo` — expensive computations
- `useCallback` — stable function references
- `useContext` — share data without prop drilling
- Custom hooks — extract reusable logic
- 4. TypeScript with React — the patterns
- Typing props
- Typing event handlers
- Typing API responses (auto-generated from backend!)
- 5. Data fetching with TanStack Query — the killer library
- Setup (once, in App.tsx)
- Fetching data
- Mutations (POST/PUT/DELETE)
- 6. Routing with React Router v6
- Reading URL params
- Navigation
- Protected routes
- 7. Forms with React Hook Form + Zod
- 8. Global state with Zustand (when you actually need it)
- 9. Axios with JWT interceptor
- 10. Tailwind essentials
- 11. Vite project structure
- 12. The 5 commands you'll run
- 13. Common pitfalls
- 14. The mental model in one paragraph
- 15. If Anep asks you to explain modern React in 60 seconds

### `projects/baiti/meeting/05_OUTCOME.md`

Planning, decision or reference document: BAiTI — Alignment Outcome (gate G-ANEP resolved)

Bytes: 2042; SHA-256: d2de8330a40f0b9aec6c241b8206f7cd8e4eba4afc870079bdc3a2349824436f.

- Confirmed decisions
- Caveat

### `projects/baiti/MyComunity 1.0 data model.pdf`

Original one-page ERD: 23 visible table boxes. Historical inventory, not current DDL authority.

Bytes: 165715; SHA-256: 647b736d80eeb95301636ad2a8f04c805b1e6d330b1ca6e922a81721b47d241a.

- PDF text extracted and complete page visually inspected; 23 relation names recorded.

### `projects/baiti/MyComunity_PLAN.txt`

Original 527-line SDLC plan; legacy naming/schema sequence, superseded where blueprint conflicts.

Bytes: 25339; SHA-256: d5058edae1744b490bd8b35767d15d924c821c72bc8a0ba3d9df95cb009c1289.

### `projects/baiti/README.md`

Project introduction, intended stack/layout and quickstart; pre-code/P02 position is stale.

Bytes: 1925; SHA-256: d08773fbb8b3bc1995325d083b9ec506ba59aa74f238a60b300439b08d28edf4.

- Stack
- Layout
- Quickstart (dev)
- Ground rules
- Collaborators


## Appendix B. All 56 cross-workspace matching files

| Path | Matches | Original SHA-256 | Relevance/disposition |
|---|---:|---|---|
| `.memsearch/memory/2026-05-19.md` | 5 | `b285323979c37e2af3109fb7e01d82abc7a405f4d4933c768e5675a212ef3dde` | Historical cross-project prioritization recollection. |
| `Archive/Migration PROMPTS/Baiti MASTER_SESSION_MIGRATION_PROMPT.md` | 11 | `c9f02d07f8c1b956d69ab99a84ab6cb21f8748397c20df3ec49cf0018c36ec0e` | Duplicate historical BAiTI migration/handoff context; superseded zero-code/naming claims; personal context omitted from sharing. |
| `Archive/Migration PROMPTS/RinggitSense MASTER_SESSION_MIGRATION_PROMPT.md` | 1 | `dd5be3df21eb821772d27bd227b6ac293f2467c58cd778f3f85c9a47b13b18f9` | Cross-project historical prompt; BAiTI mention is secondary, not BAiTI implementation. |
| `Archive/_RECOVERY_FREEZES/compare_pairs.ps1` | 3 | `1bc3684d8733ecf084dfa303ecb3752046e7876e75a7805214bf5523d3be32d9` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `CLAUDE.md` | 1 | `68d2267119063d7b5f4de89b338ffa8f81ff5c40a1f9e965ffa6c20bbb6dca98` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `core/agents/security-reviewer.md` | 2 | `75f9fc18ee41ee66de36321c56e61f6d6d47f1910142f05506a389c30d3d10c7` | Shared engineering policy/example; not application implementation evidence. |
| `core/docs/rfcs/0005-shared-workspace-documentation.md` | 1 | `5007ae5226f45bcb314657913c31b93240a63dd19f07e9f84266e2640a25ff00` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `core/knowledge/imported/migration-prompts/Baiti MASTER_SESSION_MIGRATION_PROMPT.md` | 11 | `c9f02d07f8c1b956d69ab99a84ab6cb21f8748397c20df3ec49cf0018c36ec0e` | Duplicate historical BAiTI migration/handoff context; superseded zero-code/naming claims; personal context omitted from sharing. |
| `core/knowledge/imported/migration-prompts/RinggitSense MASTER_SESSION_MIGRATION_PROMPT.md` | 1 | `dd5be3df21eb821772d27bd227b6ac293f2467c58cd778f3f85c9a47b13b18f9` | Cross-project historical prompt; BAiTI mention is secondary, not BAiTI implementation. |
| `core/knowledge/imported/orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md` | 8 | `252f9c24f6e4cc27fd65ce2a995720feeac56abca0343dc62456731aae606b40` | Earliest stack/scaffolding session prompt; historical and superseded. |
| `core/prompts/audits/baiti-frontend-foundation.md` | 9 | `8e7873b07b234f284118ffe4e76094a517b446943f91718bba0d75e18a21b208` | Frontend planning assignment; blueprint and collaborator constraints. |
| `core/rules/workspace-map.md` | 1 | `6c3d2f6518c169dbae6822790ed5ad2b5fa3b83774de58475c50566d1ece55a4` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `core/skills/improve-codebase-architecture/REFERENCE.md` | 1 | `e5232e94b6fb725535801e83b2097f1ff60bf4e082a62a03e18be2d0adf47286` | Shared engineering policy/example; not application implementation evidence. |
| `core/skills/springboot/references/tdd.md` | 1 | `34533cdded74e67abbdc7fc2006fb7c4c2d235768e1d17fe2f35db6bb5df08ab` | Shared engineering policy/example; not application implementation evidence. |
| `core/skills/springboot/references/verification.md` | 1 | `922d17c3ae3aecdac5e7e8eff4cb8ac5bfd32558ef0f9c11fa3b87b4562cfe5d` | Shared engineering policy/example; not application implementation evidence. |
| `projects/Portfolio/docs/ai-context/02_SESSION_HISTORY/2026-08-23_lightsail_decommission_and_streamlining.md` | 1 | `a78a172dd119a91a9088d715a376d583603b1eb83c5f5d4386c0e553c28e1bc1` | Other-project session with incidental documentation alignment mention; no BAiTI deployment proof. |
| `README.md` | 1 | `e7286fdfa6fef4dbdd025c3b186cfbb1bbe20e71a7b98f51b975ab2381157994` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `standards/COMMIT_MESSAGES.md` | 1 | `6095005de8d15526c8bf7cab1ca0a1a132a97f235a44c9d3a826452a20112214` | Shared engineering policy/example; not application implementation evidence. |
| `standards/README.md` | 1 | `75e2fd46b49242b11ff6beff5068e0a520659c0fab9c9c31d0b8ded1655a252f` | Shared engineering policy/example; not application implementation evidence. |
| `workspace/implementation-2026-10-17/AFTER_STATE.json` | 1 | `6d4ed936f16339c971209c7c353596af399bbab1381ec20b37a44c47b36fcac9` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/implementation-2026-10-17/APPLICATION_STATE_CHECK.json` | 1 | `eb6f43979ac59c0617dffca6c5ff3a2493988603f3e1f3fbf89ae4755788251e` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/implementation-2026-10-17/BEFORE_STATE.json` | 1 | `23ba161236f108c6c4a0c2158bdb482b96db4455df08f426424a4c8b7f51fae0` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/implementation-2026-10-17/FINAL_STATE.json` | 1 | `5895ea248c7d1a911794552f2c140aec476217eb96eb15c96a3903b3895624e6` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/implementation-2026-10-17/PRESERVATION_CHECK.json` | 1 | `c6a42943cb97e46296885eb5a9f0676ba49a9442d24f27304bf35435265b6f12` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/implementation-2026-10-17/scripts/capture_state.py` | 1 | `072c812d5c7a5acc8e6dd274219b2c9fdcaec4b847824aabd580c6c927c66c96` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/markdown-consolidation-2026-10-18/APPLIED.json` | 3 | `87cf48485720b3768af5c767efe87c466095e6404b2e6c9471e539637c202c81` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/markdown-consolidation-2026-10-18/audit.py` | 1 | `ac4315ce89c2d305c7b4fb01e07a2d47787e8194684ae383bceb6c59fd2d1387` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/markdown-consolidation-2026-10-18/consolidate.py` | 8 | `d81c5b8e26c41f01423f16da3ae931be3fcd26d1f11b5ebc4f18868b6a54d5cb` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/markdown-consolidation-2026-10-18/DELETION_RESULT.json` | 1 | `80e5442bc3a2820019dadfd2077c70bdf00de58fb0475586b76c06faea3a33d1` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/markdown-consolidation-2026-10-18/finalize.py` | 1 | `2dd1b901b963c259843036d089da0fc2a05c8faa9e1c33007ff63da1fc909c7d` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/markdown-consolidation-2026-10-18/PRE_DELETE_VERIFICATION.json` | 1 | `567b62cf525877f74e77502f540fc3be9a5ed11db35ea47b99e5e2146268c9a9` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/markdown-consolidation-2026-10-18/README.md` | 1 | `8a5e2f59c7929153c37812b4b70f0bf0098f38aaf83c669a42df68d6876ec01e` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `workspace/markdown-consolidation-2026-10-18/RETIREMENT_PLAN.json` | 1 | `41696c748f407dc188d4d2126c4d39e13758196059f4e1b8992e0567a97d4d2a` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reels-improvement-2026-10-19/REELS_IMPROVEMENT_PLAN.md` | 15 | `821d429c3f372e50c591889f3512c27d4ac182a90b5bad75730e43b21cec7326` | Material product/engineering proposal source: BT01/02/03 and BT-M01/BT-A1/BT-A2; proposals not implementation. |
| `workspace/reorganization-2026-10-16/inventory-summary-before.json` | 1 | `ae83bc751047874e1feb4c5f3537253bb9a3bf45a1e9ef15384612da31490df8` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/move-manifest.json` | 1 | `7130ecaff81327aecdf002390ab8e85d336185e101022f4cdee6f119e9ffe929` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/README.md` | 2 | `daf13d98d1949ba43240d938be2f1964e022332664818fac1a67d130a5ec7b11` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `workspace/reorganization-2026-10-16/reference-updates.json` | 1 | `acbcff353e720db28bc6e33d9c510bb5ec32e5212dd167f585b7d13b988242a9` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/scripts/inventory.py` | 2 | `b07256e3700f18e3ceb7b50c99a05121c644e740b565db545068f6e27bf1c4e0` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/scripts/move-workspace.ps1` | 1 | `ff6e08a8be99da8bb43403ec38392e0c7fecd36578f33c71f1de1accdc666567` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/scripts/update-layout-references.py` | 7 | `16ac50999ac13a5f57dc7f0ec2826f1ac3c9c7fd92d769c137a77e0c7471b8d3` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/scripts/verify.py` | 2 | `35cfe61a81d52f24d3df57a2bdb0024ee8ac3ccaee7432ace3c63fc57a48845c` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/SECOND_OPINION_ALL_IN_ONE.txt` | 4 | `73a54001a164a1299211ce6a9f40147f6c709ded1e3eb4c09212368416eec6c9` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `workspace/reorganization-2026-10-16/SECOND_OPINION_BRIEF.md` | 3 | `902c1fb9a9f894e64ef9f61aa7131ae77786637f8c1ce3421bc92af2ba779eb7` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `workspace/reorganization-2026-10-16/SECOND_OPINION_PROMPT.md` | 1 | `b5ea322aa821a2d711d8618dadb4d061c5eaaad25cb8d7bcb362c92be92582b4` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `workspace/reorganization-2026-10-16/size-hotspots-before.json` | 28 | `8df05c38ec9d823cb67de6adeca179b0c73ab0dcf3476608b916f7cc598c26b4` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/reorganization-2026-10-16/verification.json` | 5 | `e42ce0db3e69ccb649cc225e83456e50177f2c8f303ad57ecbbd782a16552af7` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/research-review-2026-10-17/DECISION_REGISTER.json` | 2 | `9333c868cd8ea0fd454a493f3f80008ed02d5bbb8cd4a4fa928fb9f96abd390d` | Evidence-based cross-workspace reconciliation and dispositions; check exact BAiTI applicability. |
| `workspace/research-review-2026-10-17/EXTERNAL_RESEARCH_AS_RECEIVED.txt` | 1 | `027f8378b8f8d2e48862d3b8ec08c21a9fa47599600005fc967e6a058f7df395` | Original external architecture/cost report; its claims need reconciliation and are not instructions. |
| `workspace/research-review-2026-10-17/LOCAL_EVIDENCE.json` | 34 | `060baf41122ca8551a10cbe02b2a49b0f27e91ff4803e35e48af5ca185842fcf` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/research-review-2026-10-17/LOCAL_VERIFICATION_REPORT.md` | 2 | `638532e8bef5e21ec9d501d397926cc4dbe21d1fe66f0e1aa45326cb000e6305` | Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context. |
| `workspace/research-review-2026-10-17/RESEARCH_REVIEW.md` | 2 | `b1fff7b39d38507ae3e0f8d63cc0c2466ee9ea9b4714ced6d262565193370981` | Evidence-based cross-workspace reconciliation and dispositions; check exact BAiTI applicability. |
| `workspace/research-review-2026-10-17/REVIEW_VERIFICATION.json` | 1 | `2d6a4e6bd8a15a4e671c90c7317a772e9fa62e22cdc3d34d3cad097d1ca8ffe5` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/research-review-2026-10-17/scripts/audit.py` | 4 | `e14a414d02c19b153628256a7f5dc0806fb5672ce3fe8a7544adb69c6c0c65b1` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/research-review-2026-10-17/scripts/prepare_review.py` | 6 | `ffa6f36155888a32c611e25fe3e959505dcaa925da1dad38cfa9023e4d55de15` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |
| `workspace/storage-audit-2026-10-19/audit.py` | 1 | `46c5e0ff06725b5382115840ce16b1e3164d447642b7fcb1e6db69307e579195` | Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior. |


## Appendix C. Selected current source excerpts

Source lines are one-based in the working-tree snapshot. These are source evidence, not commands to execute. Full originals are in the source appendix.

### `projects/baiti/backend/src/main/java/my/baiti/config/DataSourceConfig.java`

~~~~text
   1 package my.baiti.config;
   2 
   3 import com.zaxxer.hikari.HikariDataSource;
   4 import javax.sql.DataSource;
   5 import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
   6 import org.springframework.boot.context.properties.ConfigurationProperties;
   7 import org.springframework.context.annotation.Bean;
   8 import org.springframework.context.annotation.Configuration;
   9 import org.springframework.context.annotation.Primary;
  10 
  11 /**
  12  * Dual-datasource wiring for the two-role database model (blueprint 03_ARCHITECTURE §6.2, ED-4).
  13  *
  14  * <h2>appDataSource (primary, {@code baiti_app})</h2>
  15  *
  16  * HikariCP runtime pool. {@code baiti_app} is a non-owner role with {@code NOBYPASSRLS} — this is
  17  * the only connection over which RLS policies bind. Built explicitly here so that P05 can wrap it
  18  * with {@code TenantAwareDataSource} (set/reset {@code app.current_tenant} on borrow/return, ED-5).
  19  *
  20  * <h2>Flyway datasource ({@code baiti_migrator})</h2>
  21  *
  22  * NOT a bean here — Spring Boot's Flyway auto-configuration creates a dedicated connection from
  23  * {@code spring.flyway.url/user/password} (set in the profile YAML). When {@code spring.flyway.url}
  24  * is present, Flyway ignores the primary DataSource and uses the migrator credentials directly.
  25  * {@code baiti_migrator} owns the schema, so RLS does not bind it (this is why the two roles must
  26  * never collapse — a single-owner app role would silently void tenant isolation).
  27  *
  28  * <p>Env contract: {@code .env.example} / {@code docs/blueprint/03_ARCHITECTURE.md §8}.
  29  */
  30 @Configuration
  31 public class DataSourceConfig {
  32 
  33   @Bean
  34   @Primary
  35   @ConfigurationProperties("spring.datasource.hikari")
  36   public DataSource appDataSource(DataSourceProperties dataSourceProperties) {
  37     // P05: wrap the returned HikariDataSource with TenantAwareDataSource so that
  38     // app.current_tenant is set on borrow and RESET on return (fail-closed, ED-5/ED-6).
  39     return dataSourceProperties.initializeDataSourceBuilder().type(HikariDataSource.class).build();
  40   }
  41 }
  42 
~~~~

### `projects/baiti/backend/src/main/java/my/baiti/config/SecurityConfig.java`

~~~~text
   1 package my.baiti.config;
   2 
   3 import org.springframework.context.annotation.Bean;
   4 import org.springframework.context.annotation.Configuration;
   5 import org.springframework.security.config.annotation.web.builders.HttpSecurity;
   6 import org.springframework.security.web.SecurityFilterChain;
   7 
   8 /**
   9  * P02 security baseline: only {@code /actuator/health} is reachable anonymously; everything else
  10  * requires authentication (default form login). This exists solely so the skeleton's health check
  11  * is observable before auth exists.
  12  *
  13  * <p>P05 replaces this entirely with the JWT filter chain (stateless, RBAC via
  14  * {@code @PreAuthorize}, 401 entry point, CSRF handled per the cookie refresh design).
  15  */
  16 @Configuration
  17 public class SecurityConfig {
  18 
  19   @Bean
  20   public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
  21     http.authorizeHttpRequests(
  22         auth ->
  23             auth.requestMatchers("/actuator/health")
  24                 .permitAll()
  25                 .anyRequest()
  26                 .authenticated() // P05 locks this down with real JWT authz
  27         );
  28     return http.build();
  29   }
  30 }
  31 
~~~~

### `projects/baiti/backend/src/main/java/my/baiti/config/JpaConfig.java`

~~~~text
   1 package my.baiti.config;
   2 
   3 import java.util.Optional;
   4 import java.util.UUID;
   5 import org.springframework.context.annotation.Bean;
   6 import org.springframework.context.annotation.Configuration;
   7 import org.springframework.data.domain.AuditorAware;
   8 import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
   9 
  10 @Configuration
  11 @EnableJpaAuditing(auditorAwareRef = "auditorProvider")
  12 public class JpaConfig {
  13 
  14   @Bean
  15   public AuditorAware<UUID> auditorProvider() {
  16     // Stub until P05 SecurityContext wiring
  17     return () -> Optional.empty();
  18   }
  19 }
  20 
~~~~

### `projects/baiti/backend/src/main/java/my/baiti/people/Role.java`

~~~~text
   1 package my.baiti.people;
   2 
   3 import jakarta.persistence.Column;
   4 import jakarta.persistence.Entity;
   5 import jakarta.persistence.JoinColumn;
   6 import jakarta.persistence.JoinTable;
   7 import jakarta.persistence.ManyToMany;
   8 import jakarta.persistence.Table;
   9 import jakarta.persistence.UniqueConstraint;
  10 import java.util.HashSet;
  11 import java.util.Set;
  12 import lombok.Getter;
  13 import lombok.NoArgsConstructor;
  14 import lombok.Setter;
  15 import my.baiti.common.TenantAwareBaseEntity;
  16 
  17 @Getter
  18 @Setter
  19 @NoArgsConstructor
  20 @Entity
  21 @Table(
  22     name = "roles",
  23     uniqueConstraints =
  24         @UniqueConstraint(
  25             name = "uq_roles_tenant_name",
  26             columnNames = {"tenant_id", "name"}))
  27 public class Role extends TenantAwareBaseEntity {
  28 
  29   @Column(name = "name", nullable = false)
  30   private String name;
  31 
  32   @Column(name = "description")
  33   private String description;
  34 
  35   @Column(name = "is_system", nullable = false)
  36   private boolean isSystem = false;
  37 
  38   @ManyToMany
  39   @JoinTable(
  40       name = "roles_permissions",
  41       joinColumns = @JoinColumn(name = "role_id"),
  42       inverseJoinColumns = @JoinColumn(name = "permission_id"))
  43   private Set<Permission> permissions = new HashSet<>();
  44 }
  45 
~~~~

### `projects/baiti/backend/src/main/resources/db/migration/V6__roles_permissions.sql`

~~~~text
   1 -- 04_DATABASE_DESIGN.md §4.2 - V6
   2 CREATE TABLE roles_permissions (
   3     role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
   4     permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
   5     tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
   6     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
   7     updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
   8     created_by UUID NULL,
   9     updated_by UUID NULL,
  10     PRIMARY KEY (role_id, permission_id)
  11 );
  12 
  13 CREATE INDEX idx_roles_permissions_tenant_id ON roles_permissions(tenant_id);
  14 CREATE INDEX idx_roles_permissions_permission_id ON roles_permissions(permission_id);
  15 
~~~~

### `projects/baiti/backend/src/main/resources/db/migration/V18__complaint_updates.sql`

~~~~text
   1 -- 04_DATABASE_DESIGN.md §4.6 - V18
   2 CREATE TABLE complaint_updates (
   3     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
   4     tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
   5     complaint_id UUID NOT NULL REFERENCES complaints(id) ON DELETE RESTRICT,
   6     user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
   7     message TEXT NOT NULL,
   8     status TEXT NOT NULL CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED')),
   9     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  10     updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  11     created_by UUID NULL,
  12     updated_by UUID NULL
  13 );
  14 
  15 CREATE INDEX idx_complaint_updates_tenant_id ON complaint_updates(tenant_id);
  16 CREATE INDEX idx_complaint_updates_complaint_id ON complaint_updates(complaint_id);
  17 CREATE INDEX idx_complaint_updates_user_id ON complaint_updates(user_id);
  18 
~~~~

### `projects/baiti/backend/src/main/resources/db/migration/V28__enable_rls.sql`

~~~~text
   1 -- 04_DATABASE_DESIGN.md §5 & §6 - V28: Enable Row-Level Security & Policies
   2 
   3 -- ============================================================================
   4 -- 1. Tenant-Scoped Tables (24 tables): Enable & Force RLS + Isolation Policy
   5 -- ============================================================================
   6 
   7 -- permissions
   8 ALTER TABLE permissions ENABLE ROW LEVEL SECURITY;
   9 ALTER TABLE permissions FORCE ROW LEVEL SECURITY;
  10 CREATE POLICY tenant_isolation ON permissions
  11     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  12     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  13 
  14 -- roles
  15 ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
  16 ALTER TABLE roles FORCE ROW LEVEL SECURITY;
  17 CREATE POLICY tenant_isolation ON roles
  18     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  19     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  20 
  21 -- roles_permissions
  22 ALTER TABLE roles_permissions ENABLE ROW LEVEL SECURITY;
  23 ALTER TABLE roles_permissions FORCE ROW LEVEL SECURITY;
  24 CREATE POLICY tenant_isolation ON roles_permissions
  25     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  26     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  27 
  28 -- users
  29 ALTER TABLE users ENABLE ROW LEVEL SECURITY;
  30 ALTER TABLE users FORCE ROW LEVEL SECURITY;
  31 CREATE POLICY tenant_isolation ON users
  32     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  33     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  34 
  35 -- refresh_tokens
  36 ALTER TABLE refresh_tokens ENABLE ROW LEVEL SECURITY;
  37 ALTER TABLE refresh_tokens FORCE ROW LEVEL SECURITY;
  38 CREATE POLICY tenant_isolation ON refresh_tokens
  39     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  40     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  41 
  42 -- blocks
  43 ALTER TABLE blocks ENABLE ROW LEVEL SECURITY;
  44 ALTER TABLE blocks FORCE ROW LEVEL SECURITY;
  45 CREATE POLICY tenant_isolation ON blocks
  46     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  47     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  48 
  49 -- units
  50 ALTER TABLE units ENABLE ROW LEVEL SECURITY;
  51 ALTER TABLE units FORCE ROW LEVEL SECURITY;
  52 CREATE POLICY tenant_isolation ON units
  53     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  54     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  55 
  56 -- residents
  57 ALTER TABLE residents ENABLE ROW LEVEL SECURITY;
  58 ALTER TABLE residents FORCE ROW LEVEL SECURITY;
  59 CREATE POLICY tenant_isolation ON residents
  60     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  61     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  62 
  63 -- family_members
  64 ALTER TABLE family_members ENABLE ROW LEVEL SECURITY;
  65 ALTER TABLE family_members FORCE ROW LEVEL SECURITY;
  66 CREATE POLICY tenant_isolation ON family_members
  67     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  68     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  69 
  70 -- payment_methods
  71 ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
  72 ALTER TABLE payment_methods FORCE ROW LEVEL SECURITY;
  73 CREATE POLICY tenant_isolation ON payment_methods
  74     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  75     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  76 
  77 -- bills
  78 ALTER TABLE bills ENABLE ROW LEVEL SECURITY;
  79 ALTER TABLE bills FORCE ROW LEVEL SECURITY;
  80 CREATE POLICY tenant_isolation ON bills
  81     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  82     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  83 
  84 -- payments
  85 ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
  86 ALTER TABLE payments FORCE ROW LEVEL SECURITY;
  87 CREATE POLICY tenant_isolation ON payments
  88     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  89     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  90 
  91 -- complaint_categories
  92 ALTER TABLE complaint_categories ENABLE ROW LEVEL SECURITY;
  93 ALTER TABLE complaint_categories FORCE ROW LEVEL SECURITY;
  94 CREATE POLICY tenant_isolation ON complaint_categories
  95     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  96     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
  97 
  98 -- complaints
  99 ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;
 100 ALTER TABLE complaints FORCE ROW LEVEL SECURITY;
 101 CREATE POLICY tenant_isolation ON complaints
 102     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 103     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 104 
 105 -- complaint_updates
 106 ALTER TABLE complaint_updates ENABLE ROW LEVEL SECURITY;
 107 ALTER TABLE complaint_updates FORCE ROW LEVEL SECURITY;
 108 CREATE POLICY tenant_isolation ON complaint_updates
 109     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 110     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 111 
 112 -- maintenance_requests
 113 ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;
 114 ALTER TABLE maintenance_requests FORCE ROW LEVEL SECURITY;
 115 CREATE POLICY tenant_isolation ON maintenance_requests
 116     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 117     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 118 
 119 -- facilities
 120 ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
 121 ALTER TABLE facilities FORCE ROW LEVEL SECURITY;
 122 CREATE POLICY tenant_isolation ON facilities
 123     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 124     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 125 
 126 -- facility_bookings
 127 ALTER TABLE facility_bookings ENABLE ROW LEVEL SECURITY;
 128 ALTER TABLE facility_bookings FORCE ROW LEVEL SECURITY;
 129 CREATE POLICY tenant_isolation ON facility_bookings
 130     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 131     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 132 
 133 -- announcements
 134 ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
 135 ALTER TABLE announcements FORCE ROW LEVEL SECURITY;
 136 CREATE POLICY tenant_isolation ON announcements
 137     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 138     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 139 
 140 -- events
 141 ALTER TABLE events ENABLE ROW LEVEL SECURITY;
 142 ALTER TABLE events FORCE ROW LEVEL SECURITY;
 143 CREATE POLICY tenant_isolation ON events
 144     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 145     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 146 
 147 -- visitor_pre_registrations
 148 ALTER TABLE visitor_pre_registrations ENABLE ROW LEVEL SECURITY;
 149 ALTER TABLE visitor_pre_registrations FORCE ROW LEVEL SECURITY;
 150 CREATE POLICY tenant_isolation ON visitor_pre_registrations
 151     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 152     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 153 
 154 -- visitors
 155 ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
 156 ALTER TABLE visitors FORCE ROW LEVEL SECURITY;
 157 CREATE POLICY tenant_isolation ON visitors
 158     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 159     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 160 
 161 -- notifications
 162 ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
 163 ALTER TABLE notifications FORCE ROW LEVEL SECURITY;
 164 CREATE POLICY tenant_isolation ON notifications
 165     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 166     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 167 
 168 -- activity_logs
 169 ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
 170 ALTER TABLE activity_logs FORCE ROW LEVEL SECURITY;
 171 CREATE POLICY tenant_isolation ON activity_logs
 172     USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
 173     WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
 174 
 175 
 176 -- ============================================================================
 177 -- 2. Platform-Global Tables (tenants, super_admins)
 178 -- ============================================================================
 179 
 180 -- tenants: narrow self-row SELECT policy for baiti_app
 181 ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
 182 ALTER TABLE tenants FORCE ROW LEVEL SECURITY;
 183 CREATE POLICY tenant_self_select ON tenants
 184     FOR SELECT
 185     USING (id = current_setting('app.current_tenant', true)::uuid);
 186 
 187 -- super_admins: RLS enabled with NO policy for baiti_app (deny-all default)
 188 ALTER TABLE super_admins ENABLE ROW LEVEL SECURITY;
 189 ALTER TABLE super_admins FORCE ROW LEVEL SECURITY;
 190 
 191 
 192 -- ============================================================================
 193 -- 3. Append-Only Grant Enforcement
 194 -- ============================================================================
 195 -- Revoke UPDATE and DELETE on immutable audit and payment ledgers from application role
 196 REVOKE UPDATE, DELETE ON payments FROM baiti_app;
 197 REVOKE UPDATE, DELETE ON activity_logs FROM baiti_app;
 198 
~~~~

### `projects/baiti/backend/src/main/java/my/baiti/system/ActivityLog.java`

~~~~text
   1 package my.baiti.system;
   2 
   3 import jakarta.persistence.Column;
   4 import jakarta.persistence.Entity;
   5 import jakarta.persistence.Table;
   6 import java.util.UUID;
   7 import lombok.Getter;
   8 import lombok.NoArgsConstructor;
   9 import lombok.Setter;
  10 import my.baiti.common.TenantAwareBaseEntity;
  11 import org.hibernate.annotations.JdbcTypeCode;
  12 import org.hibernate.type.SqlTypes;
  13 
  14 @Getter
  15 @Setter
  16 @NoArgsConstructor
  17 @Entity
  18 @Table(name = "activity_logs")
  19 public class ActivityLog extends TenantAwareBaseEntity {
  20 
  21   @Column(name = "user_id")
  22   private UUID userId;
  23 
  24   @Column(name = "action", nullable = false)
  25   private String action;
  26 
  27   @JdbcTypeCode(SqlTypes.JSON)
  28   @Column(name = "detail", columnDefinition = "jsonb")
  29   private String detail;
  30 
  31   @Column(name = "ip_address")
  32   private String ipAddress;
  33 }
  34 
~~~~

### `projects/baiti/backend/src/main/resources/db/migration/V27__activity_logs.sql`

~~~~text
   1 -- 04_DATABASE_DESIGN.md §4.8 - V27
   2 CREATE TABLE activity_logs (
   3     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
   4     tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
   5     user_id UUID NULL,
   6     action TEXT NOT NULL,
   7     detail JSONB NULL,
   8     ip_address INET NULL,
   9     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  10     updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  11     created_by UUID NULL,
  12     updated_by UUID NULL
  13 );
  14 
  15 CREATE INDEX idx_activity_logs_tenant_id ON activity_logs(tenant_id);
  16 CREATE INDEX idx_activity_logs_tenant_created ON activity_logs(tenant_id, created_at DESC);
  17 CREATE INDEX idx_activity_logs_tenant_user ON activity_logs(tenant_id, user_id);
  18 
~~~~

### `projects/baiti/infra/db-init/01_roles.sh`

~~~~text
   1 #!/bin/bash
   2 # BAiTI dev-DB role bootstrap — runs ONCE at first container start (postgres entrypoint).
   3 # Creates the two-role model required for RLS to actually bind (blueprint 03_ARCHITECTURE §6.2):
   4 #   baiti_migrator — schema owner, used by Flyway only
   5 #   baiti_app      — runtime role, NOBYPASSRLS, subject to every RLS policy
   6 # Prod bootstrap runs the same statements manually (docs/deployment/, P18).
   7 # Note: a .sh (not .sql) because init SQL files cannot read environment variables.
   8 set -e
   9 
  10 psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
  11     CREATE ROLE baiti_migrator LOGIN PASSWORD '${DB_MIGRATOR_PASSWORD}';
  12     CREATE ROLE baiti_app LOGIN PASSWORD '${DB_APP_PASSWORD}' NOBYPASSRLS;
  13     ALTER DATABASE ${POSTGRES_DB} OWNER TO baiti_migrator;
  14     ALTER SCHEMA public OWNER TO baiti_migrator;
  15     GRANT USAGE ON SCHEMA public TO baiti_app;
  16 EOSQL
  17 
  18 echo "BAiTI roles created: baiti_migrator (owner), baiti_app (NOBYPASSRLS)"
  19 
~~~~


## Appendix D. Legacy ERD transcription

One-page PDF; full page rendered and visually inspected. Original SHA-256: `647b736d80eeb95301636ad2a8f04c805b1e6d330b1ca6e922a81721b47d241a`. The text below preserves original spelling.

~~~~text
PAGE 1
block
Id
Name
Description
units
Id
block_id 
(FK)
unit_no
type
status 
(Occupied/Vacant)
Floor_no
family_members
Id
resident_id 
(FK)
name
relationship
age
contact_no
residents
Id
user_id 
(FK)
unit_id 
(FK)
name
phone 
email
resident_type(Owner/Type)
status
MyComunity 
1.0 
data 
model
Your 
Logo 
Here
users
Id
name
email
password
role_id 
(FK)
status
roles
Id
name
description
permissions
Id
name
module
description
roles_permissions
role_id
premission_id
bilings
Id
unit_id 
(FK)
billing_month
amount
status 
(Paid/unpaid)
due_date
payments
Id
billing_id 
(FK)
resident_id 
(FK)
amount_paid
payment_method
receipt_no
proof_file
payment_methods
Id
method_name
description
complaint_categories
Id
name
description
complaints
Id
resident_id 
(FK)
unit_id 
(FK)
category_id 
(FK)
title
description
status
submitted 
at
complaints_updates
Id
complaint_id 
(FK)
updated_by 
(FK 
to 
users)
message
status
update_at
maintenance_requests
Id
unit_id 
(FK)
requested_by 
(FK)
description
priority
status
created_at
facilities
Id
name
location
capacity
rules
status
facility_bookings
Id
facility_id 
(FK)
resident_id 
(FK)
booking_date
time_slot
status
approved_by 
(FK)
announcements
Id
tittle
content
posted_by 
(FK)
attachment
target_audience 
(All/Owners/Tenants)
posted_at
events
Id
tittle
start_date
end_date
loacation
description
created_by 
(FK)
visitors
Id
resident_id 
(FK)
name
vehicle_no
visit_reason
entry_time
exit_time
status
visitor_pre_registrations
Id
resident_id 
(FK)
visitor_name
visit_date
approval_code
status
notification
Id
user_id 
(FK)
title
messaage
is_read
created_at
activity_logs
Id
user_id 
(FK)
action
ip_address
created_at

~~~~

# Cross-workspace BAiTI references

## .memsearch/memory/2026-05-19.md

L9: - User requested a CTO-level sequencing plan for three concurrent projects (Portfolio Platform, Sen2Nal, MyComunity) with different maturity levels, asking Claude Code to prioritize work for the next 7 days based on verification readiness and practical UAT/production pathways.
L10: - Claude Code provided a complete multi-project execution plan ranking Portfolio #1, Sen2Nal #2, and MyComunity #3, with rationale that Portfolio can reach verified state fastest while others require audit/bootstrap work.
L11: - Claude Code prescribed specific evidence documents to generate first: `Portfolio/docs/verification/2026-05-19-baseline.md`, `Sen2Nal/docs/audit/2026-05-21-audit.md`, and `MyComunity/docs/phase-0/2026-05-24-bootstrap.md`.
L12: - Claude Code created a day-by-day schedule (Tue 2026-05-19 through Mon 2026-05-25) allocating Portfolio verification work days 1-2, Sen2Nal audit work days 3-5, and MyComunity Phase 0 bootstrap day 6, with consolidation on day 7.
L13: - Claude Code made explicit handoff recommendations: Portfolio for stabilization first, Sen2Nal for handing off to Codex, MyComunity for Opus-level Phase 0 work, and deferred all three projects' feature work until verification evidence exists.

## Archive/Migration PROMPTS/Baiti MASTER_SESSION_MIGRATION_PROMPT.md

L225: | **BT** | **BAiTI** (was MyComunity) | `./Anep's Project` → rename to `./baiti` | **Zero-code / planning-complete** | Spring Boot 3 / Java 17 / PostgreSQL 16 + RLS / React 18 + Vite |
L263: ### BAiTI (formerly MyComunity) — most likely to need a fresh session
L265: - **Folder still named**: `Anep's Project` (rename to `baiti` pending)
L266: - **Audit doc**: `Anep's Project/docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md`
L267: - **Launch prompt**: `Anep's Project/docs/audits/BAITI_LAUNCH_PROMPT.md` (paste this into a fresh session when ready to bootstrap)
L268: - **Source of truth**: `Anep's Project/docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md`
L269: - **Current status**: `Anep's Project/docs/ai-context/01_CURRENT_STATUS.md`
L270: - **Plan**: `Anep's Project/MyComunity_PLAN.txt` (treat as legacy reference; new plan to be `docs/plans/BAITI_PLAN.md`)
L271: - **Data model**: `Anep's Project/MyComunity 1.0 data model.pdf` (22 tables + `tenants` added = 23)
L278: - **Hard rules until BAiTI is bootstrapped**:
L283: - **Non-negotiable architecture principles** (carry into every BAiTI session):

## Archive/Migration PROMPTS/RinggitSense MASTER_SESSION_MIGRATION_PROMPT.md

L92: - `Development/Anep's Project/` — third-party (not mine)

## Archive/_RECOVERY_FREEZES/compare_pairs.ps1

L46: "=== Anep variants vs canonical (Baiti) ==="
L47: Compare-Pair (Join-Path $dbl "Anep_s Project") (Join-Path $canon "Anep's Project (Baiti)") 'Anep_s Project vs (Baiti)'
L48: Compare-Pair (Join-Path $dbl "Anep's Project") (Join-Path $canon "Anep's Project (Baiti)") "Anep's Project vs (Baiti)"

## CLAUDE.md

L33: | BAiTI | `projects/baiti/` | Spring Boot / Maven | independent repository; project rules apply |

## core/agents/security-reviewer.md

L46: the approved tenancy design requires it (for example BAiTI), not every PostgreSQL
L61: - **BAiTI:** follow its approved tenant context, dual roles and G-RLS gates.

## core/docs/rfcs/0005-shared-workspace-documentation.md

L39: The separate BAiTI custom instruction flow and its approval-before-commit rule

## core/knowledge/imported/migration-prompts/Baiti MASTER_SESSION_MIGRATION_PROMPT.md

L225: | **BT** | **BAiTI** (was MyComunity) | `./Anep's Project` → rename to `./baiti` | **Zero-code / planning-complete** | Spring Boot 3 / Java 17 / PostgreSQL 16 + RLS / React 18 + Vite |
L263: ### BAiTI (formerly MyComunity) — most likely to need a fresh session
L265: - **Folder still named**: `Anep's Project` (rename to `baiti` pending)
L266: - **Audit doc**: `Anep's Project/docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md`
L267: - **Launch prompt**: `Anep's Project/docs/audits/BAITI_LAUNCH_PROMPT.md` (paste this into a fresh session when ready to bootstrap)
L268: - **Source of truth**: `Anep's Project/docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md`
L269: - **Current status**: `Anep's Project/docs/ai-context/01_CURRENT_STATUS.md`
L270: - **Plan**: `Anep's Project/MyComunity_PLAN.txt` (treat as legacy reference; new plan to be `docs/plans/BAITI_PLAN.md`)
L271: - **Data model**: `Anep's Project/MyComunity 1.0 data model.pdf` (22 tables + `tenants` added = 23)
L278: - **Hard rules until BAiTI is bootstrapped**:
L283: - **Non-negotiable architecture principles** (carry into every BAiTI session):

## core/knowledge/imported/migration-prompts/RinggitSense MASTER_SESSION_MIGRATION_PROMPT.md

L92: - `Development/Anep's Project/` — third-party (not mine)

## core/knowledge/imported/orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md

L1: # MyComunity Dev Session — Project Initialization
L4: > **Project Path**: ./Anep's Project (to be renamed → ./MyComunity)
L12: MyComunity is a **community/condominium management system** — a collaborative project with Anep. Currently at **zero code** — only a data model PDF exists (`MyComunity 1.0 data model.pdf`).
L54: 1. Rename the directory from `Anep's Project` to `MyComunity`
L55: 2. Initialize the project (e.g., `laravel new MyComunity` or `npx create-next-app@latest`)
L90: 2. Create GitHub repo: `gh repo create FaisalHanafi98/MyComunity --private`
L99: | `MyComunity 1.0 data model.pdf` | 22-table data model (only artifact that exists) |
L117: - [ ] Project directory renamed from "Anep's Project" to "MyComunity"

## core/prompts/audits/baiti-frontend-foundation.md

L1: # BAiTI — frontend foundation strategy (pre-code: design it right, once)
L3: **This is not an audit — there is no frontend to audit.** BAiTI is pre-code:
L10: - BAiTI's CLAUDE.md auto-loads; `docs/blueprint/` is normative
L11:   (03_ARCHITECTURE §6–7, 04_DATABASE_DESIGN); legacy MyComunity docs are
L22:   and BAiTI's approval rule (drafted message → Faisal reviews → he commits;
L73: 6. **Uniqueness.** "Baiti" means *my home* — the emotional register is
L76:    consistently BAiTI underneath.
L83: 8. **Ecosystem note.** BAiTI is not yet onboarded to ai-core (no
L98: - [Brand direction, if any exists beyond the BAiTI name]

## core/rules/workspace-map.md

L10: | BAiTI | `projects/baiti/` | Spring Boot / Maven | independent repository; project rules apply |

## core/skills/improve-codebase-architecture/REFERENCE.md

L17: contracts. Sen2Nal's PostgreSQL-only rule and BAiTI's RLS gates are not satisfied by

## core/skills/springboot/references/tdd.md

L4: Portfolio is Gradle; BAiTI has its own tenancy/role requirements. Do not copy an

## core/skills/springboot/references/verification.md

L4: Portfolio uses Gradle; BAiTI has its own approved database/tenancy gates. A Maven

## projects/Portfolio/docs/ai-context/02_SESSION_HISTORY/2026-08-23_lightsail_decommission_and_streamlining.md

L16:   - **Context Harmonization**: Aligned `docs/ai-context/` standards with sister projects (`BAiTI`, `CREAMS`, `RinggitSense`, `Sen2Nal`).

## README.md

L16: | `projects/baiti/` | BAiTI repository, formerly `Anep's Project (Baiti)` |

## standards/COMMIT_MESSAGES.md

L4: RinggitSense (including its secondary checkout), Sen2Nal, Portfolio and BAiTI.

## standards/README.md

L20: Project instructions may add stricter requirements such as BAiTI's explicit

## workspace/implementation-2026-10-17/AFTER_STATE.json

L49:       "path": "projects/baiti",

## workspace/implementation-2026-10-17/APPLICATION_STATE_CHECK.json

L34:   "projects/baiti": {

## workspace/implementation-2026-10-17/BEFORE_STATE.json

L49:       "path": "projects/baiti",

## workspace/implementation-2026-10-17/FINAL_STATE.json

L49:       "path": "projects/baiti",

## workspace/implementation-2026-10-17/PRESERVATION_CHECK.json

L39:     "projects/baiti": {

## workspace/implementation-2026-10-17/scripts/capture_state.py

L13: REPOS = ["core", "projects/CREAMS", "projects/RinggitSense", "projects/Sen2Nal", "projects/Portfolio", "projects/baiti", "projects/worktrees/RinggitSense-prod"]

## workspace/markdown-consolidation-2026-10-18/APPLIED.json

L11:     "projects/baiti/CLAUDE.md": {
L167:     "projects/baiti/docs/plans/EXECUTION_PLAN_v1.md": {
L171:     "projects/baiti/docs/ai-context/ENGINEERING_HANDOVER_2026-07-08.md": {

## workspace/markdown-consolidation-2026-10-18/audit.py

L12:          'projects/Sen2Nal', 'projects/baiti', 'projects/worktrees/RinggitSense-prod']

## workspace/markdown-consolidation-2026-10-18/consolidate.py

L49: for relative in ['projects/CREAMS/.gitmessage', 'projects/baiti/.gitmessage']:
L63: baiti_path = 'projects/baiti/CLAUDE.md'
L64: baiti = (ROOT / baiti_path).read_text(encoding='utf-8-sig')
L65: baiti = baiti.replace('## Commit & git workflow (overrides root SOP §13.3 — no auto-commits here)',
L67: baiti = re.sub(r'^3\. \*\*Messages follow.*$',
L70:                baiti, flags=re.M)
L71: save(baiti_path, baiti)
L87:     for project in sorted(managed + ['projects/baiti'], key=len, reverse=True):

## workspace/markdown-consolidation-2026-10-18/DELETION_RESULT.json

L242:     "projects/baiti/.gitmessage"

## workspace/markdown-consolidation-2026-10-18/finalize.py

L93: - Retained project facts and genuine exceptions, including BAiTI's approval before committing.

## workspace/markdown-consolidation-2026-10-18/PRE_DELETE_VERIFICATION.json

L211:     "projects/baiti/.gitmessage"

## workspace/markdown-consolidation-2026-10-18/README.md

L11: - Retained project facts and genuine exceptions, including BAiTI's approval before committing.

## workspace/markdown-consolidation-2026-10-18/RETIREMENT_PLAN.json

L1238:   "projects/baiti/.gitmessage": {

## workspace/reels-improvement-2026-10-19/REELS_IMPROVEMENT_PLAN.md

L57: - The separate eventual hosting ceiling is **RM30/month total** for **CREAMS, Sen2Nal and Portfolio, all available 24/7**, with usable Malaysian latency. This is a feasibility constraint, not a finding that a suitable offer exists. RinggitSense and BAiTI are outside that three-project hosting scope.
L74: | **BAiTI** | Multi-tenant condominium SaaS at backend foundation stage. POM declares Boot **3.3.5**, Java **17**. Static inventory found 55 main Java files and 28 Flyway SQL files, with existing entities and repositories. Frontend design exists as planning, not a verified implemented frontend. | Some instructions incorrectly still say pre-code. JWT/tenant wiring and G-RLS isolation gates are not complete merely because SQL/entities exist. Keep `baiti_migrator` and non-owner `baiti_app` roles, NOBYPASSRLS, tenant-isolation gates and exact-decimal contracts. Explicit approval before commits rem
L116: | **F09 — BAiTI has real foundation work but unverified tenancy wiring** | SecurityConfig is a baseline; DataSourceConfig `:30–40` has a tenant-aware wrapper TODO. V28 authors FORCE RLS; current docs contain contradictory phase statements. | Do not restart scaffolding or claim tenant isolation from authored SQL. Reconcile actual foundation and prove G-RLS against synthetic tenants before feature work. → BT01–03 |
L117: | **F10 — framework lifecycle needs an explicit plan** | Portfolio declares Boot 3.4.2; BAiTI declares 3.3.5; CREAMS lock is Laravel 12.58.0. | Official announcements ended Boot 3.4/3.3 OSS support in December/June 2025; the 25 June 2026 Boot 3.5.16 announcement also identifies it as the final OSS 3.5 release. Evaluate supported 4.x compatibility instead of treating an older migration blog as a current maintained target. Laravel 12 is in its security-fixes-only period: ordinary bug fixes ended 13 August 2026; security support extends to 24 February 2027. Assess compatible supported baselines; 
L123: The work used four bounded analysts: source A; source B with safety/cost scrutiny; tooling/host context; and domain architecture/data/QA for RinggitSense, Sen2Nal, Portfolio and BAiTI. The coordinator combined their evidence with workspace/project instructions and primary research. Project facts were inspected locally; external models will receive this sanitised packet rather than a private repository dump.
L148: Five managed manifests cover CREAMS, Portfolio, Sen2Nal, RinggitSense and its linked secondary checkout. All declare shared context and `mcp: []`; BAiTI has separate custom instructions. CREAMS' empty generic hook declaration preserves custom hooks. Most managed projects declare a pre-commit secret scan; only RinggitSense's two manifests declare the inspected on-stop pytest gate. Configuration presence is not execution proof.
L251: ### BAiTI
L377: Repository/testing questions, **not** owner guessing tasks: actual active hooks and installed host versions; manifest/lock/runtime compatibility; parser branches and pipeline output states; stage transaction/validation ordering; temporal data available at each timestamp; current migration/ledger relationships in an authorised safe DB; BAiTI role/pool behaviour; contact implementation; exact resource usage and reproducibility. Resolve these with bounded inspection and approved synthetic tests. Production state, a sanitised CREAMS target dump and actual cloud-copy recovery remain unavailable/unv
L470: **G16 — BAiTI canonical contracts: preserve and test.** `docs/blueprint/03_ARCHITECTURE.md:102–106` and Packet05 already prescribe `app.current_tenant` borrow/reset handling. [SET LOCAL](https://www.postgresql.org/docs/current/sql-set.html) outside a transaction cannot stand in for the intended mechanism. Inspect/reset/empty/invalid-context behaviour and prevent reuse after failed reset; no unapproved `app.current_tenant_id` rename. `04_DATABASE_DESIGN.md:14,105,107` and V14/V15 use NUMERIC(12,2), not a universal19,4. Reconcile authored versus applied migrations before any change. BT03 baselin
L747: | BAiTI | Project instructions/current status; authoritative blueprint and frontend foundation plan; POM; SecurityConfig/DataSourceConfig; tenant base entity/Payment; role bootstrap and authored V28 RLS SQL; bounded source counts |
L786: | S-C01 | Prerequisite phases already complete; exact new stacks are current | The programme is incomplete. Inspected Portfolio Gradle still declares Boot 3.4.2; BAiTI POM declares Boot 3.3.5/Java 17. Boot 4.x, PostgreSQL 17/18, ONNX artifacts and browser-library versions require supported compatibility selection, not silent adoption as installed baselines. Earlier dependency patches must not be repeated or replaced with older minimums. |
L789: | S-C04 | BAiTI uses `app.current_tenant_id` and universally `NUMERIC(19,4)` | Preserve the declared `app.current_tenant` and per-field `NUMERIC(12,2)`/BigDecimal contracts unless a separately justified change is approved. JSON decimal-string handling is distinct from changing precision. Proposed tables, indexes and pooled-context SQL are design candidates, not migrations ready to run. |
L790: | S-C05 | A specific cheap VPS and approximately 1,280 MB combined peak usage are proven | RM30/month remains a total feasibility limit for Portfolio, Sen2Nal and future CREAMS, all 24/7. No provider/renewal/tax/exchange-rate or measured coexistence result establishes feasibility yet. A 106 MB model file, JVM heap cap, no new daemon or `MemoryMax` setting does not establish process/total peak memory. RinggitSense/BAiTI stay outside this hosting scope unless the owner expands it. |
L799: | S-C14 | Every global P0/P1 item must finish before any new product work | Define only the blocking prerequisites of the selected vertical slice; requirements and synthetic contract design can proceed independently. Preserve BAiTI's tenancy gate and the CREAMS pause. Avoid a global foundation programme that indefinitely postpones every module. |
L882: 4. **Deepen selectively:** SN-M01 after its necessary point-in-time/run/database contracts, without forcing the deferred evaluation design. BAiTI after its actual tenancy foundation and the selected procurement-policy contract. Add each conditional ML/retrieval enhancement only after a simpler baseline and resource/quality comparison demonstrate value.

## workspace/reorganization-2026-10-16/inventory-summary-before.json

L28:     "Anep's Project (Baiti)": {

## workspace/reorganization-2026-10-16/move-manifest.json

L2:   "Anep's Project (Baiti)": "projects/baiti",

## workspace/reorganization-2026-10-16/README.md

L57: - Grouped application repositories under `projects/`; renamed the BAiTI
L58:   directory to `baiti` while moving it.

## workspace/reorganization-2026-10-16/reference-updates.json

L7:     "path": "projects/baiti/CLAUDE.md",

## workspace/reorganization-2026-10-16/scripts/inventory.py

L18: REPOS = ["core", "Anep's Project (Baiti)", "CREAMS", "Portfolio", "RinggitSense", "RinggitSense-prod", "Sen2Nal"]
L20:     "Anep's Project (Baiti)": "projects/baiti",

## workspace/reorganization-2026-10-16/scripts/move-workspace.ps1

L44: $moveOrder = @('RinggitSense-prod', "Anep's Project (Baiti)", 'CREAMS', 'Portfolio', 'RinggitSense', 'Sen2Nal',

## workspace/reorganization-2026-10-16/scripts/update-layout-references.py

L55:     # BAiTI's workspace parent gained one directory; the sibling CREAMS link
L57:     baiti = ROOT / "projects" / "baiti" / "CLAUDE.md"
L58:     raw = baiti.read_bytes()
L61:         backup = REPORT / "private" / "reference-backups" / "projects" / "baiti" / "CLAUDE.md"
L63:         shutil.copy2(baiti, backup)
L64:         baiti.write_bytes(updated)
L65:         changed.append({"path": "projects/baiti/CLAUDE.md", "replacements": 1})

## workspace/reorganization-2026-10-16/scripts/verify.py

L13:     "projects/baiti/CLAUDE.md", "projects/baiti/docs/ai-context/01_CURRENT_STATUS.md",
L16: LIVE_REPOS = ["core", "projects/baiti", "projects/CREAMS", "projects/Portfolio", "projects/RinggitSense", "projects/Sen2Nal"]

## workspace/reorganization-2026-10-16/SECOND_OPINION_ALL_IN_ONE.txt

L36:   Portfolio, and BAiTI. A secondary RinggitSense checkout is a registered Git
L209:     baiti/
L267: | BAiTI | projects/baiti | 590 | 0.001 |
L307: | BAiTI | Multi-tenant condominium management backend; Spring Boot parent 3.3.5, Java property 17, Maven, PostgreSQL/Flyway; React frontend described in plans rather than verified as an implemented application here | projects/baiti/backend/pom.xml, backend/src/, docs/blueprint/ |

## workspace/reorganization-2026-10-16/SECOND_OPINION_BRIEF.md

L36:     baiti/
L94: | BAiTI | projects/baiti | 590 | 0.001 |
L134: | BAiTI | Multi-tenant condominium management backend; Spring Boot parent 3.3.5, Java property 17, Maven, PostgreSQL/Flyway; React frontend described in plans rather than verified as an implemented application here | projects/baiti/backend/pom.xml, backend/src/, docs/blueprint/ |

## workspace/reorganization-2026-10-16/SECOND_OPINION_PROMPT.md

L20:   Portfolio, and BAiTI. A secondary RinggitSense checkout is a registered Git

## workspace/reorganization-2026-10-16/size-hotspots-before.json

L688:     "path": "Anep's Project (Baiti)/.git",
L708:     "path": "Anep's Project (Baiti)/.git/objects",
L763:     "path": "Anep's Project (Baiti)/docs",
L793:     "path": "Anep's Project (Baiti)/backend",
L908:     "path": "Anep's Project (Baiti)/docs/blueprint",
L918:     "path": "Anep's Project (Baiti)/backend/target",
L1133:     "path": "Anep's Project (Baiti)/docs/plans",
L1158:     "path": "Anep's Project (Baiti)/backend/src",
L1188:     "path": "Anep's Project (Baiti)/docs/ai-context",
L1318:     "path": "Anep's Project (Baiti)/meeting",
L1438:     "path": "Anep's Project (Baiti)/docs/audits",
L1583:     "path": "Anep's Project (Baiti)/.git/hooks",
L2368:     "path": "Anep's Project (Baiti)/.git/logs",
L2603:     "path": "Anep's Project (Baiti)/docs/adr",
L2633:     "path": "Anep's Project (Baiti)/infra",
L2668:     "path": "Anep's Project (Baiti)/.claude",
L2743:     "path": "Anep's Project (Baiti)/infra/db-init",
L2838:     "path": "Anep's Project (Baiti)/backend/.mvn",
L2843:     "path": "Anep's Project (Baiti)/.git/info",
L2958:     "path": "Anep's Project (Baiti)/.git/refs",
L2963:     "path": "Anep's Project (Baiti)/.memsearch",
L2968:     "path": "Anep's Project (Baiti)/.memsearch/memory",
L3003:     "path": "Anep's Project (Baiti)/docs/architecture",
L3008:     "path": "Anep's Project (Baiti)/docs/database",
L3013:     "path": "Anep's Project (Baiti)/docs/deployment",
L3018:     "path": "Anep's Project (Baiti)/docs/security",
L3023:     "path": "Anep's Project (Baiti)/docs/specs",
L3028:     "path": "Anep's Project (Baiti)/docs/testing",

## workspace/reorganization-2026-10-16/verification.json

L24:     "projects/baiti/CLAUDE.md",
L25:     "projects/baiti/docs/ai-context/01_CURRENT_STATUS.md",
L44:     "projects/baiti/docs/ai-context/02_SESSION_HISTORY/2026-10-16_workspace_reorganization.md"
L59:       "name": "Anep's Project (Baiti)",
L60:       "path": "projects/baiti",

## workspace/research-review-2026-10-17/DECISION_REGISTER.json

L150:       "reason": "Portfolio uses Spring Boot 3.4.2 and BAiTI 3.3.5; current maintained lines need an explicit migration assessment.",
L162:       "reason": "Local compose files declare PostgreSQL 15 for Sen2Nal and 16 for BAiTI; no running PostgreSQL version was queried.",

## workspace/research-review-2026-10-17/EXTERNAL_RESEARCH_AS_RECEIVED.txt

L1: Independent Architecture, Workspace Slimming, and Modernization AssessmentA. Executive Assessment of Current State and Directory Reorganization1. Operational Context and Access BoundariesThis technical review provides an independent, evidence-led evaluation of the reorganized Development/ workspace based on the static inspection brief observed on 16 October 2026. The evaluation operates without direct local filesystem access, local shell execution, runtime performance telemetry, or inter-model coordination. All local repository facts, logical byte counts, file tallies, and manifest constraints

## workspace/research-review-2026-10-17/LOCAL_EVIDENCE.json

L3391:     "projects/baiti": {
L3395:     "projects/baiti/.claude": {
L3399:     "projects/baiti/.git": {
L3403:     "projects/baiti/.git/hooks": {
L3407:     "projects/baiti/.git/info": {
L3411:     "projects/baiti/.git/logs": {
L3415:     "projects/baiti/.git/objects": {
L3419:     "projects/baiti/.git/refs": {
L3423:     "projects/baiti/.memsearch": {
L3427:     "projects/baiti/.memsearch/memory": {
L3431:     "projects/baiti/backend": {
L3435:     "projects/baiti/backend/.mvn": {
L3439:     "projects/baiti/backend/src": {
L3443:     "projects/baiti/backend/target": {
L3447:     "projects/baiti/docs": {
L3451:     "projects/baiti/docs/adr": {
L3455:     "projects/baiti/docs/ai-context": {
L3459:     "projects/baiti/docs/architecture": {
L3463:     "projects/baiti/docs/audits": {
L3467:     "projects/baiti/docs/blueprint": {
L3471:     "projects/baiti/docs/database": {
L3475:     "projects/baiti/docs/deployment": {
L3479:     "projects/baiti/docs/plans": {
L3483:     "projects/baiti/docs/security": {
L3487:     "projects/baiti/docs/specs": {
L3491:     "projects/baiti/docs/testing": {
L3495:     "projects/baiti/infra": {
L3499:     "projects/baiti/infra/db-init": {
L3503:     "projects/baiti/meeting": {
L3708:       "path": "projects/baiti",
L3715:         "stdout": "worktree C:/Users/asbou/Desktop/Work/Development/projects/baiti\nHEAD ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df\nbranch refs/heads/main\n\n",
L4962:   "baiti_checkout": {
L4975:       "MyComunity 1.0 data model.pdf",
L4976:       "MyComunity_PLAN.txt",

## workspace/research-review-2026-10-17/LOCAL_VERIFICATION_REPORT.md

L14: | Q8 BAiTI state | Checked-out `main` has backend/infra/docs and no `frontend/`; only local main listed | No claim about un-fetched remotes or externally implemented UI; not in the user's hosting set |
L23: - `projects/CREAMS/docker-compose.yml`: MySQL 8.0. Sen2Nal dev/prod compose: PostgreSQL 15-alpine. BAiTI infra: PostgreSQL 16. These are declarations, not running-server observations.

## workspace/research-review-2026-10-17/RESEARCH_REVIEW.md

L35: 4. **Framework support still matters.** Laravel 12 supports PHP 8.2–8.5 and receives security fixes through 24 February 2027; its bug-fix period has ended. Spring's official home page identifies 4.1 and 4.0 as actively maintained. Portfolio declares Boot 3.4.2; BAiTI 3.3.5. Baseline before choosing and testing a supported migration target; do not describe intermediate upgrades as risk-free or comprehensive CVE remediation. [Laravel 12 release support](https://laravel.com/framework/docs/12.x/releases); [Spring Boot official wiki](https://github.com/spring-projects/spring-boot/wiki/).
L36: 5. **An assumed PostgreSQL 14 deployment was not found.** Compose declares PostgreSQL 15 for Sen2Nal and 16 for BAiTI, and MySQL 8.0 for CREAMS. Live database servers were not queried. Missing DB CLIs on PATH do not prove no database exists. Local service enumeration was unavailable.

## workspace/research-review-2026-10-17/REVIEW_VERIFICATION.json

L77:       "repository": "projects/baiti",

## workspace/research-review-2026-10-17/scripts/audit.py

L18: REPOS = ["core", "projects/CREAMS", "projects/RinggitSense", "projects/Sen2Nal", "projects/Portfolio", "projects/baiti", "projects/worktrees/RinggitSense-prod"]
L152:     summary["baiti_checkout"] = {"frontend_directory": (ROOT / "projects/baiti/frontend").is_dir(),
L153:                                   "root_entries": sorted(path.name for path in (ROOT / "projects/baiti").iterdir()),
L154:                                   "branches": git("projects/baiti", "branch", "-a")}

## workspace/research-review-2026-10-17/scripts/prepare_review.py

L77: decision("D15", "Refresh application framework support", "ACCEPT_FOR_PLAN", "Portfolio uses Spring Boot 3.4.2 and BAiTI 3.3.5; current maintained lines need an explicit migration assessment.", "Baseline and compatibility tests first; pick a supported target at implementation time.", ["S05", "S06"])
L78: decision("D16", "Urgent migration of assumed PostgreSQL 14", "REVISE", "Local compose files declare PostgreSQL 15 for Sen2Nal and 16 for BAiTI; no running PostgreSQL version was queried.", "Identify actual servers and data compatibility before assigning migration work.")
L149: 4. **Framework support still matters.** Laravel 12 supports PHP 8.2–8.5 and receives security fixes through 24 February 2027; its bug-fix period has ended. Spring's official home page identifies 4.1 and 4.0 as actively maintained. Portfolio declares Boot 3.4.2; BAiTI 3.3.5. Baseline before choosing and testing a supported migration target; do not describe intermediate upgrades as risk-free or comprehensive CVE remediation. {cite('S06')}; {cite('S05')}.
L150: 5. **An assumed PostgreSQL 14 deployment was not found.** Compose declares PostgreSQL 15 for Sen2Nal and 16 for BAiTI, and MySQL 8.0 for CREAMS. Live database servers were not queried. Missing DB CLIs on PATH do not prove no database exists. Local service enumeration was unavailable.
L196: | Q8 BAiTI state | Checked-out `main` has backend/infra/docs and no `frontend/`; only local main listed | No claim about un-fetched remotes or externally implemented UI; not in the user's hosting set |
L205: - `projects/CREAMS/docker-compose.yml`: MySQL 8.0. Sen2Nal dev/prod compose: PostgreSQL 15-alpine. BAiTI infra: PostgreSQL 16. These are declarations, not running-server observations.

## workspace/storage-audit-2026-10-19/audit.py

L28:          "projects/RinggitSense", "projects/worktrees/RinggitSense-prod", "projects/baiti",
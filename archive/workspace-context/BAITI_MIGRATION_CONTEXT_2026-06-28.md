# BAiTI subsection from shared workspace migration context

Historical extract only. Source: `Archive/Migration PROMPTS/Baiti MASTER_SESSION_MIGRATION_PROMPT.md`, SHA-256 `c9f02d07f8c1b956d69ab99a84ab6cb21f8748397c20df3ec49cf0018c36ec0e`. The original contains other projects and personal workstation context, so it remains workspace-owned. The BAiTI subsection below is reproduced without revising historical claims. Current status/blueprint supersede it.

### BAiTI (formerly MyComunity) — most likely to need a fresh session
- **State**: NOT STARTED (zero code, but rich planning archive)
- **Folder still named**: `Anep's Project` (rename to `baiti` pending)
- **Audit doc**: `Anep's Project/docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md`
- **Launch prompt**: `Anep's Project/docs/audits/BAITI_LAUNCH_PROMPT.md` (paste this into a fresh session when ready to bootstrap)
- **Source of truth**: `Anep's Project/docs/ai-context/00_PROJECT_SOURCE_OF_TRUTH.md`
- **Current status**: `Anep's Project/docs/ai-context/01_CURRENT_STATUS.md`
- **Plan**: `Anep's Project/MyComunity_PLAN.txt` (treat as legacy reference; new plan to be `docs/plans/BAITI_PLAN.md`)
- **Data model**: `Anep's Project/MyComunity 1.0 data model.pdf` (22 tables + `tenants` added = 23)
- **Unresolved blockers**:
  1. Dev environment unverified
  2. 2026-04-08 meeting with Anep — outcome unrecorded (frontend ownership unconfirmed)
  3. Repo location undecided (personal vs shared org)
  4. No project-root `CLAUDE.md`
  5. No `git init` performed
- **Hard rules until BAiTI is bootstrapped**:
  - Do not implement modules
  - Do not begin frontend implementation until Anep ownership confirmed
  - Do not implement finance/complaints/facilities before tenancy + RLS proven
  - Always prefer one verified scaffold over a large unverified generated codebase
- **Non-negotiable architecture principles** (carry into every BAiTI session):
  - Multi-tenant from day 1 — every domain table has `tenant_id UUID NOT NULL REFERENCES tenants(id)`
  - Three-layer tenant isolation: JWT claim → TenantContext (ThreadLocal) → PostgreSQL RLS
  - RLS mandatory; `SET LOCAL app.current_tenant = '<uuid>'` per request
  - Package-by-feature
  - Every domain entity extends `TenantAwareBaseEntity` (enforced by ArchUnit test)
  - TDD mandatory


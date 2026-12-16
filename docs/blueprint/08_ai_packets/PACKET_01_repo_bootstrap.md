# P01 — Repo Bootstrap & Governance

**Objective**: A local git repository named and governed for BAiTI: monorepo skeleton, agent rules, env-var contract, local database infrastructure with the **two-role bootstrap** (this is where RLS enforceability is born), and the first user-approved commit.

**Scope**
- In: folder rename if still needed (G-NAME), `git init`, governance files, docs tree, native PG16 role/bootstrap contract, ADRs 0001/0002.
- Out: any Java/TS code; GitHub remote (G-PUSH); backend/frontend scaffolds (P02/P07).

**Dependencies**: P00. **Gate**: G-NAME — ask the user to confirm renaming `Anep's Project (Baiti)` → `baiti` before executing.

**Files to create**
```
baiti/
├── .gitignore                  # Java (target/), Node (node_modules/, dist/), IDE, .env*, *.local
├── .env.example                # exactly the inventory in 03_ARCHITECTURE §8, each var commented
├── README.md                   # what BAiTI is, stack, quickstart pointers, blueprint pointer
├── CLAUDE.md                   # project agent rules (content spec below)
├── AGENTS.md                   # same rules for non-Claude agents (may @-reference CLAUDE.md)
├── infra/
│   ├── docker-compose.yml      # postgres:16 + pgadmin
│   └── db-init/01_roles.sql    # role bootstrap (below)
├── docs/{adr,audits,architecture,database,testing,security,deployment,specs,plans}/.gitkeep
├── docs/adr/0001-project-naming.md      # MyComunity→BAiTI history, folder/repo/package/class choices
└── docs/adr/0002-monolith-monorepo.md   # summarised from 03_ARCHITECTURE §1
```
(Existing `docs/blueprint/`, `docs/ai-context/`, `docs/audits/`, `docs/collaboration/`, legacy PDF/plan files are kept in place and enter version control as-is.)

**Expected architecture**

**Accepted revision, 27 October 2026:** use directly installed PG16. Execute
equivalent two-role bootstrap only against an established owned native target;
06 §3.6 owns test identity/cleanup. Docker/Compose/init-file work below is
preserved as the later P18 alternative, not a current prerequisite or instruction
to install/run containers. Roles are cluster-wide; do not overwrite another
project's role credentials/ownership to obtain a green check.

- `docker-compose.yml`: service `db` = `postgres:16`, env from `.env` (`POSTGRES_DB=baiti`, superuser creds), port 5432, healthcheck `pg_isready`, volume; service `pgadmin` optional profile. Mount `db-init/` at `/docker-entrypoint-initdb.d/`.
- `db-init/01_roles.sql` (runs once at first container start; uses psql var substitution from env — never hard-code passwords):
  ```sql
  CREATE ROLE baiti_migrator LOGIN PASSWORD :'mig_pw';
  CREATE ROLE baiti_app LOGIN PASSWORD :'app_pw' NOBYPASSRLS;
  ALTER DATABASE baiti OWNER TO baiti_migrator;
  GRANT USAGE ON SCHEMA public TO baiti_app;
  ALTER SCHEMA public OWNER TO baiti_migrator;
  ```
  (Wire env → psql vars via a small wrapper script; document in the file header. Prod bootstrap uses the same SQL manually — note it in `docs/deployment/`.)
- `CLAUDE.md` (project-level, LEVEL 2 under the root SOP) must contain, concisely: purpose + current state; stack; **source-of-truth pointer to `docs/blueprint/`**; non-negotiables (multi-tenant isolation mandatory; RLS proven before feature work; TDD; no secrets; commit protocol CON-4 — draft → user edits → commit, never push; never edit applied migrations; deviation register 04 §9 is normative); native execution contract/allowed build-test commands and deferred container work; forbidden actions; `docs/ai-context/` update duties; evidence rules.

**Testing requirements**
- Against the identified native target, prove runtime `current_user=baiti_app`, NOSUPERUSER/NOBYPASSRLS and appropriate ownership/grants, separately from migrator identity. Capture secret-free output. Docker/Compose health checks are deferred.
- `git log --oneline` shows the initial commit(s) with user-approved message.

**Definition of Done**
- [ ] Folder renamed with user confirmation; ADR-0001 records it.
- [ ] `git init` on branch `main`; `.gitignore` proven by `git status` (no `.env`, no junk).
- [ ] Native PG16 target and both roles verified per 06 §3.6; application connection is non-owner and NOBYPASSRLS. Compose parity is deferred.
- [ ] CLAUDE.md/AGENTS.md exist with the mandated content; `.env.example` matches 03 §8 exactly.
- [ ] First commit executed only after user edited/approved the drafted message; **no remote configured**.

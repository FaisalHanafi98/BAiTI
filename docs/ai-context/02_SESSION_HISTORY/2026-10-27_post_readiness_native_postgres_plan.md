# Native PostgreSQL plan revision after readiness — 27 October 2026

## Owner direction and scope

The user can run a database and GitHub but has workstation Docker complications.
They requested Docker/DevOps, hosting and VPS work be moved to a later stage and
the implementation plan adjusted. This records accepted decision **PD13**.
No clarification was requested. This task revises planning/contracts; it does
not start the application/test-harness implementation or configure a database.

Reviewed workspace engineering/documentation standards, BAiTI agent/resume
guidance, the readiness/F0 plan, actual HealthIT/test/dev configuration,
architecture, test strategy, roadmap and relevant packets. Applied the release/
recovery, migration-integrity and verification guides. The repository was
already dirty; no commit, staging, push or GitHub mutation occurred.

## Revised execution contract

1. F0 adapts HealthIT/shared test configuration for explicit native PG16.
   Existing HealthIT starts a container statically; DB_URL alone is insufficient.
2. Verify exact owned native dev/test targets and separate migrator/app roles.
   Fresh/upgrade fixtures use dedicated disposable targets with bounded cleanup;
   the normal dev DB is never an implicit reset target. PG roles are cluster-wide.
3. Keep every existing migration, mapping, role and I1–I9 assertion. All local
   G-RLS tests must pass before local features. Activated GitHub CI repeats the
   same complete suites before merge; local proof is not CI proof.
4. Basic GitHub build/unit/format checks can be scaffolded earlier; native PG16
   integration checks follow test authoring. No service containers, Docker,
   act or deploy jobs are prerequisites. Verify runner setup, entitlement and
   active checks when implementing/activating CI.
5. Develop the agreed RA workflows and perform local synthetic acceptance.
   Reopen Docker/Testcontainers/container parity, packaging, hosting/VPS research,
   budget/topology selection, domains/TLS, CD, production backup/monitoring,
   hosted UAT and release runbooks in later P18. Required target/restore/security
   gates still precede real traffic. No provider or price is selected now.

## Updated authorities and alignment

- [Readiness plan](../../plans/IMPLEMENTATION_READINESS_2026-10-27.md), current
  F0 handoff, 13-decision register and generated actor register.
- Architecture configuration/deployment sections; testing §3.6; roadmap;
  packet protocol and P00–P06/P18 environment/testing contracts.
- Project README/CLAUDE, documentation index, blueprint index, module state,
  current status and docs/code alignment.
- July execution export is explicitly a historical reference where the current
  blueprint/native revision differs. Preserved historical evidence is not
  rewritten into a claimed native test result.

**DOC AHEAD OF CODE, intentional:** native mode/configuration and role bootstrap
remain to be implemented and verified. No source/test/config/SQL/infra changes
were made; the database-design blueprint remains intact. The register generator
was updated so regeneration preserves PD13 and current actor/requirement status.
ERD model/assets, original inputs and earlier audits remain unchanged.

## Evidence and next action

The [revision verification](../../audits/native-postgres-plan-2026-10-27/VERIFICATION.json)
records document/trace checks, local links, source preservation and HEAD against
the [104-file baseline](../../audits/native-postgres-plan-2026-10-27/BASELINE.json).
Final revision verification: 15 checks passed, 85 local links resolved and all
104 protected input/application/schema files retained their baseline hashes.
No Maven/application/database/runtime/container tests were run for this planning
revision. Earlier compile/Docker outputs remain dated observations only. No
installation, database query/migration, hosting research, purchase, deployment
or external communication occurred.

Next implementation package: F0 native-target harness, red cases for missing/
unsafe target and Docker-free selection, actual role-aware migration/health/
mapping execution, then bounded repairs. Docker repair is no longer the blocker;
the safe native target, harness and runtime evidence are still open work.

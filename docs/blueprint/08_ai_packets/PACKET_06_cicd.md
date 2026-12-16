# P06 — GitHub Verification Foundation (CD deferred)

**Objective**: Every activated PR verified by build/tests, quality gates and authorized security checks. Owner revision, 27 October 2026: native PostgreSQL 16 in CI; Docker, Testcontainers, hosting/VPS, CD stubs and deployment automation are deferred to P18.

**Scope**
- In: two CI workflows, Dependabot, secret scanning, OpenAPI artifact job, branch-protection documentation.
- Out: container/service-container jobs, `act`, Dockerfiles, hosting/VPS research, CD stubs and deployment jobs (P18). Remote activation follows **G-PUSH**; until activated, author/validate workflows locally without Docker and label them unexecuted. No CI-green claim without actual hosted results.

**Dependencies**: P02 for basic build/unit/format checks; add migration/architecture checks with F0 and full isolation/authz checks with P05. Early partial CI is labelled partial and cannot certify G-RLS. **Gate**: G-PUSH for remote changes. Local features require full local G-RLS, not hosting setup; merge requires the activated complete checks.

**Files to create**
```
.github/workflows/ci-backend.yml     .github/workflows/ci-frontend.yml
.github/dependabot.yml               .gitleaks.toml (or git-secrets config)
docs/deployment/BRANCH_PROTECTION.md (settings to apply the day the repo exists)
CD/deployment documents and workflows belong to later P18, not this packet.
```

**Expected architecture**
- `ci-backend.yml`: pin/review action and runner provenance; verify JDK and provision native PG16 directly on the runner (no service containers). Bootstrap disposable test DBs/roles, supply explicit 06 §3.6 test settings, run `./mvnw verify` with complete IT discovery, then JaCoCo and an actually generated OpenAPI artifact. Do not assume native PG16 is preinstalled; establish dependency availability and runner cleanup in the implementation slice. Full suite includes migration, architecture, isolation and authz tests when authored; failures/skips never become green through a fallback.
- `ci-frontend.yml`: activate when P07 exists, then `npm ci`, lint, typecheck, tests and build; absent frontend is reported as not yet applicable, not a fabricated passed workflow. Backend verification does not wait for frontend creation.
- Preserve the existing backend **70 %** and frontend **60 %** changed-line coverage gates (JaCoCo/Vitest). A runner change or partial early workflow does not waive the final required coverage or isolation gates.
- Keep dependency checks local under workspace policy: no dependency-inventory uploads through `npm audit` or similar remote audit jobs. Use authorized local scanning and individual primary-source advisory review; retain secret scans and actual coverage gates.
- Both: gitleaks step; concurrency group per-branch; `workflow_dispatch` enabled.
- Dependabot: weekly, maven + npm + github-actions ecosystems.
- `BRANCH_PROTECTION.md`: document actually available GitHub protection/plan capabilities and active required checks; PR-only protected branches, review and no force-push. Do not require a frontend workflow that does not yet exist/run. Verify account/repository entitlement and job permissions when activating; no purchased minutes or production secrets implied.

**Testing requirements**: YAML validated without a Docker-dependent runner; once remote is authorized/activated, test PR evidence shows each applicable workflow and required real-PG16 assertion actually ran. Record native provisioning, roles, failures, counts and cleanup without credentials. No CD trigger is allowed in this stage.

**Definition of Done**
- [ ] Workflows + configs authored, lint-clean, committed (user-approved messages).
- [ ] `BRANCH_PROTECTION.md` describes the actual active checks/capabilities; CD/hosting/Docker are deferred, not dependencies of local implementation.
- [ ] Post-G-PUSH addendum executed when possible: test PR green, protection applied, screenshot/output evidence filed.

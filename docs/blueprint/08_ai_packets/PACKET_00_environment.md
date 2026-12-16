# P00 — Environment Verification & Provisioning

**Objective**: A verified Windows dev environment able to build and test both stacks; evidence on file. Nothing else in the programme may start before this.

**Scope**
- In: verify Java 17+, Maven, Node, git, GitHub CLI as needed and native PostgreSQL 16/test-target capability; keep tool changes scoped and preserve sibling-project Java settings.
- Deferred by owner, 27 October 2026: Docker Desktop/WSL/Compose, container verification, hosting/VPS and deployment. None blocks local development.
- Out: any file in the repo other than the verification log; any code.

**Dependencies**: none.

**Files to create**
- `docs/audits/PHASE0_VERIFICATION.md` — raw command outputs + install actions taken.

**Expected procedure**
1. Capture Java/Maven/Node/npm/git versions, gh status when activating GitHub work, and native PostgreSQL server version/identity for the owned target. A client version alone is not server proof.
2. Record missing tool/target prerequisites precisely; this packet does not authorize unrelated global upgrades or a Docker/WSL repair. Follow 06 §3.6 for native test ownership and separate roles.
3. Set a per-project `JAVA_HOME` strategy (do not change the global default if Java 8 projects depend on it); verify a sibling Laravel/Java project still functions if applicable.
4. Verify native test-target capability without treating a normal development DB as disposable. Container daemon/hello-world checks are deferred to P18 if containers are selected.

**Testing requirements**: the captured outputs ARE the test. Every command must show the expected minimum version.

**Definition of Done**
- [ ] Required build tools and native PG16 target capability verified; gh authenticated when remote work is activated (or deferred with G-PUSH note). Docker is deferred, not a failed development gate.
- [ ] `PHASE0_VERIFICATION.md` committed-ready with verbatim outputs and dates.
- [ ] Missing required build/native-target prerequisites are recorded for the affected work. No Docker requirement is carried into P01–P05; no native runtime pass is inferred from planning.

# BAiTI Branch Protection & Merge Gate Policy (P06)

> **Status**: Authored locally under `PACKET_06_cicd.md`. Remote GitHub execution and
> hosted checks remain **unexecuted** until `G-PUSH` authorization and remote push.

## 1. Protected Branches

Apply protection rules to `main` and `dev` once the remote GitHub repository is active
and plan entitlements are verified:

- Require a pull request before merging (`1` approving review minimum).
- Dismiss stale pull request approvals when new commits are pushed.
- Require conversation resolution before merging.
- Disallow force-pushes and branch deletion.
- Require branches to be up to date before merging.

## 2. Required Status Checks

Only require checks whose workflows actually exist and run on the repository:

1. `CI Backend / verify-backend` (`.github/workflows/ci-backend.yml`):
   - Provisions native PostgreSQL 16 (no Docker/service containers) with unprivileged
     `baiti_migrator` and `baiti_app` roles.
   - Runs `./mvnw -B verify` (Spotless check, unit tests, ArchUnit rules, Flyway
     migrations, RLS/tenant isolation tests, authorization matrix tests, and JaCoCo).
   - Runs Gitleaks secret scanning.
2. `CI Frontend / verify-frontend` (`.github/workflows/ci-frontend.yml`):
   - Verifies `src/api/types.gen.ts` matches `backend/openapi.json`.
   - Runs `npm run lint -- --max-warnings 0`, `npm run typecheck`, `npm test`, and
     `npm run build`.
   - Avoids remote dependency-inventory uploads (no `npm audit` remote uploads).

## 3. Coverage & Quality Expectations

- **Backend**: `>= 70%` changed-line coverage (`jacoco.xml` artifact generated on every run).
- **Frontend**: `>= 60%` changed-line coverage (Vitest).
- **G-RLS rule**: No merge is allowed if any tenant isolation (`TenantIsolationIT`,
  `RolePermissionsIT`, `PermissionMatrixIT`) or architecture rule fails or skips.
- **CD deferred**: No deployment workflows (`.github/workflows/cd.yml`) or container
  packaging jobs are part of P06; those belong to `PACKET_18_deployment.md`.

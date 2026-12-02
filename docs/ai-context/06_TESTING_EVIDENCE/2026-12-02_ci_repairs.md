# Verification of PR #6 CI repairs — 2 December 2026

Baseline: `igumi` at `c367b24`. The [backend job](https://github.com/FaisalHanafi98/BAiTI/actions/runs/46587257939/job/142436045819) could not install PG16 on Ubuntu 26.04. The [frontend job](https://github.com/FaisalHanafi98/BAiTI/actions/runs/46587257907/job/142436045364) failed the announcement and payment multipart journeys on Node 22.23.5.

| Check | Observed result |
| --- | --- |
| PG16 packages and workflow | Ubuntu 24.04's `postgresql-16` package lists the PostgreSQL 16 server and `citext.control`. The revised workflow passed `actionlint` 1.7.12. Under Git Bash, `sh ./mvnw -v` selected wrapper Maven 3.9.9 and Java 21.0.13. |
| Fresh native migration | Corretto 21.0.13, workstation Maven 3.9.16, separate loopback PG 16.15 cluster with generated credentials and a marked test database. `mvn -o -B -Dit.test=MigrationIT test-compile failsafe:integration-test failsafe:verify` passed all seven migration checks. |
| Fixture control and full regression | Before loading the fixtures, both `CoreRepositoryIT` cases failed to find tenant A. Loaded the checked-in foundation tenant and platform fixtures, then ran `mvn -o -B verify`: 372 unit/architecture and 212 integration tests passed, zero failures, errors or skips. Stopped the scratch cluster. The temporary data directory remains on the workstation. |
| Frontend reproduction | The two original UI assertions failed under Node 22.23.5 on Windows. Under Node 24.22.1 the earlier mock responses could succeed with an unreadable request body. Requiring the mock server to parse the submitted multipart body reproduced both failures on Node 24. |
| Frontend regression | Retaining the Node `Blob`, `File` and `FormData` constructors alongside Node's Fetch API allowed the handlers to read the JSON and attachment. OpenAPI regeneration produced no generated-client diff. On Node 22.23.5, ESLint with zero allowed warnings, type checking, all 38 Vitest cases and the Vite production build passed. On Node 24.22.1, both affected test files passed all six cases. The build emitted a bundle-size warning. |

The repaired frontend tests inspect the multipart content type and parsed metadata, including the file name and proof bytes for the payment. Separately, the existing payment form converts the amount to a JavaScript number before serialisation. Its decimal-string contract warrants a finance/OpenAPI review.

## Hosted verification at `76aae78`

| Check | GitHub Actions result |
| --- | --- |
| [CI Backend](https://github.com/FaisalHanafi98/BAiTI/actions/runs/46869762297/job/143420514630) | Ubuntu 24.04 started a native PostgreSQL 16.16 cluster. Flyway applied all 33 migrations to the empty database. Seven migration checks passed before fixture loading. The full run passed 372 unit/architecture and 212 integration tests with zero failures, errors or skips. JaCoCo analysed 273 classes, GitHub stored the verification artifact, and cluster cleanup succeeded. The seven migration checks also run within the 212. |
| [CI Frontend](https://github.com/FaisalHanafi98/BAiTI/actions/runs/46869762340/job/143420514645) | On Node 22.23.5 the generated-client comparison, ESLint, type checking, 12 Vitest files (38 tests) and production build passed. Vite reported a chunk above its 500 kB warning threshold. |

The latest browser journey evidence is the [10-spec local Chrome run](2026-11-28_local_acceptance_e2e.md). Container health and target recovery have separate entries in the [go-live checklist](../../deployment/GO_LIVE_CHECKLIST.md).

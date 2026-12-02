# Native runner and multipart CI repairs — 2 December 2026

Investigated the two hosted failures on [draft PR #6](https://github.com/FaisalHanafi98/BAiTI/pull/6). The backend workflow now provisions a dedicated PostgreSQL 16 cluster on Ubuntu 24.04, runs the fresh migration checks before loading the two synthetic foundation fixtures, then runs the full suite. Vitest uses Node's multipart constructors with jsdom and verifies the actual request parts received by the mock server.

Published the backend repair (`d0bf873`) and frontend repair (`76aae78`) to `igumi` with owner direction. Both hosted jobs passed on the second commit. The [verification record](../06_TESTING_EVIDENCE/2026-12-02_ci_repairs.md) includes the failing controls, local results and hosted runs.

Resume P18 at the container build-and-boot check. Use a Docker-capable runner and a disposable database to exercise both image health checks. The PR targets `main` and remains in draft. Branch protection and the staging operator and budget are separate decisions. See the [go-live checklist](../../deployment/GO_LIVE_CHECKLIST.md).

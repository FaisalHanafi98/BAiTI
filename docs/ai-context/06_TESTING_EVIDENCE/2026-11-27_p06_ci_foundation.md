# Testing & Verification Evidence — 27 November 2026 (P06 CI & Branch Protection)

## Scope

Local syntax, configuration, and API-freshness validation of P06 (`PACKET_06_cicd.md`) deliverables on branch `igumi`. Remote GitHub Actions execution is **not** claimed and remains **unexecuted pending `G-PUSH`**.

## Checks Run

1. **YAML Parsing (`org.yaml.snakeyaml.Yaml` under Amazon Corretto `21`)**
   - `.github/workflows/ci-backend.yml` — `YAML_OK` (`type=LinkedHashMap`), zero `docker` or service-container steps.
   - `.github/workflows/ci-frontend.yml` — `YAML_OK` (`type=LinkedHashMap`), zero remote `npm audit` upload steps.
   - `.github/dependabot.yml` — `YAML_OK` (`type=LinkedHashMap`).
2. **TOML Parsing (Python `tomllib.loads`)**
   - `.gitleaks.toml` — exited `0`; allowlists scoped strictly to `backend/openapi.json`, `frontend/src/api/types.gen.ts`, `backend/src/test/`, and `frontend/tests/`.
3. **OpenAPI / TypeScript Freshness Gate**
   - `npm.cmd --prefix frontend run generate:api` followed by `git diff --exit-code frontend/src/api/types.gen.ts` exited `0` (zero drift).
4. **Pre-commit Hook Readiness**
   - Verified via `.hooks/pre-commit` (`secret_scan.py --staged` and `unicode_scan.py --staged`) upon local staging and commit on `igumi`.

## Explicit Limitations

- Hosted GitHub Actions workflow execution (`CI Backend / verify-backend`, `CI Frontend / verify-frontend`) and remote branch-protection rule enforcement on GitHub are **unexecuted** until `G-PUSH`.
- Backend/frontend application tests were already run and passed under P13 (`303` unit/architecture + `204` native PG16 ITs + `28` Vitest + Chrome E2E); no application source code changed in P06.

# Session Record — 27 November 2026 (P06 Local CI Workflows & Branch Protection)

## Scope & Constraints

- Executed `PACKET_06_cicd.md` on local branch `igumi` (`no push`).
- Applied the 27 October 2026 P06 constraints:
  - Native Ubuntu PostgreSQL `16` service setup in GitHub Actions without Docker, containers, or `act`.
  - No CD workflows, Dockerfiles, or deployment stubs (deferred to `P18` pending local RA acceptance and Decision `D3`).
  - No remote `npm audit` inventory uploads.
  - Explicitly classify all GitHub Actions files as locally authored and syntactically validated only, not remotely executed on GitHub until `G-PUSH`.

## Files Authored

- `.github/workflows/ci-backend.yml` — Backend CI workflow (`verify-backend`):
  provisions native PostgreSQL `16` (`baiti_migrator` + unprivileged `baiti_app`,
  `citext` extension, ownership comment marker), Corretto `21`, gitleaks,
  `./mvnw -B verify`, JaCoCo XML + `openapi.json` checks/artifact upload, and
  cleanup in `if: always()`.
- `.github/workflows/ci-frontend.yml` — Frontend CI workflow (`verify-frontend`):
  `actions/checkout@v4`, `gitleaks/gitleaks-action@v2`, Node `22`,
  `npm ci --ignore-scripts`, `npm run generate:api` + `git diff --exit-code src/api/types.gen.ts`
  freshness gate, `npm run lint -- --max-warnings 0`, `npm run typecheck`,
  `npm test`, and `npm run build`.
- `.github/dependabot.yml` — Weekly dependency update schedule for `maven`
  (`/backend`), `npm` (`/frontend`), and `github-actions` (`/`).
- `.gitleaks.toml` — Extends default gitleaks rules with allowlists limited to
  generated OpenAPI artifacts (`backend/openapi.json`,
  `frontend/src/api/types.gen.ts`) and synthetic test fixtures
  (`backend/src/test/`, `frontend/tests/`).
- `docs/deployment/BRANCH_PROTECTION.md` — Branch protection and merge-gate
  specification for `main` and `dev` (`CI Backend / verify-backend`,
  `CI Frontend / verify-frontend`, `70%` backend / `60%` frontend coverage
  policy, `G-RLS` isolation gate, and deferred `P18` CD status).

## Verification Summary

- SnakeYAML parse validation passed for `.github/workflows/ci-backend.yml`,
  `.github/workflows/ci-frontend.yml`, and `.github/dependabot.yml` (`LinkedHashMap`).
- Python `tomllib.loads` validated `.gitleaks.toml` cleanly (`exit 0`).
- `npm.cmd --prefix frontend run generate:api` + `git diff --exit-code frontend/src/api/types.gen.ts`
  passed with zero drift.
- Hosted GitHub Actions execution has not occurred (`unexecuted pending G-PUSH`).

## Next Decision Point

- All non-deferred v1.0 packets (`P00`–`P13` + local `P06`) are complete on `igumi`.
- `P18` (Deployment/Docker/CD) is deferred until local RA acceptance and Decision `D3`.
- Awaiting owner instruction to either pause for local RA acceptance or proceed into v1.x modules (`P14` Facilities -> `P15` Community -> `P16` Visitors -> `P17` Notification Centre).

# Testing & Verification Evidence — 28 November 2026 (P18 Local Deployment Artifacts)

## Executed Local Checks

| Check | Result |
| --- | --- |
| `.env.example` parity (`application.yml` + `application-prod.yml`) | Passed (`15` referenced vars checked, `0` missing). |
| Shell syntax (`C:\Program Files\Git\bin\bash.exe -n`) | Passed on `scripts/backup/nightly_dump.sh` and `scripts/backup/restore_drill.sh` (`exit 0`). |
| Native PG `16.15` backup & scratch restore rehearsal (`127.0.0.1:55432`) | Passed: `pg_dump --format=custom --compress=6 --no-owner --no-privileges` dumped `baiti_test_acceptance_20261029_d9a1d543` (`144,380` bytes, `sha256: 6c65d659a1609dc7...`) in `0.32s`; TOC-filtered `pg_restore` into scratch DB `baiti_p18_restore_drill` + DML grants + canary queries completed in `2.13s` RTO (`33` successful Flyway rows, `baiti_app` `rolbypassrls=false`/`rolsuper=false`, `3/3` forced-RLS canary tables `units`/`bills`/`notifications`, fail-closed un-scoped `SELECT count(*) FROM units` as `baiti_app` returned `0`); scratch DB dropped afterward. |

## Unexecuted Checks (Blocked Locally / Deferred to Host Runner & Remote Target)

| Check | Status / Reason |
| --- | --- |
| `docker build` (`Dockerfile.backend`, `Dockerfile.frontend`) | Not executed locally — Docker Desktop daemon pipe unavailable (`workstation Docker repair not required`); runs on CI/container host once pushed. |
| `.github/workflows/cd.yml` & Fly.io SG (`D3`) deploy | Authored locally only; unexecuted pending `G-PUSH` authorization, `FLY_API_TOKEN`, and Fly.io SG target provisioning. |
| Target DB `I-7` canary, staging `J1`–`J4`, 2-night backup schedule | Left unchecked `[ ]` in `docs/deployment/GO_LIVE_CHECKLIST.md` until live staging/prod provisioning. |

# Governance and deterministic gate verification — 26 November 2026

Verified on `igumi` (from `56eb320`) in the canonical checkout. Pre-existing
uncommitted planning/audit/research docs and `backend/.local/` artifacts were
preserved untouched.

## Backend (`mvn -o verify` under Amazon Corretto `21.0.13`)

System default `java -version` was Corretto `1.8.0_512`; `JAVA_HOME` was set
explicitly to `C:\Users\faisa\AppData\Local\Programs\Amazon-Corretto-21\jdk21.0.13_0`
(`openjdk version "21.0.13"`). Local PostgreSQL `16.15` cluster ran on
`127.0.0.1:55432` with separate `baiti_migrator` and `baiti_app` roles.

| Check | Result |
| --- | --- |
| Spotless (`spotless:check`) | Passed (`194` files clean). |
| Surefire unit & architecture suite | `151` tests run, `0` failures, `0` errors, `0` skips (includes `ArchitectureTest` 7, `NativeBootstrapArchitectureTest` 1). |
| Failsafe integration suite (`test-settings-acceptance.json` -> `baiti_test_acceptance_20261029_d9a1d543`) | `190` tests run, `0` failures, `0` errors, `0` skips (Flyway migrated V30 -> v33; `TenantIsolationIT` 8, `PermissionMatrixIT` 6, `PeopleModuleIT` 11, `PropertyModuleIT` 9, `PlatformAccessIT` 9). |
| JaCoCo report | Analyzed `119` classes; `BUILD SUCCESS` in `01:55 min`. |

*Note on `test-settings.json` (`baiti_test_f0`):* an initial run against
`baiti_test_f0` passed all `151` unit tests and `187/190` integration tests,
failing `3` cases in `PlatformAccessIT` (`expected: 1L but was: 0L`) because
`baiti_test_f0` lacks the `foundation-platform.sql` seed row. Switching to
`test-settings-acceptance.json` (`baiti_test_acceptance_20261029_d9a1d543`)
passed all `190` integration tests cleanly. `Invoke-NativeTests.ps1` could not
execute directly under host PowerShell `Restricted` script policy, so the
documented 7 environment keys were loaded into the shell process and `mvn -o verify`
invoked from `backend/`.

## Frontend (`frontend/`)

| Check | Result |
| --- | --- |
| `npm.cmd --prefix frontend run lint -- --max-warnings 0` | Passed (`0` warnings/errors). |
| `npm.cmd --prefix frontend run typecheck` | Passed (`tsc --noEmit`). |
| `npm.cmd --prefix frontend test` | Passed (`3` files, `14` tests: `session` 5, `routes` 4, `people` 5). |
| `npm.cmd --prefix frontend run build` | Passed in `4.05s` (`dist/assets/index-3Sh95Sd9.js` `466.20 kB` / `149.50 kB` gzip; `dist/assets/index-CBvAtl5o.css` `11.29 kB` / `3.36 kB` gzip). |

## Hooks & Workspace Core (`python`)

| Check | Result |
| --- | --- |
| `.hooks/secret_scan.py --staged` | Exit `0`. |
| `.hooks/unicode_scan.py` (clean `--staged` + clean text file) | Exit `0`. |
| `.hooks/unicode_scan.py` (synthetic `U+202E RLO` file) | Blocked, exit `1`. |
| `.hooks/unicode_scan.py` (synthetic `U+200B ZWSP` file) | Blocked, exit `1`. |
| `git hook run pre-commit` | Exit `0`. |
| `python ..\..\core\tools\ai.py doctor baiti` | Always-on payload `~1956` tokens (budget `2500` `[ok]`). |

## Deferred / Not Re-run

- Playwright end-to-end browser journey (`npm run test:browser`): not re-run
  (historical 22 November Chrome People evidence unchanged; zero application
  source files modified).
- Maven `ci` OWASP dependency-check profile: not run (requires external NVD feeds;
  P06 CI setup pending).

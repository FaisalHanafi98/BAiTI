# Native foundation implementation — 29 October 2026

Status: implementation continuing under the user's explicit direction; Docker,
hosting/VPS and deployment stay deferred. No agents were delegated. Branch:
`test/native-postgres-harness`, starting HEAD
`ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`. Earlier local work is preserved.
No commit, staging, push or GitHub PR has been made; message approval remains
required by CLAUDE.md and the shared commit SOP.

## Resume and native target

Read project/current-state and relevant Spring/TDD/security/database guides.
The repository had no evidence of a created BAiTI DB. Standard-path/tool/process/
listener checks found no usable native installation; service enumeration was
restricted. A private PostgreSQL 16.15 binary runtime was downloaded through
the official PostgreSQL→EDB route and unpacked under ignored backend/.local.
Its SHA-256/provenance and native runner are in
[the run guide](../../testing/NATIVE_POSTGRES.md).

The isolated data directory and synthetic `baiti_test_f0` database use loopback
55432, separate app/migrator roles and a per-target ownership comment. No Windows
service/global PATH change or Docker was made. Restricted initdb was slow and
its data was preserved locally; a fresh cluster was initialised outside the
sandbox. It was restarted on 29 October after the earlier process had stopped.
Credentials remain in an ACL-restricted ignored settings file, never source.

All 28 working-tree migrations applied to the fresh private target. The existing
local V18 user_id correction is part of those bytes and remains untouched.
HEAD's original V18 contains duplicate updated_by columns; a future atomic
publication must include/account for that pre-existing prerequisite explicitly.
No existing migration was rewritten, repaired in Flyway history or reset.

## Implemented and observed

- Native test configuration, credential-safe diagnostics, real-catalog target/
  role/ownership preflight, adapted HealthIT, MigrationIT and negative controls.
  Initial preflight used the wrong database-comment catalog; a real PG failure
  exposed it, and shobj_description plus implicit database-owner handling fixed it.
- Java INET and CHAR(3) mismatches were reproduced by schema validation; ActivityLog
  uses InetAddress and Bill explicitly maps CHAR. IPv4/IPv6 binding regressed
  from host(varchar) errors to real PG16 success. DDL is unchanged.
- Production tenant resolver does not exist yet. Explicit test-only fixed-tenant
  configuration permits foundation/JPA boot and per-transaction fixture context;
  it is not P05 or G-RLS proof.
- Role-permission save/flush originally omitted tenant_id and failed RLS. An
  explicit composite-key RolePermission entity now inherits tenant/audit fields
  from TenantScopedBaseEntity; the UUID-id base extends it. Actual grant/revoke
  persistence, duplicate behavior and same-tenant domain checks are tested.
- Five architecture rules are armed with calendar LocalDate preserved. Controller
  and JWT checks are currently vacuous because those implementations are absent.
- A runner loads only seven native-test environment keys, restores the previous
  process environment and preserves Maven exit status. It does not load fixture
  administrator credentials or provision/reset a database.

The complete runner on 29 October passed **57 unit/architecture and 11 integration
tests**, zero failures/errors/skips, in 34.406 seconds. Source: raw ignored
`docs/audits/foundation-2026-10-29/12-full-native-runner.log`. Subsequent edits
require affected tests; foundation characterization is still being extended.

## Limits and next work

The two fixed A/B tenants were seeded by the private fixture administrator and
tests roll back their own writes. That is not ordinary onboarding proof. Current
passes do not establish full aggregate coverage, upgrade/recovery paths, all
same-tenant FKs, P05 authentication/context/pool handling, G-RLS I1–I9, business
workflows, frontend, hosted CI or release readiness. Preserve SQL/Anep hashes,
record fresh final outcomes, finish remaining F0 characterization and proceed
through bounded repairs before P05. Keep atomic source/test/evidence groups
separate from earlier research/file-organisation changes and ignored runtime data.

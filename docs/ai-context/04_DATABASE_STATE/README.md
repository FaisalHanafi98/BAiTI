# Database state evidence

Current navigation — 29 October 2026.

An owned native PostgreSQL 16.15 test cluster now exists under ignored
`backend/.local/postgres16/`, with synthetic `baiti_test_f0` on loopback port
55432. All 28 working-tree migrations were freshly applied on 27 October and
their checksums validated on later runs. The pre-existing local V18 user_id
correction was included without alteration. This is the only inspected applied
target; other databases/production history remain unknown. No migration was
edited or added by the native-harness implementation.

Role/grant, schema and focused persistence evidence is linked from
[current status](../01_CURRENT_STATUS.md) and
[native test evidence](../06_TESTING_EVIDENCE/2026-10-27_native_harness.md).
The two named A/B tenants are privileged synthetic fixture setup; ordinary
application/migrator onboarding and full G-RLS are not proved by that seed.

Earlier snapshot — 22 October:

The [database blueprint](../../blueprint/04_DATABASE_DESIGN.md) owns the schema contract. SQL V1–V28 exists; applied target history and runtime behavior remain unverified. No DB operation occurred during file organization. Follow the F0 work order and never infer applied history from file presence.

Earlier contradictory migration/seed assumptions are preserved in [archive](../../../archive/context-2026-05-10/04_DATABASE_STATE/).

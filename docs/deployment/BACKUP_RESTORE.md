# BAiTI Backup & Restore Policy (P18)

References: `03_ARCHITECTURE.md §13` (RPO `<= 24 h`, RTO `<= 4 h`, `30`-day retention).

## 1. Automated Nightly Backup

Script: [nightly_dump.sh](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/scripts/backup/nightly_dump.sh)

- Uses custom-format compressed `pg_dump` (`--format=custom --compress=6 --no-owner --no-privileges`), emits a `.sha256` checksum, optionally uploads to `BACKUP_S3_URI`, and prunes files older than `RETENTION_DAYS` (default `30`).
- **Role note (`FORCE ROW LEVEL SECURITY`)**: because tenant tables enforce `FORCE ROW LEVEL SECURITY` and both `baiti_app` and `baiti_migrator` use `NOBYPASSRLS`, logical `pg_dump` must connect as the platform admin or a dedicated read-only `BYPASSRLS` backup role (never reuse that role in the application runtime pool).
- Schedule via host cron / platform scheduled machine (`02:30 UTC` / `10:30 MYT` or off-peak `18:30 UTC` / `02:30 MYT`):
  ```cron
  30 18 * * * /opt/baiti/scripts/backup/nightly_dump.sh >> /var/log/baiti-backup.log 2>&1
  ```

## 2. Restore Rehearsal Procedure

Script: [restore_drill.sh](file:///c:/Users/faisa/OneDrive/Desktop/Work/Development/projects/baiti/scripts/backup/restore_drill.sh)

1. Verifies `.sha256` integrity of the `.dump` archive.
2. Creates a disposable scratch database (`baiti_restore_drill_<timestamp>`) owned by `baiti_migrator` with `citext` and `USAGE` grant to `baiti_app`.
3. Runs `pg_restore` (`--exit-on-error --no-owner --no-privileges`) with a filtered TOC list (skipping cluster-owned `citext` extension DDL already provisioned during DB bootstrap), then re-applies `baiti_app` DML `GRANT`s on restored tables and sequences.
4. Asserts schema/RLS canaries:
   - `flyway_schema_history` has all expected successful migrations (`>= 28`).
   - `baiti_app` remains non-superuser with `rolbypassrls = false` and reads fail-closed (`0` rows without `app.current_tenant`).
   - Canary tenant tables (`units`, `bills`, `notifications`) retain `relrowsecurity = true` and `relforcerowsecurity = true`.
5. Records total elapsed RTO seconds and drops the disposable scratch DB cleanly on exit.

## 3. Secrets Escrow

Store `DB_MIGRATOR_PASSWORD`, `DB_APP_PASSWORD`, `JWT_SECRET`, and off-site bucket credentials in the team's shared password manager. Losing `JWT_SECRET` forces global sign-out upon rotation (acceptable); losing DB credentials requires a platform console password reset + secret rotation (`RUNBOOK.md`).

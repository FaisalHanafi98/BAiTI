#!/usr/bin/env bash
# BAiTI restore drill: restores a custom-format pg_dump archive into a disposable scratch DB,
# runs schema/RLS/role smoke assertions (matching I-7/two-role policy), records RTO elapsed seconds,
# and drops the disposable scratch DB cleanly on exit.
set -euo pipefail

DUMP_FILE="${1:?Usage: restore_drill.sh <dump-file>}"
PGHOST="${PGHOST:-127.0.0.1}"
PGPORT="${PGPORT:-5432}"
PGADMIN_USER="${PGADMIN_USER:-postgres}"
PGADMIN_DB="${PGADMIN_DB:-postgres}"
PSQL_BIN="${PSQL_BIN:-psql}"
PG_RESTORE_BIN="${PG_RESTORE_BIN:-pg_restore}"
DB_MIGRATOR_USER="${DB_MIGRATOR_USER:-baiti_migrator}"
DB_APP_USER="${DB_APP_USER:-baiti_app}"
KEEP_SCRATCH="${KEEP_SCRATCH:-false}"
SCRATCH_DB="baiti_restore_drill_$(date -u +%Y%m%d%H%M%S)_$$"
TMP_TOC="$(mktemp)"

[[ -f "${DUMP_FILE}" ]] || { echo "Dump file not found: ${DUMP_FILE}" >&2; exit 1; }

if [[ -f "${DUMP_FILE}.sha256" ]] && command -v sha256sum >/dev/null 2>&1; then
  (cd "$(dirname "${DUMP_FILE}")" && sha256sum -c "$(basename "${DUMP_FILE}.sha256")")
fi

cleanup() {
  rm -f "${TMP_TOC}"
  if [[ "${KEEP_SCRATCH}" != "true" ]]; then
    "${PSQL_BIN}" -h "${PGHOST}" -p "${PGPORT}" -U "${PGADMIN_USER}" -d "${PGADMIN_DB}" -X \
      -c "DROP DATABASE IF EXISTS \"${SCRATCH_DB}\";" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT

START_EPOCH="$(date +%s)"

"${PSQL_BIN}" -h "${PGHOST}" -p "${PGPORT}" -U "${PGADMIN_USER}" -d "${PGADMIN_DB}" -X -v ON_ERROR_STOP=1 <<SQL
CREATE DATABASE "${SCRATCH_DB}" OWNER "${DB_MIGRATOR_USER}";
SQL

"${PSQL_BIN}" -h "${PGHOST}" -p "${PGPORT}" -U "${PGADMIN_USER}" -d "${SCRATCH_DB}" -X -v ON_ERROR_STOP=1 <<SQL
CREATE EXTENSION IF NOT EXISTS citext;
ALTER SCHEMA public OWNER TO "${DB_MIGRATOR_USER}";
GRANT USAGE ON SCHEMA public TO "${DB_APP_USER}";
SQL

"${PG_RESTORE_BIN}" -l "${DUMP_FILE}" | grep -vE "^[0-9]+; [0-9]+ [0-9]+ (EXTENSION|COMMENT) .*extension citext|EXTENSION - citext|COMMENT - EXTENSION citext" > "${TMP_TOC}" || true
if [[ ! -s "${TMP_TOC}" ]]; then
  echo "Failed to build filtered pg_restore TOC list" >&2
  exit 1
fi

"${PG_RESTORE_BIN}" \
  --host="${PGHOST}" \
  --port="${PGPORT}" \
  --username="${DB_MIGRATOR_USER}" \
  --dbname="${SCRATCH_DB}" \
  --no-owner \
  --no-privileges \
  --use-list="${TMP_TOC}" \
  --exit-on-error \
  "${DUMP_FILE}"

"${PSQL_BIN}" -h "${PGHOST}" -p "${PGPORT}" -U "${DB_MIGRATOR_USER}" -d "${SCRATCH_DB}" -X -v ON_ERROR_STOP=1 <<SQL
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO "${DB_APP_USER}";
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO "${DB_APP_USER}";
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO "${DB_APP_USER}";
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO "${DB_APP_USER}";
SQL

MIGRATIONS="$("${PSQL_BIN}" -h "${PGHOST}" -p "${PGPORT}" -U "${DB_MIGRATOR_USER}" -d "${SCRATCH_DB}" -X -At -c \
  "SELECT count(*) FROM flyway_schema_history WHERE success = true;")"
BYPASS_COUNT="$("${PSQL_BIN}" -h "${PGHOST}" -p "${PGPORT}" -U "${DB_MIGRATOR_USER}" -d "${SCRATCH_DB}" -X -At -c \
  "SELECT count(*) FROM pg_roles WHERE rolname = '${DB_APP_USER}' AND rolbypassrls = false AND rolsuper = false;")"
FORCED_RLS_TABLES="$("${PSQL_BIN}" -h "${PGHOST}" -p "${PGPORT}" -U "${DB_MIGRATOR_USER}" -d "${SCRATCH_DB}" -X -At -c \
  "SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace WHERE n.nspname = 'public' AND c.relname IN ('units','bills','notifications') AND c.relrowsecurity = true AND c.relforcerowsecurity = true;")"

[[ "${MIGRATIONS}" -ge 28 ]] || { echo "Expected >=28 applied Flyway migrations, got ${MIGRATIONS}" >&2; exit 1; }
[[ "${BYPASS_COUNT}" == "1" ]] || { echo "Expected non-super NOBYPASSRLS role ${DB_APP_USER}, got ${BYPASS_COUNT}" >&2; exit 1; }
[[ "${FORCED_RLS_TABLES}" == "3" ]] || { echo "Expected FORCED RLS on canary tables (units,bills,notifications), got ${FORCED_RLS_TABLES}" >&2; exit 1; }

END_EPOCH="$(date +%s)"
ELAPSED="$((END_EPOCH - START_EPOCH))"
echo "Restore drill PASSED: db=${SCRATCH_DB} migrations=${MIGRATIONS} forced_rls_canary=${FORCED_RLS_TABLES}/3 elapsed_s=${ELAPSED}"

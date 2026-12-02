#!/usr/bin/env bash
# BAiTI nightly logical backup (03_ARCHITECTURE.md §13, 30-day retention).
# Because all tenant tables enforce FORCE ROW LEVEL SECURITY and baiti_app/baiti_migrator
# carry NOBYPASSRLS, pg_dump MUST run as a dedicated BYPASSRLS backup role (or platform admin).
# Usage:
#   PGHOST=127.0.0.1 PGPORT=5432 PGDATABASE=baiti PGUSER=postgres PGPASSWORD=... ./nightly_dump.sh
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-./backups}"
RETENTION_DAYS="${RETENTION_DAYS:-30}"
PG_DUMP_BIN="${PG_DUMP_BIN:-pg_dump}"
TIMESTAMP="$(date -u +%Y%m%dT%H%M%SZ)"

: "${PGHOST:?Set PGHOST}"
: "${PGPORT:=5432}"
: "${PGDATABASE:?Set PGDATABASE}"
: "${PGUSER:?Set PGUSER}"
: "${PGPASSWORD:?Set PGPASSWORD}"

mkdir -p "${BACKUP_DIR}"
DUMP_FILE="${BACKUP_DIR}/baiti_${PGDATABASE}_${TIMESTAMP}.dump"

START_EPOCH="$(date +%s)"
"${PG_DUMP_BIN}" \
  --format=custom \
  --compress=6 \
  --no-owner \
  --no-privileges \
  --host="${PGHOST}" \
  --port="${PGPORT}" \
  --username="${PGUSER}" \
  --file="${DUMP_FILE}" \
  "${PGDATABASE}"

if command -v sha256sum >/dev/null 2>&1; then
  sha256sum "${DUMP_FILE}" > "${DUMP_FILE}.sha256"
elif command -v shasum >/dev/null 2>&1; then
  shasum -a 256 "${DUMP_FILE}" > "${DUMP_FILE}.sha256"
fi

if [[ -n "${BACKUP_S3_URI:-}" ]]; then
  aws s3 cp "${DUMP_FILE}" "${BACKUP_S3_URI%/}/$(basename "${DUMP_FILE}")"
  if [[ -f "${DUMP_FILE}.sha256" ]]; then
    aws s3 cp "${DUMP_FILE}.sha256" "${BACKUP_S3_URI%/}/$(basename "${DUMP_FILE}.sha256")"
  fi
fi

find "${BACKUP_DIR}" -type f \( -name 'baiti_*.dump' -o -name 'baiti_*.dump.sha256' \) -mtime +"${RETENTION_DAYS}" -delete

END_EPOCH="$(date +%s)"
ELAPSED="$((END_EPOCH - START_EPOCH))"
SIZE_BYTES="$(wc -c < "${DUMP_FILE}" | tr -d ' ')"
echo "Backup complete: file=${DUMP_FILE} size_bytes=${SIZE_BYTES} elapsed_s=${ELAPSED}"

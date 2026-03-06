#!/usr/bin/env bash
# ──────────────────────────────────────────────────────────────
# wait-for-db.sh — Poll PostgreSQL until it's ready
# Usage: ./scripts/wait-for-db.sh
# Timeout: 30 seconds
# ──────────────────────────────────────────────────────────────

set -e

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
DB_USER="${DB_USER:-postgres}"
DB_NAME="${DB_NAME:-guardem}"

TIMEOUT=30
ELAPSED=0

echo "⏳ Waiting for PostgreSQL at ${DB_HOST}:${DB_PORT}..."

until pg_isready -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" > /dev/null 2>&1; do
  if [ "$ELAPSED" -ge "$TIMEOUT" ]; then
    echo "❌ ERROR: PostgreSQL not ready after ${TIMEOUT}s. Aborting."
    exit 1
  fi
  echo "   Waiting... (${ELAPSED}s / ${TIMEOUT}s)"
  sleep 2
  ELAPSED=$((ELAPSED + 2))
done

echo "✅ PostgreSQL is ready! (took ${ELAPSED}s)"

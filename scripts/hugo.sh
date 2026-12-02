#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export PATH="$ROOT/.tools/dart-sass:$ROOT/node_modules/.bin:$PATH"
if [[ -x "$ROOT/.tools/hugo" ]]; then
  HUGO="$ROOT/.tools/hugo"
else
  HUGO="${HUGO_BIN:-hugo}"
fi
exec "$HUGO" "$@"

#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
cli="${SCULTA_CLI:-../sculta/bin/sculta.mjs}"
for script in models/*/*.txt; do
  base="${script%.txt}"
  view=iso
  case "$base" in
    models/rocket/*) view=front ;;
    models/computer/open) view=right ;;
  esac
  echo "$base"
  node "$cli" eval --strict --scene --view "$view" --size 1000 \
    --render "$base.png" --out "$base.glb" "$script" >/dev/null
done

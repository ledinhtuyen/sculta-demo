#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
cli="${SCULTA_CLI:-../sculta/bin/sculta.mjs}"
for script in models/*/*.txt; do
  base="${script%.txt}"
  view=iso
  case "$base" in
    models/rocket/detail) view=iso ;;
    models/computer/detail) view=right ;;
    models/pump/detail) view=front ;;
    models/rocket/*) view=front ;;
    models/computer/open) view=right ;;
  esac
  echo "$base"
  node "$cli" eval --strict --scene --out "$base.step" --draw "$base.svg" "$script" >/dev/null
  node "$cli" eval --strict --scene --view "$view" --size 1000 \
    --render "$base.png" --out "$base.glb" "$script" >/dev/null
done

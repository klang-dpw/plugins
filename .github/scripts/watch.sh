#!/bin/bash
# For a machine that isn't GitHub's, each hour: whether the feed goes on being published, at each address that Macs have. It
# holds no key and writes nothing but its own clone. Ends with 1 and says why; tell somebody once that is so twice in a row.
#   [FILES_RELEASE=<owner>/<name>@<tag>] bash watch.sh <its clone of this repository> <address>…
set -euo pipefail
clone=$1
shift
git -C "$clone" pull --quiet --ff-only
files=()
if [ -n "${FILES_RELEASE:-}" ]; then files=(--files "https://github.com/${FILES_RELEASE%@*}/releases/download/${FILES_RELEASE##*@}/"); fi
code=0
for at in "$@"; do
  klang-feed status --feed "$clone" --at "$at" ${files[@]+"${files[@]}"} --within 26 > /tmp/klang-watch.$$ || { code=1; echo "$at:"; grep '^!' /tmp/klang-watch.$$ || echo "It can't be read."; }
  rm -f /tmp/klang-watch.$$
done
exit "$code"

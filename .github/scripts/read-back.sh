#!/bin/bash
# What was just published, as a Mac reads it that never saw it, at one of the addresses that Macs have. What a person has to
# do within some weeks is told once, in an issue of its own, by the one of them that TELLS: today's publishing did nothing wrong.
set -euo pipefail
at=$1
said="$RUNNER_TEMP/said"
# Large files lie in a release, `owner/name@tag`, whichever address the rest is read from.
files=()
if [ -n "${FILES_RELEASE:-}" ]; then files=(--files "https://github.com/${FILES_RELEASE%@*}/releases/download/${FILES_RELEASE##*@}/"); fi
# What GitHub serves may be ten minutes old.
for try in 1 2 3 4; do
  if klang-feed status --at "$at" ${files[@]+"${files[@]}"} --within 1 > "$said"; then
    cat "$said"
    if [ "${TELLS:-}" = true ] && grep '^soon: ' "$said" > "$RUNNER_TEMP/soon"; then
      { cat "$RUNNER_TEMP/soon"; printf '\nWhat to do: [the keys](../blob/main/KEYS.md#what-ends). Close this once it is done.\n'; } > "$RUNNER_TEMP/soon.md"
      bash "$(dirname "$0")/tell.sh" "Something ends soon" "$RUNNER_TEMP/soon.md" once
    fi
    exit 0
  fi
  cat "$said"
  [ "$try" = 4 ] || sleep "${WAIT:-240}"
done
exit 1

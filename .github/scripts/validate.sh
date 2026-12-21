#!/bin/bash
# Validates what the feed has, and tells the next job whether it could, and what it stops. That something is wrong with a
# plugin is what the reports are for, and no fault of the run.
#   bash validate.sh <the reports' folder> [<more for klang-feed validate>…]
set -euo pipefail
reports=$1
shift
began=$(date +%s)
klang-feed validate --news --reports "$reports" "$@" || echo "It ended with $?."
# All of them are written at the end, or none.
fresh() { find "$reports" -name '*.json' -exec cat {} + | jq -rs --argjson began "$began" "[.[] | select(((.at | fromdateiso8601) >= \$began) and ($1)) | .package] | unique | join(\", \")"; }
[ -n "$(fresh true)" ] || { echo "::error::It wrote no report."; exit 1; }
# An answer from before stands while none can be had. Where all are from before yesterday, nobody answers us any more.
files='.checks[] | select(.check == "file.gone" or .check == "file.changed")'
if [ -n "$(fresh "any($files; true)")" ] && [ -z "$(fresh "any($files; .outcome != \"not-run\" and (.at | fromdateiso8601) >= \$began - 93600)")" ]; then
  echo "::error::Nobody could be asked whether any plugin's file is still there."; exit 1
fi
echo "stops=$(fresh 'any(.checks[]; .outcome == "stops")')" >> "$GITHUB_OUTPUT"

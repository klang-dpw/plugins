#!/bin/bash
# The reports that main's own daily validation wrote last, into this folder; none is no fault, as the first has none before it.
set -euo pipefail
into=$1
mkdir -p "$into"
# Some runs end red and still wrote theirs: that something is wrong is what a report is for.
runs=$(gh run list --repo "$GITHUB_REPOSITORY" --workflow validate.yml --branch main --status completed --limit 20 --json databaseId,event,headBranch --jq '.[] | select(.event != "pull_request" and .headBranch == "main") | .databaseId')
for run in $runs; do
  if gh run download "$run" --repo "$GITHUB_REPOSITORY" --name reports --dir "$into" 2>/dev/null; then echo "The reports of run $run."; exit 0; fi
done
echo "Nobody has validated yet."

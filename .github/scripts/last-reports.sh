#!/bin/bash
# The reports that main's own daily validation wrote last, into this folder. None is no fault, as the first has none before it;
# one that is there and can't be had is: an older one would be taken for the last.
set -euo pipefail
into=$1
mkdir -p "$into"
# Only what main starts by itself, or somebody who may write here: a fork's branch can be called main too, and its pull
# request runs its own copy of the workflow. Some end red and still wrote theirs: that something is wrong is what they are for.
runs=$(gh api "repos/$GITHUB_REPOSITORY/actions/workflows/validate.yml/runs?branch=main&status=completed&per_page=50" --jq '.workflow_runs[] | select((.event == "schedule" or .event == "workflow_dispatch") and .head_branch == "main" and .head_repository.id == .repository.id) | "\(.id) \(.created_at)"')
while read -r run at; do
  [ -n "$run" ] || continue
  has=$(gh api "repos/$GITHUB_REPOSITORY/actions/runs/$run/artifacts" --jq '[.artifacts[] | select(.name == "reports" and (.expired | not))] | length')
  [ "$has" != 0 ] || continue
  gh run download "$run" --repo "$GITHUB_REPOSITORY" --name reports --dir "$into"
  echo "The reports of run $run, begun $at."
  exit 0
done <<< "$runs"
echo "Nobody has validated yet, or not for a month."

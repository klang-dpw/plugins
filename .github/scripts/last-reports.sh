#!/bin/bash
# The reports that main's own daily validation wrote last, into this folder. None is no fault, as the first has none before it;
# one that is there and can't be had is: an older one would be taken for the last.
set -euo pipefail
into=$1
mkdir -p "$into"
# Only what main starts by itself, or somebody who may write here: a fork's branch can be called main too, and its pull
# request runs its own copy of the workflow. Asked for by what started them, so that no crowd of those hides ours. Some end
# red and still wrote theirs: that something is wrong is what they are for.
begun_by() {
  gh api "repos/$GITHUB_REPOSITORY/actions/workflows/validate.yml/runs?branch=main&event=$1&status=completed&per_page=50" --jq '.workflow_runs[] | select(.event == "'"$1"'" and .head_branch == "main" and .head_repository.id == .repository.id) | "\(.id) \(.created_at)"'
}
daily=$(begun_by schedule)
asked=$(begun_by workflow_dispatch)
runs=$(printf '%s\n%s\n' "$daily" "$asked" | sort -k 2,2r -k 1,1nr)
while read -r run at; do
  [ -n "$run" ] || continue
  has=$(gh api "repos/$GITHUB_REPOSITORY/actions/runs/$run/artifacts" --jq '[.artifacts[] | select(.name == "reports" and (.expired | not))] | length')
  [ "$has" != 0 ] || continue
  gh run download "$run" --repo "$GITHUB_REPOSITORY" --name reports --dir "$into"
  echo "The reports of run $run, begun $at."
  exit 0
done <<< "$runs"
echo "Nobody has validated yet, or not for a month."

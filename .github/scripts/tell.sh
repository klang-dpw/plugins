#!/bin/bash
# Says something in the one open issue that has this title, or in a new one. With “once” not again what was said there last.
set -euo pipefail
title=$1
body=$2
number=$(gh issue list --repo "$GITHUB_REPOSITORY" --state open --author app/github-actions --search "in:title \"$title\"" --json number --jq '.[0].number // empty')
if [ -z "$number" ]; then gh issue create --repo "$GITHUB_REPOSITORY" --title "$title" --body-file "$body"; exit 0; fi
if [ "${3:-}" = once ]; then
  last=$(gh issue view "$number" --repo "$GITHUB_REPOSITORY" --json body,comments --jq '[.body, (.comments[] | select(.viewerDidAuthor) | .body)] | last' | tr -d '\r')
  if [ "$last" = "$(cat "$body")" ]; then echo "Issue $number says it already."; exit 0; fi
fi
gh issue comment "$number" --repo "$GITHUB_REPOSITORY" --body-file "$body"

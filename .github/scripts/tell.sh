#!/bin/bash
# Says something in the one open issue that has this title, or in a new one. With “once” an open one says it already.
set -euo pipefail
title=$1
body=$2
number=$(gh issue list --repo "$GITHUB_REPOSITORY" --state open --author app/github-actions --search "in:title \"$title\"" --json number --jq '.[0].number // empty')
if [ -n "$number" ] && [ "${3:-}" = once ]; then echo "Issue $number says it already."
elif [ -n "$number" ]; then gh issue comment "$number" --repo "$GITHUB_REPOSITORY" --body-file "$body"
else gh issue create --repo "$GITHUB_REPOSITORY" --title "$title" --body-file "$body"; fi

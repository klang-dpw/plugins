#!/bin/bash
# Writes a pause that is out already into feed/decisions.json, as a pull request for the owner.
set -euo pipefail
# What it says is that it waits to be published, and it is.
klang-feed pause "$ID" "$REVISION" --why "$WHY" --since "$SINCE" > /dev/null
branch="pause/$ID/$REVISION/$(date -u +%Y%m%d%H%M%S)"
git config user.name "$APP[bot]"
git config user.email "$APP[bot]@users.noreply.github.com"
git switch --quiet --create "$branch"
git add -- feed/decisions.json
git commit --quiet --signoff --message "Pause $ID $REVISION"
git push --quiet "https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY" "HEAD:refs/heads/$branch"
printf 'It is paused already, for everybody: this writes it down. Until it is merged each publishing goes on with it, and says so. If it was nothing: `klang-feed resume %s %s --since %s` in a pull request of its own, and close this one.\n' "$ID" "$REVISION" "$SINCE" > "$RUNNER_TEMP/body.md"
gh pr create --repo "$GITHUB_REPOSITORY" --base main --head "$branch" --title "Pause $ID $REVISION" --body-file "$RUNNER_TEMP/body.md"

#!/bin/bash
# One branch and one pull request for a new release of the plugin that is named, out of what was measured of it.
set -euo pipefail
found=$1
id=$2
# An id as every feed has it, before it is any part of a command.
[[ $id =~ ^[a-z0-9-]{1,64}/[a-z0-9-]{1,64}$ ]] || { echo "::error::that is no plugin's id"; exit 1; }

words=$(mktemp -d)
klang-feed take "$found" "$id" --to "$words"
branch=$(cat "$words/branch.txt")
# Proposed already, and open, merged or refused: a person's no isn't asked again tomorrow. One of that name from somebody's
# fork is no proposal of ours.
ours=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "$branch" --state all --limit 100 --json isCrossRepository --jq 'map(select(.isCrossRepository | not)) | length')
if [ "$ours" != 0 ]; then echo "It was proposed already."; exit 0; fi

git config user.name "$APP[bot]"
git config user.email "$APP[bot]@users.noreply.github.com"
git switch --quiet --create "$branch"
git add -- "publishers/$id"
git commit --quiet --signoff --file "$words/title.txt"
# Over one that no pull request came of.
git push --quiet --force "https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY" "HEAD:refs/heads/$branch"
url=$(gh pr create --repo "$GITHUB_REPOSITORY" --base main --head "$branch" --title "$(cat "$words/title.txt")" --body-file "$words/body.md")
gh workflow run on-a-mac.yml --repo "$GITHUB_REPOSITORY" --ref main -f number="${url##*/}" -f commit="$(git rev-parse HEAD)"

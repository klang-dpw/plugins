#!/bin/bash
# One branch and one pull request for each finding in the file. What goes wrong with one is that one's alone.
set -euo pipefail
found=$1
base=$(git rev-parse HEAD)
to="https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY"
git config user.name "$APP[bot]"
git config user.email "$APP[bot]@users.noreply.github.com"

# In a shell of its own (below), which ends at the first thing that fails.
propose() {
  local id=$1 words branch url
  # An id as every feed has it, before it is any part of a command.
  [[ $id =~ ^[a-z0-9-]{1,64}/[a-z0-9-]{1,64}$ ]]
  # Nothing of the one before, staged or not, comes into this one.
  git switch --quiet --detach --force "$base"
  git clean -qfd
  words=$(mktemp -d)
  klang-feed take "$found" "$id" --to "$words"
  git add -- "publishers/$id"
  # By what it changes, so that the same finding has the same name every day.
  branch="bot/$id/$(git diff --cached | shasum -a 256 | cut -c1-12)"
  # Proposed already, and open, merged or refused: a person's no isn't asked again tomorrow.
  if [ -n "$(gh pr list --repo "$GITHUB_REPOSITORY" --head "$branch" --state all --json number --jq '.[].number')" ]; then
    return 0
  fi
  git commit --quiet --signoff --file "$words/title.txt"
  # Over one that no pull request came of.
  git push --quiet --force "$to" "HEAD:refs/heads/$branch"
  url=$(gh pr create --repo "$GITHUB_REPOSITORY" --base main --head "$branch" --title "$(cat "$words/title.txt")" --body-file "$words/body.md")
  gh workflow run on-a-mac.yml --repo "$GITHUB_REPOSITORY" --ref main -f number="${url##*/}"
}
export -f propose
export found base to

failed=0
while IFS= read -r id; do
  bash -euo pipefail -c 'propose "$1"' propose "$id" < /dev/null || { echo "::error::$id was not proposed"; failed=1; }
done < <(jq -r '.found[].id' "$found")
exit "$failed"

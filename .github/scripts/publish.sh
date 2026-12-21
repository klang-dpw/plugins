#!/bin/bash
# What the owner approved, with today's word on it, onto the branch that is served. Nothing there is ever taken back or
# written over: the branch is the record of all that was said.
set -euo pipefail
reports=$1
served=$2
remote="https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY"

if [ -z "$(git ls-files feed/approvals)" ]; then echo "Nobody has approved this feed yet, so there is nothing to publish."; exit 0; fi
# Said by whoever is on call, before it is in the repository: publishing goes on with it, and says so, until it is.
if [ -n "${ID:-}" ]; then klang-feed pause "$ID" "$REVISION" --why "$WHY"; fi

git init --quiet --initial-branch published "$served"
# Where that can't be asked it ends here: only a branch that isn't there yet is begun.
there=$(git ls-remote "$remote" refs/heads/published)
if [ -n "$there" ]; then
  git -C "$served" fetch --quiet --depth 1 "$remote" published
  git -C "$served" reset --quiet --hard FETCH_HEAD
fi
klang-feed publish --to "$served" --reports "$reports"
git -C "$served" add --all
git -C "$served" -c user.name="publish" -c user.email="publish@users.noreply.github.com" commit --quiet --message "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
# Never by force: whoever published meanwhile has the later word.
git -C "$served" push --quiet "$remote" HEAD:refs/heads/published
echo "is=out" >> "$GITHUB_OUTPUT"

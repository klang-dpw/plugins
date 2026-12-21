#!/bin/bash
# What the owner approved, with today's word on it, onto the branch that is served. Nothing there is ever taken back or
# written over: the branch is the record of all that was said.
set -euo pipefail
reports=$1
served=$2
remote="https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY"

if [ -z "$(git ls-files feed/approvals)" ]; then echo "Nobody has approved this feed yet, so there is nothing to publish."; exit 0; fi
# Said by whoever is on call, before it is in the repository: publishing goes on with it, and says so, until it is.
if [ -n "${ID:-}${REVISION:-}${WHY:-}" ]; then
  if [ -z "${ID:-}" ] || [ -z "${REVISION:-}" ] || [ -z "${WHY:-}" ]; then echo "::error::Nothing is paused: it takes the plugin, its revision and why."; exit 1; fi
  klang-feed pause "$ID" "$REVISION" --why "$WHY"
fi

changed=
# Where that can't be asked it ends here: only a branch that isn't there yet is begun.
there=$(git ls-remote "$remote" refs/heads/published)
if [ -z "$there" ]; then git init --quiet --initial-branch published "$served"
else
  # With its history, though without what was in it: the branch is only ever added to, so a word that was there and isn't any
  # more was taken away, with the pause that it may have said. It is put back, and the tool goes on from the last.
  git clone --quiet --single-branch --branch published --filter=blob:none "$remote" "$served"
  # Begun anew it would forget every pause that nobody merged yet.
  if [ ! -f "$served/metadata/timestamp.json" ]; then echo "::error::The branch published holds no feed any more: INCIDENTS.md, “Publishing fails”."; exit 1; fi
  # What is there now, and then all that was ever added: whatever isn't there as it was first added.
  {
    git -C "$served" ls-tree -r HEAD -- metadata targets/status | awk '{ print "is", $3, $4 }'
    git -C "$served" log --reverse --raw --no-abbrev --no-renames --diff-filter=A --format= -- 'metadata/*.status.json' targets/status | awk '{ print "was", $4, $6 }'
  } | awk '$1 == "is" { is[$3] = $2; next } !seen[$3]++ && is[$3] != $2 { print $2, $3 }' > "$RUNNER_TEMP/lost"
  while read -r blob path; do
    mkdir -p "$served/$(dirname "$path")"
    git -C "$served" cat-file blob "$blob" > "$served/$path"
    changed=true
    echo "::warning::$path was changed or taken away on the branch published, and is put back."
  done < "$RUNNER_TEMP/lost"
fi
klang-feed publish --to "$served" --reports "$reports" | tee "$RUNNER_TEMP/published"
if grep -q '^! Another word than the last' "$RUNNER_TEMP/published"; then changed=true; fi
git -C "$served" add --all
git -C "$served" -c user.name="publish" -c user.email="publish@users.noreply.github.com" commit --quiet --message "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
# Never by force: whoever published meanwhile has the later word.
git -C "$served" push --quiet "$remote" HEAD:refs/heads/published
echo "is=out" >> "$GITHUB_OUTPUT"
if [ -n "$changed" ]; then echo "changed=true" >> "$GITHUB_OUTPUT"; fi

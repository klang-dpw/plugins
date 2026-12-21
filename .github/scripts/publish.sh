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

# Only the tool is given the key, and nothing that runs before it.
key=${KLANG_FEED_ONLINE_KEY:-}
unset KLANG_FEED_ONLINE_KEY
changed=
history=$(mktemp -d "$RUNNER_TEMP/history-XXXXXX")
# Where that can't be asked it ends here: only a branch that isn't there yet is begun.
there=$(git ls-remote "$remote" refs/heads/published)
if [ -z "$there" ]; then git init --quiet --initial-branch published "$served"
else
  # No link of it is made: whoever may write to the branch could lead what is written here to anywhere on this machine.
  git -c core.symlinks=false clone --quiet --single-branch --branch published "$remote" "$served"
  while IFS= read -r -d '' entry; do
    path=${entry#*$'\t'}
    rm -rf -- "${served:?}/$path"
    changed=true
    echo "::warning::Something on the branch published was no plain file, and is taken away."
  done < <(git -C "$served" ls-tree -r -z HEAD | grep -zv '^100644 ' || true)
  # Begun anew it would forget every pause that nobody merged yet.
  if [ ! -f "$served/metadata/timestamp.json" ]; then echo "::error::The branch published holds no feed any more: INCIDENTS.md, “Publishing fails”."; exit 1; fi
  # The branch is only ever added to, so a word that was there and isn't any more was taken away, with the pause that it may
  # have said. The tool is given every one there ever was, without its name: it knows ours by the signature.
  git -C "$served" log --raw --no-abbrev --no-renames --diff-filter=AM --format= -- metadata targets/status \
    | awk -F '[ \t]' '$2 == "100644" && $6 ~ /(^metadata\/[0-9]+\.status\.json|^targets\/status\/[^\/]*)$/ { print $4 }' | sort -u \
    | while read -r blob; do git -C "$served" cat-file blob "$blob" > "$history/$blob"; done
fi
KLANG_FEED_ONLINE_KEY=$key klang-feed publish --to "$served" --reports "$reports" --history "$history" | tee "$RUNNER_TEMP/published"
if grep -qE '^! (Another word than the last|[0-9]+ earlier words? of ours)' "$RUNNER_TEMP/published"; then changed=true; fi
git -C "$served" add --all
git -C "$served" -c user.name="publish" -c user.email="publish@users.noreply.github.com" commit --quiet --message "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
# Never by force: whoever published meanwhile has the later word.
git -C "$served" push --quiet "$remote" HEAD:refs/heads/published
echo "is=out" >> "$GITHUB_OUTPUT"
if [ -n "$changed" ]; then echo "changed=true" >> "$GITHUB_OUTPUT"; fi

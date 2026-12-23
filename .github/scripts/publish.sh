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
  # It goes by when it began, there as in the pull request that writes it down.
  since=$(date -u +%Y-%m-%dT%H:%M:%SZ)
  klang-feed pause "$ID" "$REVISION" --why "$WHY" --since "$since"
  echo "since=$since" >> "$GITHUB_OUTPUT"
fi

# Only the tool is given the key, and nothing that runs before it.
key=${KLANG_FEED_ONLINE_KEY:-}
unset KLANG_FEED_ONLINE_KEY
changed=
history=()
# Where that can't be asked it ends here: only a branch that isn't there yet is begun.
there=$(git ls-remote "$remote" refs/heads/published)
if [ -z "$there" ]; then git init --quiet --initial-branch published "$served"
else
  # No link of it is made: whoever may write to the branch could lead what is written here to anywhere on this machine.
  # And each file as it was written: git would write it otherwise where a file on the branch says so.
  git -c core.symlinks=false clone --quiet --no-checkout --single-branch --branch published "$remote" "$served"
  git -C "$served" config core.symlinks false
  echo '* -text -eol -ident -filter -working-tree-encoding' > "$served/.git/info/attributes"
  git -C "$served" checkout --quiet published
  # Nothing lies there but a feed's own files: git would go by one of its own names, and leave files of ours out.
  ours='^(metadata/[A-Za-z0-9_-][A-Za-z0-9._-]*|targets/([A-Za-z0-9_-][A-Za-z0-9._-]*/)*[0-9a-f]{64}\.[A-Za-z0-9._-]+)$'
  while IFS= read -r -d '' entry; do
    path=${entry#*$'\t'}
    if [[ $entry == '100644 '* && $path =~ $ours && ! $path =~ /[0-9a-f]{64}\.[^/]*/ ]]; then continue; fi
    rm -rf -- "${served:?}/$path"
    changed=true
    echo "::warning::Something on the branch published was no file of a feed, and is taken away."
  done < <(git -C "$served" ls-tree -r -z HEAD)
  # Begun anew it would forget every pause that nobody merged yet.
  if [ ! -f "$served/metadata/timestamp.json" ]; then echo "::error::The branch published holds no feed any more: INCIDENTS.md, “Publishing fails”."; exit 1; fi
  # The branch is only ever added to, so a word that was there and isn't any more was taken away, with the pause that it may
  # have said. The tool reads all that was ever there, and knows ours by the signature.
  history=(--history)
fi
# The plugins this feed serves itself lie in a release elsewhere, where the owner puts them. It is only asked whether they are there.
files=()
if [ -n "${FILES_RELEASE:-}" ]; then files=(--files "$FILES_RELEASE"); fi
GITHUB_TOKEN=$GH_TOKEN KLANG_FEED_ONLINE_KEY=$key klang-feed publish --to "$served" --reports "$reports" ${files[@]+"${files[@]}"} ${history[@]+"${history[@]}"} | tee "$RUNNER_TEMP/published"
if grep -qE '^! (Another word than the last|[0-9]+ earlier words? of ours|.* was paused at )' "$RUNNER_TEMP/published"; then changed=true; fi
# The rest is out all the same, or the next pause would wait for it: somebody is told.
if grep -qE '^! .*(with the large files|its large files are there)' "$RUNNER_TEMP/published"; then echo "amiss=true" >> "$GITHUB_OUTPUT"; fi
# What the tool holds the folder with is no file of the feed.
rm -f "$served/.publishing"
git -C "$served" add --all --force
git -C "$served" -c user.name="publish" -c user.email="publish@users.noreply.github.com" commit --quiet --message "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
# Never by force: whoever published meanwhile has the later word.
git -C "$served" push --quiet "$remote" HEAD:refs/heads/published
echo "is=out" >> "$GITHUB_OUTPUT"
if [ -n "$changed" ]; then echo "changed=true" >> "$GITHUB_OUTPUT"; fi

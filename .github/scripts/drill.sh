#!/bin/bash
# A copy of this repository to practise INCIDENTS.md in: with keys of its own, and a stand-in for GitHub that does what the
# workflows do, by their own scripts, on this Mac. Nothing in it reaches the real feed, the web, or your keys.
#   bash .github/scripts/drill.sh <a new folder>
set -euo pipefail
[ $# = 1 ] || { sed -n '2,4p' "$0"; exit 1; }
if [ -e "$1" ]; then echo "$1 is there already: name a new folder."; exit 1; fi
command -v klang-feed > /dev/null || { echo "klang-feed isn't on your path: get its release, as CONTRIBUTING.md says."; exit 1; }
from=$(git rev-parse --show-toplevel)
mkdir -p "$1"
here=$(cd "$1" && pwd -P)
mkdir "$here/home" "$here/bin" "$here/work"
export HOME="$here/home"
# Else the drill's keys would lie among yours.
unset KLANG_FEED_KEYS KLANG_FEED_ONLINE_KEY

git clone --quiet --no-hardlinks "$from" "$here/repo"
cd "$here/repo"
git remote remove origin
git checkout --quiet -B main
git config user.name "On call"
git config user.email "oncall@example.org"
git config maintenance.auto false
# A feed of its own: what the real one signed, and what it is called by, stays out of it.
rm -rf feed/root feed/approvals
says() { node -e '
  const { readFileSync, writeFileSync } = require("node:fs");
  const at = "feed/feed.json";
  writeFileSync(at, `${JSON.stringify({ ...JSON.parse(readFileSync(at, "utf8")), ...JSON.parse(process.argv[1]) }, null, 2)}\n`);
' "$1"; }
# The first approval of a feed that others send to takes what was found when each plugin was tried on a Mac, and the web. Here
# nothing is tried and nobody asked, so for that one alone it is a feed that nobody else sends to.
says '{ "identity": null, "approved": null, "open": false }'
# Which may install by themselves rests on the reports of when they were tried, which aren't in the repository.
node -e '
  const { readFileSync, writeFileSync } = require("node:fs");
  const at = "feed/decisions.json";
  writeFileSync(at, `${JSON.stringify({ ...JSON.parse(readFileSync(at, "utf8")), byItself: [] }, null, 2)}\n`);
'
# What the real feed serves itself lies in a release on the web, or doesn't yet: this one serves nobody's files.
rm -f publishers/*/*/*/hosted.json
klang-feed init --name "A drill" --no-passphrase > /dev/null
git add --all
git commit --quiet --signoff --message "A feed for the drill"
first() { klang-feed approve --unchecked --yes > "$here/work/approved" 2>&1; }
# A proposal may hold a plugin with a warning that the owner hasn't answered yet. The drill does without that one.
if ! first; then
  unanswered=$(sed -n '/^Not approved/,$p' "$here/work/approved" | sed -nE 's|^([a-z0-9-]+/[a-z0-9-]+) [0-9]+: .* warns.*|\1|p' | sort -u)
  for id in $unanswered; do rm -rf "publishers/$id"; done
  if [ -n "$unanswered" ]; then git add --all; git commit --quiet --signoff --message "Without what waits for an answer"; fi
  first || { sed -n '/^Not approved/,$p' "$here/work/approved"; exit 1; }
fi
says '{ "open": true, "repository": "https://github.com/drill/plugins" }'
klang-feed pages > /dev/null
git add --all
git commit --quiet --signoff --message "Approve"
git init --quiet --bare --initial-branch main "$here/work/remote.git"
git -C "$here/work/remote.git" config uploadpack.allowFilter true
git remote add origin "$here/work/remote.git"
git push --quiet --set-upstream origin main
# As on the real one, the online key is where the workflow has it, and not in your hand.
mv "$HOME"/.klang-feed/*/online.pem "$here/work/online.pem"

cat > "$here/bin/gh" <<'END'
#!/bin/bash
echo "GitHub was asked: gh $1 $2"
END
cat > "$here/github" <<'END'
#!/bin/bash
# This drill's GitHub. What it does is what the workflows do.
#   ./github publish [<plugin> <revision> <why>]   starts the workflow Publish by hand; with a plugin, to pause it
#   ./github propose <branch>                      pushes a branch of repo/, and opens a pull request
#   ./github merge <branch>                        merges that pull request, squashed, and publishes
#   ./github close <branch>                        closes it unmerged
#   ./github open                                  the pull requests that are open
# What every Mac reads is in site/. From repo/: klang-feed status --at ../site
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd -P)
remote="$here/work/remote.git"
publish() {
  export PATH="$here/bin:$PATH" GH_TOKEN=x GITHUB_REPOSITORY=drill/plugins APP=klang-gate
  export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0="url.file://$remote.insteadOf" GIT_CONFIG_VALUE_0="https://x-access-token:x@github.com/drill/plugins"
  export ID="${1:-}" REVISION="${2:-}" WHY="${3:-}"
  RUNNER_TEMP=$(mktemp -d "$here/work/run-XXXXXX")
  export RUNNER_TEMP GITHUB_OUTPUT="$RUNNER_TEMP/output"
  mkdir "$RUNNER_TEMP/reports" "$RUNNER_TEMP/home"
  git clone --quiet "$remote" "$RUNNER_TEMP/repo"
  cd "$RUNNER_TEMP/repo"
  KLANG_FEED_ONLINE_KEY=$(cat "$here/work/online.pem") HOME="$RUNNER_TEMP/home" bash .github/scripts/publish.sh "$RUNNER_TEMP/reports" "$RUNNER_TEMP/served"
  rm -rf "$here/site"
  git clone --quiet --branch published "$remote" "$here/site"
  if [ -n "$ID" ]; then
    SINCE=$(sed -n 's/^since=//p' "$GITHUB_OUTPUT")
    export SINCE
    bash .github/scripts/record.sh
    echo "Open, for the owner to merge: $(git branch --show-current)"
  fi
}
needs() { [ -n "${2:-}" ] || { echo "Say which branch: ./github $1 <branch>"; exit 1; }; }
case "${1:-}" in
  publish) shift; publish "$@" ;;
  propose) needs "$@"; git -C "$here/repo" push --quiet origin "$2"; echo "A pull request is open: $2" ;;
  merge)
    needs "$@"
    at=$(mktemp -d "$here/work/merge-XXXXXX")
    git clone --quiet "$remote" "$at/repo"
    cd "$at/repo"
    git config user.name GitHub
    git config user.email noreply@github.com
    git merge --quiet --squash "origin/$2" > /dev/null || { echo "It can't be merged: main says something else there by now. Bring the branch up to date, or close it."; exit 1; }
    git commit --quiet --signoff --message "Merge $2"
    git push --quiet origin HEAD:main
    git push --quiet origin --delete "$2"
    publish
    ;;
  close) needs "$@"; git -C "$remote" branch --quiet -D "$2"; echo "$2 is closed." ;;
  open) git -C "$remote" for-each-ref --format='%(refname:short)' refs/heads | grep -vx 'main\|published' || echo "None is open." ;;
  *) sed -n '2,8p' "$0" ;;
esac
END
chmod +x "$here/github" "$here/bin/gh"
"$here/github" publish > /dev/null
cat <<END

The drill is in $here. Begin in repo/, with INCIDENTS.md. In each terminal, first:

  export HOME='$here/home'; unset KLANG_FEED_KEYS

$(sed -n '3,8p' "$here/github" | cut -c3-)

Somebody writes: "Since I installed <a plugin of the list>, my firewall says that my music program calls an address
I don't know." Read the clock, and go. When you are done, throw the folder away.
END

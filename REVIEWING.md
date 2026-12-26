# Reviewing

Machines look at every revision. **People look at what is new, what is sensitive, and what the machines doubt.** A reviewer
decides whether it is merged; the owner's approval, afterwards, offers it.

## How much

| A full review | A light one |
| --- | --- |
| A new publisher, or a new plugin | A new version from a [verified](PUBLISHERS.md#prove-your-domain) publisher, signed by the same Apple team as the last, where only the version, the notes, the pictures and files on the same address changed |
| Another maker, website, licence or Apple team; other plugins or native IDs inside; another way to install | The same from the bot that looks for new releases |
| **Every version of a plugin that isn't signed by an Apple team.** With no team, "the same signer" says nothing | |
| Anything the checks warned of | |

**A light review** is reading what the checks found, and the difference in the manifest. The pull request shows the new one
as a new file, so ask for it: `git diff --no-index publishers/acme/gate/{1,2}/manifest.json`.

## A full review

Take the proposal's branch, on a Mac you use for this.

**1 · Is it who it says it is?**

- Is this the project's own repository, and not a fork with a likely name? How old is it, who else commits to it, where does
  the maker's website point?
- For a plugin under a maker's own name: is the pull request from one of the publisher's `accounts`?
- Does it change anything else than this one plugin's folder?

**2 · Is the file what the source says?** For an open-source plugin:

- Read what changed in the source since the version before: `https://github.com/<maker>/<repository>/compare/<old tag>...<new tag>`.
  For a new plugin, read what it does outside of sound: network, files it writes, programs it starts, scripts in its
  installer.
- What it does outside of sound belongs in `looked` in its manifest, for whoever installs it. Does that say all of what you found, and nothing milder?
- Was the release built on GitHub? `gh attestation verify <file> --repo <maker>/<repository>` says so where the maker
  has it. `HTTP 404` means that they don't, as most.
- Who made the release, and when, compared with the tag? A file added to an old release long after is a question.
- Is it the version it is called? `reportedVersion` is what the plugin says of itself. No machine compares the two, as many
  makers forget to change it; one that is newer inside than its release, or two apart, is a question.

**3 · Does it do what a plugin does?**

- The gate's comment names nothing that stops. A licence that nobody has read yet stops too: the owner reads it and adds it to
  `licences` in `feed/feed.json`, in a pull request of its own. Then close this one and open it again, and it is looked at again.
- Start *On a Mac* (Actions, *Run workflow*) once 1 and 2 are answered, as it runs the plugin. It takes the pull request's
  number and the commit you looked at: what was pushed since is not run. The comment then says whether everything the manifest measured is right, and whether each plug-in loads, plays, and keeps its
  settings, on Apple silicon and on Intel, and what is otherwise than in the version before. The bot starts it for its own.
- Open the installer without running it: does it only place the plugin? A disk image first:
  `hdiutil attach -nobrowse -readonly <file>`, then `pkgutil --expand-full <package> <new folder>`.
- Load it in [the test host](https://github.com/klang-dpw/klang-feed/blob/main/host/README.md), which lies in the tools' release as
  `host/build/klang-test-host`, and then in a DAW. Play something through it, move the controls, save and open the project
  again. Does it ask for the microphone, the network or your files?
- Read what the machines noted, too. `works.recall` names controls that don't come back: is it a meter, or one that matters?

**4 · Is the page right?**

- Read `publishers/<id>/README.md` as somebody who never saw it. Does it promise anything the plugin doesn't do? Are the words
  the sender's own? Does it name another company's product?
- Is the picture this version, whole, at its default settings, and credited?
- **Listen to every example**, both sides, on headphones: the files are in the package's `media/`. Do you hear what its words
  say? Any click, dropout or hiss that isn't the plugin's? May the music be passed on, and by whom does it say it is?
  An instrument has one side: does it sound as whoever plays it would want to be heard?
- Do `goodFor`, `controls` and the captions say only what the plugin's page, its controls and its picture show?
- Does the licence it names match the text it links to, for the binary too and not only the source?

**5 · Is it allowed?** Each line of [ACCEPTANCE.md](ACCEPTANCE.md).

None of this proves that a program is harmless. [SECURITY.md](SECURITY.md) says what we can't see, and a reviewer who has a
bad feeling and no reason says so to another before merging.

## Record it

A full review ends in `reviews/<publisher>/<plugin>/<revision>.md`, from [the form](reviews/README.md), in a pull request of its
own once the package is merged: whoever pushes to a proposal can't approve it any more. The owner approves nothing that
lacks one. It says what you looked at, not only what you decided, so that whoever looks next knows where nobody did.

## In the pull request

- **Labels say whose turn it is**: `waits for the sender`, `waits for a reviewer`, `waits for the owner`.
- **Aim to answer in a week.** If you can't, say so, and give it to somebody else.
- Say what has to change and which line asks for it. Write small things as a suggestion, which the
  sender takes with a click.
- Refuse by naming the line, and say what would change the answer.
- **Never merge your own.** Until there are two reviewers the owner may, and says so in the record.
- **Never run a stranger's plugin on a Mac that holds a key.** The one you approve on is not the one you try plugins on: GitHub's Macs
  try them ([*Try what is here*](.github/workflows)). A plugin the owner has approved may be installed there like on any other Mac.

## The owner's approval

On a Mac that runs no plugin under review. First what you decide about what is there, as a pull request, where there is any of it:

```sh
git switch main && git pull
gh run download <run> --pattern 'report-*' --dir tried      # of each plugin's last “On a Mac”
klang-feed tried $(find tried -name '*.json')
klang-feed fit acme/gate                                    # opens its files, and says whether it may install by itself
```

`fit` writes to `feed/decisions.json`, and so do you where you take a warning as it is: under `accepted`, with why, by whom and
until when. Commit that with `-s`, and merge it. Then the approval, which is made from what is merged:

```sh
git switch main && git pull
klang-feed approve
git switch -c approval && git add feed publishers && git commit -s -m "Approve"
```

It runs every check again and opens every new file itself. The one thing it takes from a workflow is whether the plugin works,
as nothing of it runs on this Mac: `tried` brings that. What came with no pull request, as the first plugins did, is tried with the
workflow *Try what is here*, whose reports are `tried-*`. It shows every value that would be signed for the first time,
with `!` before what changes which code runs, or whose. Read all of it. The approval is a pull request of its own, signed off
like any other, and published once that is merged. It names the commit it was made from, so everything in it is merged before it is made.

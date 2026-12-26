# How this repository is set up on GitHub

Written here so that a change is seen: a weekly workflow compares what GitHub says with these files.

| | |
| --- | --- |
| [main.json](main.json) | The ruleset for `main`: pull requests only, squashed, the gate's check from its own App, a review, and the owner's for what decides |
| [tags.json](tags.json) | Nobody makes, moves or deletes a tag: this repository has none |
| [published.json](published.json) | The branch `published`, which is what is served: added to by *Publish*, one commit after the other, and never written over or deleted |
| [repository.json](repository.json) | What may be done here, and by whom |

**The owner sets it up with one command**, once the repository is public, and again whenever a file here changes. Without
`--yes` it only says what it would do:

```sh
GH_TOKEN=$(gh auth token) node .github/scripts/set-up.mjs --feed https://<where Macs read it>/ --yes
```

It makes no key, no team and no App. Until the numbers below are in `main.json`, `main` has those of its rules that need neither: it is
never written over or deleted. GitHub takes pull requests from collaborators alone until then, and what the App would do is left out.

**The tool's repository**, `klang-feed`, is set up the same way with `--tool` in place of `--feed …`, from
[klang-feed/](klang-feed/repository.json): nobody deletes or moves a tag or writes over `main`, and only a tag `v…` makes a release.

**The gate's App** posts the check that a merge takes, and opens the bot's pull requests. Its rights are `gate_app` in
[repository.json](repository.json); its number is the repository's variable `GATE_APP_ID`, by which the workflows know that there is one, and its key
the secret `GATE_APP_KEY` of the environment `gate`, which only `main` may use.

**Before the gate's App and the teams exist**, some of this can't be filled in. `accounts` in `feed/feed.json` has the owner, and takes the App
too (`…[bot]`, whose number <https://api.github.com/users/NAME%5Bbot%5D> shows). `GATE_APP_ID` and `OWNER_ID` in `main.json` stand for the numbers GitHub gives the App
and the owner's team, and GitHub refuses the ruleset as long as they are there: `grep -rnE 'GATE_APP_ID|OWNER_ID' settings` finds them.

**With the App comes one more setting.** GitHub starts nothing on `pull_request_target` in a public repository unless an Actions
[policy](https://gh.io/securely-using-pull_request_target#default-policy-for-pull_request_target) allows it. Allow it for two workflows, before anybody but
collaborators may propose. *Post* uses it when a proposal is closed, to judge its commit again for another one that proposes the same. *Waiting* uses it to see
that a sender has pushed again; without it their proposal could be closed as unanswered. Neither reads or runs anything of a proposal. Until then such runs
end as “Startup failure”, and GitHub writes a mail about each. So both workflows are turned off until the App is there. Turn them on together with that
policy: `gh workflow enable Post` and `gh workflow enable Waiting`.

**The plugins this feed serves itself**, and their source, are too large for git and Pages. They lie in a release of a
repository of their own, as nothing here can be added to a release once it is made. The variable `FILES_RELEASE` names it,
`<owner>/<name>@<tag>`. After an approval that names a new one, and before it is merged, the owner puts it there:
`GITHUB_TOKEN=$(gh auth token) klang-feed upload --files <owner>/<name>@<tag>`. *Publish* has no right to that repository. A
new approval waits until all of its files are there; what is out already goes on without them, and an issue says what is missing.
That repository's own settings are in [hosted/](hosted/repository.json), set by hand: it runs nothing, and its tag stays. Set the variable only once `tools.json` names `klang-feed` 0.1.3 or later: an older one doesn't know it, and publishes nothing.

**Where it is served.** *Settings › Pages* takes its source from GitHub Actions, and its domain is the feed's own. The variables
`FEED_ADDRESS` and `MIRROR_ADDRESS` are what Macs read from, and *Publish* reads both back. `MIRROR_BUCKET` and
`MIRROR_ENDPOINT` name the mirror, any storage that speaks S3; its key, which may only write there, is `MIRROR_KEY_ID` and
`MIRROR_KEY` of the environment `mirror`. Until they are there the mirror is left out.

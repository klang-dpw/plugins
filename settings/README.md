# How this repository is set up on GitHub

Written here so that a change is seen: a weekly workflow compares what GitHub says with these files.

| | |
| --- | --- |
| [main.json](main.json) | The ruleset for `main`: pull requests only, squashed, the gate's check from its own App, a review, and the owner's for what decides |
| [tags.json](tags.json) | Nobody makes, moves or deletes a tag: this repository has none |
| [published.json](published.json) | The branch `published`, which is what is served: added to by *Publish*, one commit after the other, and never written over or deleted |
| [repository.json](repository.json) | What may be done here, and by whom |

`main.json`, `tags.json` and `published.json` are imported under *Settings › Rules › Rulesets › Import a ruleset*.

**The gate's App** posts the check that a merge takes, and opens the bot's pull requests. Its rights are `gate_app` in
[repository.json](repository.json); its number is the variable `GATE_APP_ID` and its key the secret `GATE_APP_KEY` of the
environment `gate`, which only `main` may use.

**Before the gate's App and the teams exist**, some of this can't be filled in. `accounts` in `feed/feed.json` has the owner, and takes the App
too (`…[bot]`, whose number <https://api.github.com/users/NAME%5Bbot%5D> shows). `GATE_APP_ID` and `OWNER_ID` in `main.json` stand for the numbers GitHub gives the App
and the owner's team, and GitHub refuses the ruleset as long as they are there: `grep -rnE 'GATE_APP_ID|OWNER_ID' settings` finds them.

**Where it is served.** *Settings › Pages* takes its source from GitHub Actions, and its domain is the feed's own. The variables
`FEED_ADDRESS` and `MIRROR_ADDRESS` are what Macs read from, and *Publish* reads both back. `MIRROR_BUCKET` and
`MIRROR_ENDPOINT` name the mirror, any storage that speaks S3; its key, which may only write there, is `MIRROR_KEY_ID` and
`MIRROR_KEY` of the environment `mirror`. Until they are there the mirror is left out.

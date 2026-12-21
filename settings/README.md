# How this repository is set up on GitHub

Written here so that a change is seen: a weekly workflow compares what GitHub says with these files.

| | |
| --- | --- |
| [main.json](main.json) | The ruleset for `main`: pull requests only, squashed, the gate's check from its own App, a review, and the owner's for what decides |
| [tags.json](tags.json) | Nobody makes, moves or deletes a tag: this repository has none |
| [repository.json](repository.json) | What may be done here, and by whom |

`main.json` and `tags.json` are imported under *Settings › Rules › Rulesets › Import a ruleset*.

**Before the organization exists**, some of this can't be filled in: `repository` in `feed/feed.json` is `null`, and
`klang-feed approve` refuses as long as it is. `ORG` stands for the organization, and `GATE_APP_ID` and `OWNER_ID` in `main.json`, for the numbers GitHub gives the gate's App and the owner's team.
GitHub refuses the ruleset as long as they are there. `grep -rnE 'ORG/|GATE_APP_ID|OWNER_ID' .` finds them all.

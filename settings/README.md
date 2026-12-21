# How this repository is set up on GitHub

Written here so that a change is seen: a weekly workflow compares what GitHub says with these files.

| | |
| --- | --- |
| [main.json](main.json) | The ruleset for `main`: pull requests only, squashed, the gate's check from its own App, a review, and the owner's for what decides |
| [tags.json](tags.json) | Tags are made by the owner and never moved |
| [repository.json](repository.json) | What may be done here, and by whom |

`main.json` and `tags.json` are imported under *Settings › Rules › Rulesets › Import a ruleset*.

**Before the organization exists**, two names in this repository stand for what isn't there yet: `ORG`, for the
organization, and `GATE_APP_ID` and `OWNER_ID` in `main.json`, for the numbers GitHub gives the gate's App and the owner's team.
GitHub refuses the ruleset as long as they are there. `grep -rnE 'ORG/|GATE_APP_ID|OWNER_ID' .` finds them all.

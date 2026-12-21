# Who decides

| | May | Today |
| --- | --- | --- |
| **Contributor** | Send pull requests and issues. Anyone | You |
| **Publisher** | Decide what is proposed in its own folder | [`publishers/`](publishers/) |
| **Reviewer** | Merge packages, by [ACCEPTANCE.md](ACCEPTANCE.md) and [REVIEWING.md](REVIEWING.md) | The owner alone |
| **Responder** | Pause a plugin, and start publishing | The owner alone. A second one is wanted |
| **Owner** | Approve; change these rules, the workflows, the settings and the keys; name reviewers and responders | Klang's maker, in [CODEOWNERS](.github/CODEOWNERS) |

**What no one may do**: change a revision that is approved, offer anything without an approval in `feed/approvals/`, or ask for
money for a place here. Klang's own plugins, if there are any, go the same way as everyone's.

## How decisions are made

- **A plugin**: one reviewer, by the written lines, on the record.
- **A rule**: a pull request to the document it is in, open for a week, so that those it touches can say something. The owner
  decides, and says why. What has to change at once, for safety, is changed first and talked about after.
- **A conflict of interest** is said. Nobody reviews a plugin they made, were paid for, or compete with.

## Become a reviewer or a responder

Send some good packages, or good comments on others' pull requests, for a few months, and ask, or be asked. The owner
decides, in a public issue. A reviewer who hasn't been here for half a year is thanked and taken off the list, and may
come back.

A responder is somebody whom the owner knows and whom people can reach. They hold no key.

## If you disagree

Open the issue *I disagree with a decision*. We aim to answer within a week, by somebody other than who decided, where there is
one. Today that is the same person, who looks again, and tells you what they looked at.

## If the owner can't act

One person holds every key today. That is this project's weakest point, and here is what happens without them:

- Nothing new is approved. As long as the daily publishing runs, what is offered goes on being offered, and pauses go on
  working, until the approval ends: six months at most. A responder can still pause a plugin.
- After that no Mac installs from this feed, and says so. What is installed goes on working.
- Everything here is public: anyone can take the packages into [a feed of their own](https://github.com/klang-dpw/klang-feed/blob/main/docs/run-your-own-feed.md).

A sealed second root key, and who may open it, is settled when there is a second trusted person. It is then written here.

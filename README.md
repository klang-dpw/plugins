<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/head-dark.png">
  <img src=".github/images/head-light.png" alt="Klang Plugins: free Mac audio plugins, reviewed in the open">
</picture>

# Plugins

Klang is a Mac app for audio plug-ins, and its Store installs them. This is where that Store is made, in the open: the
plugins it offers, and everything that decides what gets there: each package, who sent it, who
reviewed it, what was approved, paused or withdrawn, and why.

**[Browse the plugins](publishers/README.md)**

> **Status: the feed is out, Klang's Store is not yet.** Since 23 December 2026 anyone can read the feed, signed, at
> `https://feed.klang.dahlbom.io/`. The Klang that installs from it is still being tried, and is not released.

## What do you want to do?

| | |
| --- | --- |
| Suggest a plugin, without doing the work | [Open an issue](../../issues/new/choose): *Suggest a plugin* |
| Add a plugin, or a new version of one | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Offer plugins you made, under your own name | [PUBLISHERS.md](PUBLISHERS.md) |
| Know what may be here and what never may | [ACCEPTANCE.md](ACCEPTANCE.md) |
| Report a harmful plugin | [SECURITY.md](SECURITY.md). Not in a public issue |
| Say that a plugin doesn't work | [Open an issue](../../issues/new/choose): *Something is wrong with a plugin* |
| Have your plugin's page changed, or taken away | [Open an issue](../../issues/new/choose): *I made this plugin* |
| See how plugins are reviewed | [REVIEWING.md](REVIEWING.md), and the [records](reviews/README.md) |
| Offer plugins from a place of your own | [Run your own feed](https://github.com/klang-dpw/klang-feed/blob/main/docs/run-your-own-feed.md), with the same tools |

## How a plugin gets to a Mac

```
 a pull request → machines check it → a person reviews it → it is merged → the owner approves → it is published → a Mac
                                                             (offers       with a key that no
                                                              nothing yet)  server has
```

1. **A pull request** adds one folder: what the plugin is, where its maker's own files lie, the exact digest of each,
   and its pictures. No program is in this repository, only the digest of one.
2. **Machines** ask whether every link and file is there and is the one that was named, whether the licence is what the
   project says, and whether anything claims to be another's. On Macs that are thrown away afterwards they open the files, hold
   them against what the package says, and play each plug-in beside the version before it.
3. **A person** reviews what is new or sensitive.
4. **The owner approves**, on their own Mac, where every check is run again. The approval is a signature that covers
   every file by its digest. It lies in `feed/approvals/` with the commit it was made from, so anyone can make it again
   and compare.
5. **Publishing** makes the approved files again, refuses any difference, and adds the day's word on what is paused.
6. **A Mac** installs only what the approval names, and compares the digest of what it downloaded.

So whoever breaks into GitHub, the web server or an account here can keep plugins from people, and can't slip one in.
[SECURITY.md](SECURITY.md) says what none of this can find.

## Check it yourself

You needn't believe Klang, or us.

**What is on your Mac.** `klang-verify` compares each plugin that Klang installed with this feed, and with its maker's own files, which
it downloads itself: [Check a Mac](https://github.com/klang-dpw/klang-feed/blob/main/docs/check-a-mac.md). It is made from the code that
installs them, which is public: [klang-feed](https://github.com/klang-dpw/klang-feed). It reads the
receipts an installer keeps of what it placed ([the format](https://github.com/klang-dpw/klang-feed/blob/main/spec/receipt/klang-receipt-4.md)); Klang writes them
so from the version on that reads this feed.

**That it is this feed.** Its identity stands in [KEYS.md](KEYS.md), and is what `klang-verify` says first. It will stand in Klang and on
Klang's website too, the same in all, once a Klang that reads this feed is released.

**What was offered, and when.** The branch [`published`](../../tree/published) is what every Mac reads, and is only ever added to: its
history is every word the feed ever said, each signed. `klang-feed status --at <its address> --identity <the identity>` reads it as a Mac
does, with `https://feed.klang.dahlbom.io/` as its address.

**That the owner approved it.** `feed/approvals/` has every approval, signed, with the commit it was made from. Before
it first goes out, publishing makes it again from that commit, and stops where one letter differs.

**What was looked at.** `reviews/` says who reviewed each new version and what they looked at; the checks are the pull request's own.

## What lies where

| | |
| --- | --- |
| `publishers/<publisher>/publisher.json` | Who that is |
| `publishers/<publisher>/<plugin>/<revision>/` | A package: `manifest.json` ([the format](https://github.com/klang-dpw/klang-feed/blob/main/spec/package/klang-package-1.md)) and its pictures. Never changed once it is approved: a fix is then the next revision |
| `publishers/<publisher>/<plugin>/README.md` | Its page, made from the newest manifest |
| `reviews/` | Who looked at what, and what they decided |
| `feed/feed.json`, `feed/decisions.json` | What the feed is; what was paused, withdrawn or accepted, by whom and why |
| `feed/root/`, `feed/approvals/` | Everything that was ever signed |
| `tools.json` | The version of `klang-feed` that every check here runs |
| `settings/` | How this repository is set up on GitHub |

[Made with AI](AI.md) · [What is logged](PRIVACY.md) · [How we treat each other](CODE_OF_CONDUCT.md) ·
[Who decides](GOVERNANCE.md)

For those who run this, and open to everyone: [Reviewing](REVIEWING.md) · [The keys](KEYS.md) ·
[When something goes wrong](INCIDENTS.md) · [Settings](settings/README.md)

**Licences.** Each plugin is under its maker's licence, which its page names, and each picture is credited in its
manifest. The licence for what is written here is not chosen yet; no pull request is taken before
it is.

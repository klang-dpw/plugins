# Security

## Tell us

**A plugin that does harm, or something here that would let one in:** use
[**Report a vulnerability**](../../security/advisories/new). Only the people on call see it. Not a public issue, please,
until it is stopped.

Say which plugin and version, what you saw, and how to see it again if you know. A feeling is enough to write to us.

- We aim to answer within **24 hours**, and **pause the plugin first** if it may be true. A pause costs little, and is undone
  in minutes. One person is on call today ([GOVERNANCE.md](GOVERNANCE.md)), so it can take longer.
- **On your own Mac, now**: quit your DAW, and move the plugin's bundles to the Trash. Its page names them, under *What is
  placed*. They lie in `Library/Audio/Plug-Ins`, below `Components` and `VST3`: in your own Library (in the Finder, *Go* with
  <kbd>Option</kbd> held), and in `/Library` where its maker's installer put them there. If
  you think it read or sent something, change the passwords that Mac knows.
- **Is it known already?** [`feed/decisions.json`](feed/decisions.json) says what is paused or withdrawn, and why.
- We tell you what we found and did, and write it up here with your name if you like ([INCIDENTS.md](INCIDENTS.md)).
- Trying to break our checks with a pull request is welcome if what you send does no harm to who runs it, and you tell us.

**A flaw in `klang-feed` or `klang-verify`**: the same, in
[that repository](https://github.com/klang-dpw/klang-feed/security).

**A plugin that crashes or sounds wrong** isn't a secret: open an issue.

## What a plugin has to pass

| Before it is offered | |
| --- | --- |
| **Named by digest** | What was reviewed is what is installed, to the byte. A file that its maker replaces is refused by every Mac, and paused |
| **The maker's own file** | From the project's own release, over https. Nothing is built or repacked on the way |
| **Its bundles only** | An installer reads the archive and places the bundles and folders that the package names. It runs no script, and no link in the archive leads out of it |
| **Its signature** | Whether an Apple Developer team signed it, which, and whether Apple notarized it, is stated, shown, and compared before anything is placed |
| **Known malware** (being built) | Archives are scanned with the rules that macOS carries itself and with ClamAV's |
| **A trial** (being built) | It is loaded and played on a Mac that is thrown away afterwards |
| **People** | A new plugin, and every version of an unsigned one, is reviewed ([REVIEWING.md](REVIEWING.md)) |
| **The owner's signature** | With a key that no server and no workflow has |

Until the scan and the trial are there, a reviewer compares what a package says of its
file by hand.

**Afterwards**, everything that is offered is looked at every day: is the file still the one that was approved, has a tag moved, did
the licence change? A Mac refuses a feed that is older than eight days, so nobody can hide from it that a plugin was taken
away.

## What this can't find

- **A plugin runs with your rights.** Audio plug-ins aren't confined by macOS: one that is installed can read what you
  can. A signature says who made it, and not that it is good.
- **A maker who turns bad**, or whose account is stolen, can publish a harmful version under the right name. We read the source's
  changes and look at what the file does, and somebody careful can hide from both. That is why no version is offered without a person's
  signature, and why an unsigned one never updates by itself.
- **The trial is evidence against accidents, not malice.** The plugin runs in the machine that writes the report, and may
  behave while it is watched.
- **Source and file may differ.** Few makers build where anyone can see it.
- **The owner.** One person holds the approval key today ([KEYS.md](KEYS.md)). What they sign is public and can be made
  again by anyone, so cheating would be seen, and not prevented.

If that is too much risk for a Mac, install the plugins that are notarized, from makers you know. Each page says which.

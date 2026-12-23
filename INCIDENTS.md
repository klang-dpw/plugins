# When something goes wrong

For whoever is on call. Today that is the owner; a second person is wanted ([GOVERNANCE.md](GOVERNANCE.md)). First stop
it, then find out, then write it down.

## A plugin may do harm

**1 · Pause it. Within 24 hours, before you know.** People write a name and a version, and the feed goes by package and revision:
the plugin's page has both, in the last line of its *Facts*. Start the workflow *Publish* by hand, with the package, the
revision and one sentence for people to read. It signs today's word at once: no Mac installs that revision from now on, and
those who have it are told. It takes no approval key.

By hand, with the online key, on any clone that is up to date:

```sh
klang-feed pause acme/gate 2 --why "We are looking into a report that it sends files away."
klang-feed publish --to <the folder that is served>
```

The workflow opens a pull request that records the pause in `feed/decisions.json`; until the gate's App is there
([settings](settings/README.md)) it says instead what to write down by hand. Until the owner has merged that, each day's
publishing goes on with the pause and says so.

**Several at once**, each with a pull request, can't all be merged: each changes the same lines. Nothing is lost by that. In an up-to-date clone,
`klang-feed recover --from <the feed's address>` writes down every pause that is out. Send that as one pull request, and close the others.

**Look whether it is out**, now and after each step below:

```sh
klang-feed status --at <the feed's address>
```

The plugins this feed serves itself lie elsewhere ([settings](settings/README.md)): here, and wherever `recover` or `publish` is
named below, add `--files` with what the variable `FILES_RELEASE` says.

It says `paused:`, `withdrawn:` or `withdrawn for ever:`, with the plugin and your sentence.

**2 · Answer, and look.** Whoever reported it hears from you today: that you stopped it, and what to do on their own Mac, in the words
of [SECURITY.md](SECURITY.md). Then: is it true? Since which version? Is it the file, its maker's account, or our review? Until
you know that the account is still its maker's, pause their other plugins here too. Tell the maker what was reported, at an
address you had before this, and not at one from the report.

**3 · Decide.** The owner does, as this changes `feed/`, which only the owner merges. Each is a commit (`git commit -s`) in a pull
request, and **merging it publishes it**, within minutes.

| | |
| --- | --- |
| It was nothing | `klang-feed resume acme/gate 2 --since <time>`, as the pull request of the pause says it, and `klang-feed status`: a pause goes by when it began, and only the one that is named ends. Close the pause's own pull request |
| It does harm | `klang-feed withdraw acme/gate 2 --why "It sends files away. Remove it, and change your passwords."` It counts at once when that is merged |
| The maker is not who they said, or their account was stolen | The same for each of their plugins |

What `--why` says is what people read on their Macs: what it does, and what they should do now. A withdrawal goes by the
file's digest, so it takes every package that has it. **Nothing is taken from anyone's Mac**: people remove it themselves.

**A plugin this feed serves itself** also lies in the release that `FILES_RELEASE` names: once its withdrawal is out, delete it there.
Macs that read the feed refuse it already.

**After a withdrawal, approve**, the same day if you can, as [the owner's approval](REVIEWING.md#the-owners-approval) says. That makes it
last for ever, whichever key is stolen later. It offers the version before it, or takes the plugin off the list where there
is none.

**4 · Write it up**, in `incidents/<date>-<plugin>.md`, within two weeks, from [the form](incidents/README.md): what happened, when we
knew, what it reached, what we changed. Without blame, and with what we got wrong.

## Publishing fails

A Mac goes on installing from what was published for up to eight days. So there is time, and it ends.

The workflow *Publish* tells it in an issue. That it doesn't run at all, or that somebody with the online key holds back an
approval, or a pause, only a machine elsewhere sees: [watch.sh](.github/scripts/watch.sh) runs there each hour.

| | |
| --- | --- |
| A check refused | Read which. A digest that differs is never waved through |
| GitHub turned off the scheduled workflows, as it does after 60 days with no activity | *Actions*, the workflow, *Enable*. Then start *Publish* by hand |
| GitHub is down | Wait a day. From the third, publish by hand to the mirror (the same files at another host, which every Mac asks when the first doesn't answer), with the online key and the mirror's from their copies: `klang-feed publish --to` a copy of all that the mirror holds, or of the branch `published`, then copy it back, `metadata/timestamp.json` last. Leave out `--files` there only if the folder `files/` holds all that this feed serves itself: with it, GitHub is asked, and what the mirror has already goes on without an answer. **Never into an empty folder**: that forgets each pause nobody merged yet. **What you paused there, GitHub doesn't know**: once it is back, start *Publish* by hand with the same plugin, revision and reason before anything else, or the next day's run ends it |
| *A file this feed serves itself is missing* | The run says which. `klang-feed upload` puts it there again ([settings](settings/README.md)), from a clone that has it in `files/` or from its maker. Where nobody could ask GitHub, look at the next run. Until then Macs have that plugin from its maker alone |
| *Somebody changed what is published* | Something was changed or taken away on the branch `published`, which is only ever added to. Publishing put back every word that our key signed and went on from the last, so no pause was lost. Look at the history of the branch `published` for a commit that isn't *Publish*'s, and at who may write |
| The published place was changed by somebody | `publish` says so, and refuses. Find out how first, and stop it. Then, from an up-to-date clone, `klang-feed publish --to … --repair`. It goes on with every pause that is still signed there. Where it asks whether this folder says all that was paused and withdrawn, look at the pull requests and at the workflow's log before you say yes. If it says to approve again, that takes the owner |
| This repository was lost or damaged | A clone, brought up to date with `klang-feed recover --from <the feed's address>`. The history may be gone with it: then approve again before publishing. The `publisher.json` files are in no feed, so take them from any clone |

## A key is lost or stolen

[KEYS.md](KEYS.md#a-key-is-lost-or-stolen). Theft of the approval key is the worst that can happen here: everything else can wait.

## An account here was taken over

Remove it from the organization, look at what it merged since it was last surely its owner's, and pause what is new of that.
Nothing it merged is offered before an approval: compare the last approval with what you remember signing.

## A drill

Twice a year, by whoever may be on call. Time it, from reading the report to the pause being out. The last one was: *never yet*.

**All of it, in a copy.** This makes a copy of this repository on your Mac, with keys of its own and a stand-in for GitHub. There you
pause, withdraw, approve and write it up. Nobody else sees any of it, and you throw it away after:

```sh
bash .github/scripts/drill.sh ~/drill
```

**The pause alone, on the real one**, as only that shows that the workflow, the addresses and your access work: pause one plugin with
*"This is a drill. Nothing is wrong with this plugin."*, see it in `klang-feed status`, and resume it. **Never withdraw one for a
drill**: that is for ever, and says of a maker what isn't so.

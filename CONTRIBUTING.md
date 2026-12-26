# Add a plugin, or a new version of one

Once you have the tools, a plugin takes about half an hour, most of it writing its page. You need a Mac, and a
plugin its maker offers for macOS in a **GitHub release**, as a `.zip`, `.dmg` or `.pkg`. [ACCEPTANCE.md](ACCEPTANCE.md)
says which plugins may come in: read it first, it is short.

If you'd rather not do it yourself, open the issue *Suggest a plugin*, and somebody may.

**Which folder?** A plugin you made goes under your own name: [PUBLISHERS.md](PUBLISHERS.md) first. Somebody else's
open-source plugin goes under `klang`, with its maker named. Below, it is `klang/gate`.

## 1 · Get the tools and this repository

You need Node 24 or later (`node --version`) and, for pictures, `cwebp` (`brew install webp`).

Fork this repository on GitHub, and clone your fork. Then get the version of `klang-feed` that [tools.json](tools.json)
names, as the checks here run exactly that one: download the file at its `url`, compare the digest, and unpack it
*outside* this folder. Its own documents are in it, below `docs/` and `spec/`.

```sh
shasum -a 256 klang-feed-*-macos.tar.gz        # the digest in tools.json
tar xzf klang-feed-*-macos.tar.gz
export PATH="$PWD/$(ls -d klang-feed-*/)bin:$PATH"
```

The last line counts for this Terminal window only: say it again in another.

Everything below is run in this repository's folder.

## 2 · Make a draft

**Under your own name?** Write `publishers/<your name>/publisher.json` first ([PUBLISHERS.md](PUBLISHERS.md)): everything
below is held against it.

Download the plugin's file from its GitHub release and install it. Play something through it in your DAW, save the
project, and open it again: the pull request asks how that went. Then take a picture of its window: click the window
after pressing <kbd>Shift</kbd><kbd>Command</kbd><kbd>4</kbd> and <kbd>Space</kbd>, holding <kbd>Option</kbd> so that it
has no shadow. The plugin at its default settings, the whole window, nothing else.

```sh
git switch -c gate
klang-feed new klang/gate \
  --file ~/Downloads/Gate-1.0.dmg \
  --url https://github.com/acme/gate/releases/download/v1.0/Gate-1.0.dmg \
  --picture ~/Desktop/gate.png
```

`--url` is the file's own address in the release (copy the link of the asset). Where a maker has one file for Apple
silicon and one for Intel, give `--file` and `--url` for each, in the same order.

This opens the file, measures everything in it, and **loads each plug-in once** to ask for its native IDs (what your
projects know it by). It then runs as you, and may write files as any plug-in does. So do it only with a plugin you would run.

## 3 · Write what only a person can

The draft is `drafts/klang/gate/manifest.json`. Everything that says `TO WRITE` waits for you, and what is `null` or empty
is yours to look at. What it measured is right as it is: don't change it.
[The format](https://github.com/klang-dpw/klang-feed/blob/main/spec/package/klang-package-1.md#3--fields) has every field.

| Field | What to write |
| --- | --- |
| `product.maker` | Who made it, as they write it |
| `product.tagline` | What it is, in one line that ends with a full stop. *A gate that opens without a click.* |
| `product.summary` | What somebody would use it for, in two sentences. Not the tagline again: the page shows both |
| `product.description` | Two short paragraphs: what is special about it, how it feels to use. A blank line (`\n\n`) between them |
| `product.features` | Three to six, a few words each |
| `product.categories` | The most fitting first, since the list is sorted by it. Use words that [the list](publishers/README.md) has already: *EQ, Compressor, Limiter, Reverb, Delay, Saturation, Distortion, Guitar, Filter, Gate, Phaser, Utility, Instrument* |
| `product.notes` | What doesn't work, or surprises. Each a whole sentence. Empty if nothing |
| `looked` | What it does that somebody may want to know first: it looks for updates, sends reports, needs a sound library. See below |
| `links.website`, `links.manual` | Their addresses, or `null`. `links.source` is filled in |
| `licence.plugin`, `licence.source` | The licence of what is downloaded, and of its source, as [SPDX](https://spdx.org/licenses/) names it: `MIT`, `GPL-3.0-or-later`, `GPL-3.0-only`; `GPL-3.0` where the project doesn't say which of the two. `licence.source` is `null` for a plugin with no public source |
| `licence.texts` | The address of the licence's text, at the release's tag: `https://github.com/acme/gate/blob/v1.0/LICENSE` |
| `licence.copyright` | The project's own copyright line, or `null`. Not the Free Software Foundation's, at the top of a GPL's text |
| `licence.thirdParty` | Parts of it under other terms, where the project says so |
| `media[].alt`, `media[].credit` | What the picture shows, for somebody who can't see it. Who took it: your name or your GitHub name. A new `--picture` asks for both again |
| `release.publishedAt` | The day the release came out, as its page says. The draft has today's |
| `release.alsoOffers` | Other formats its maker has: *AAX, VST2, Standalone* |
| `updates` | Filled in: where newer releases appear. `tagPrefix` only where one repository releases several plugins, and the tag says which: `gate-v` |
| `provenance.sources` | Where you read about it: `{ "title": "The project", "url": "https://github.com/acme/gate" }`. May be empty |
| `provenance.origin` | `human`; `ai-assisted` if an AI wrote any of the words ([AI.md](AI.md)) |

**`looked`: what somebody may want to know first.** Leave it out if you didn't look; that says nothing against the plugin. If you looked and found nothing, `found` is empty.

```json
"looked": [
  { "by": "maker", "version": "1.0", "found": [
    { "kind": "looks-for.updates", "tell": "page", "what": "Looks for a new version of itself once a day.",
      "details": { "often": "daily", "off": "in-settings" } }
  ] }
]
```

- `by` is `maker` if the plugin is yours, else `reviewer`: whoever read its source.
- **The kinds you can write:** `looks-for.updates`, `sends.usage`, `sends.crashes`, `brings.installer`, `needs.content` and `reads.identity`.
  [The format](https://github.com/klang-dpw/klang-feed/blob/main/spec/package/klang-package-1.md) has what each can say.
- **What sends something by itself is told before installing**: `"tell": "before-installing"`, with its `what` among `product.notes` too, word for word. `klang-feed check` says where that is needed.

**Your own words, not the maker's**, unless you are the maker. Their page is under their copyright. And name no other company's product: a plugin
"inspired by" a famous one is described by what it does. No machine looks for either; a person does.

A plugin with presets or other files beside it also needs `contents.data`, and `data` in its way to install: see
[the format](https://github.com/klang-dpw/klang-feed/blob/main/spec/package/klang-package-1.md), and
[a package that has them](publishers/klang/surge-xt/1/manifest.json).

## 4 · Add it and check it

```sh
klang-feed add drafts/klang/gate
klang-feed check                       # is everything well made? Works offline
klang-feed validate klang/gate         # asks the web: links, the file, the tag, the licence
```

`add` puts the package in `publishers/klang/gate/1/` and writes its page, `publishers/klang/gate/README.md`. Read the
page: it is what people will see.

`check` must end with **0 findings**, but for a licence that nobody here has read yet: a reviewer reads it. What `validate` finds is told in a line each:

| It says | What to do |
| --- | --- |
| `file.gone`, `tag.moved` | Nothing lies at that address. Open the release in a browser, and copy the file's link again |
| `file.changed` | Your file isn't the one at that address: is it another file, or was it replaced? Get it from there, and make the draft again |
| `link.gone`, `link.hollow` | Open the address yourself. Mend it, or put `null`. A licence's text has to have an address. If it works in a browser and only refuses programs, leave it and say so in the pull request |
| `repository.archived` | The project is archived, renamed or gone. An archived one may come in: say so in its notes |
| `rights.licence` | The project states another licence than you wrote. Read its `LICENSE` file, and write that. If GitHub can't tell which it is, or it is one nobody here has read, leave it and say so in the pull request |
| `release.newer` with *notes* | There is a newer release: use that, unless something is wrong with it |
| `form.duplicate` | Another package has that plug-in, or those words. Is the plugin here already? A maker who finds their own: [PUBLISHERS.md](PUBLISHERS.md#your-plugin-is-here-already) |
| *could not be checked* | GitHub answers only so many questions an hour, and says until when. **Go on**: it is asked again in the pull request. Or, if you use GitHub's `gh`: `GITHUB_TOKEN=$(gh auth token) klang-feed validate klang/gate` asks as you, and gets thousands |

**A page is made from its manifest**, and never by hand: `klang-feed pages klang/gate` makes it again, after a change to your
`publisher.json` say.

**What was measured is compared, too**: `klang-feed validate --open klang/gate` brings the file and holds everything the
manifest says of it against what is in it. `bundle.…` in what it finds means that somebody changed a measured value: make the
draft again. The pull request does it as well.

**To mend something**, change the draft and `klang-feed add drafts/klang/gate` again: it takes the place of the one before.
If the draft is gone, `klang-feed new klang/gate` makes it again from what you added. Until it is approved a revision may be
replaced, also after it was merged, by another pull request; afterwards it never changes, and the tool makes the next one.

### A better page

A page can say more than a first package has to: what the plugin is good for, what its main controls do, a sentence under each
picture, and **a few seconds of how it sounds**. All of that lies in a source of its own, `publishers/klang/gate/page/page.json`, which anyone may improve at any time:

```sh
klang-feed page klang/gate             # the first time writes the source, then builds the next package from it
```

[The tool's guide](https://github.com/klang-dpw/klang-feed/blob/main/docs/run-your-own-feed.md#its-page) has all that it can hold. Here, besides:

- **Building runs the plugin**, unless you say `--no-recording`. For one that isn't yours, let GitHub's Macs do it: whoever looks after this
  repository starts *Build pages* for you, on your branch.
- **Two or three sounds** that show different things, of 5 to 8 seconds: an effect on music that needs it, an instrument with a phrase that suits its preset. Settings that somebody would use.
- **Only music that anyone may pass on**: CC0, in the public domain, or your own that you put under CC0. `credit` names whose it is. The music and
  notes of every page here are, too: its source says where they lie.
- **Listen to all of it**, on headphones. `listen` says what you heard, not what the plugin should do.
- What the maker's page and the controls themselves say is yours to tell. What you only guess isn't.

## 5 · Send it

```sh
git add publishers/klang/gate
git commit -s -m "Add Gate 1.0"
git push -u origin gate
```

`-s` signs the commit off: it says that you may send this, as the
[Developer Certificate of Origin](https://developercertificate.org) has it. The gate refuses a commit without it. Then open the pull request. Its form asks four
things. One pull request is for one plugin.

**Under your own name**, `git add publishers/<your name>`, which has your `publisher.json` too. Look at `git status` before you
commit: it should name nothing but your plugin.

`publishers/README.md`, the list of all plugins, is not yours to change, and may lag behind your proposal: it is made anew
at each approval.

## What happens then

1. **The checks** run on your proposal, and a comment says what they found, within some minutes. If it is your first here,
   a reviewer lets them begin. Push to the same branch to mend it. Later a reviewer has the plugin opened, loaded and played
   on Macs that are thrown away afterwards, and the comment says what came of that.
2. **A reviewer** reads it: [REVIEWING.md](REVIEWING.md) is what they go by. A label says whose turn it is. We aim to
   answer within a week.
3. **It is merged.** That offers it to nobody yet.
4. **It is approved and published**, usually within a week more. Then it is in the Store.

A pull request that waits for you gets a reminder after 7 days and is closed after 21. Open it again whenever you like.

If it is refused, you are told which line of [ACCEPTANCE.md](ACCEPTANCE.md) it is about. If you think that is wrong, open
the issue *I disagree with a decision*.

## A new version

The same steps, with the new file. `new` finds the plugin, and keeps its words, links and picture:

```sh
klang-feed new klang/gate --file ~/Downloads/Gate-1.1.dmg \
  --url https://github.com/acme/gate/releases/download/v1.1/Gate-1.1.dmg
```

Then go through the manifest: is `publishedAt` the day of this release? Is the licence text's address at the new tag? Is a note no longer true? Has the window changed
(`--picture` takes a new one)? `release.notes` may say what is new, in your own words. It says if a plug-in's native ID
is gone: projects that use it would lose the plugin, so ask its maker before you send it.

`add` makes `publishers/klang/gate/2/`. The folder `1/` stays as it is.

**A mistake in the page** (a wrong link, a better sentence) needs no file: `klang-feed new klang/gate` makes a draft of what is
there, and `--picture` gives it another picture. Change it, add it, send it.

# Add a plugin, or a new version of one

From nothing to a pull request takes about half an hour, most of it writing the plugin's page. You need a Mac, and a
plugin its maker offers for macOS in a **GitHub release**, as a `.zip`, `.dmg` or `.pkg`. [ACCEPTANCE.md](ACCEPTANCE.md)
says which plugins may come in: read it first, it is short.

If you'd rather not do it yourself, open the issue *Suggest a plugin*, and somebody may.

**Which folder?** A plugin you made goes under your own name: [PUBLISHERS.md](PUBLISHERS.md) first. Somebody else's
open-source plugin goes under `klang`, with its maker named. Below, it is `klang/gate`.

## 1 · Get the tools and this repository

You need Node 24 or later (`node --version`) and, for pictures, `cwebp` (`brew install webp`).

Fork this repository on GitHub, and clone your fork. Then get the version of `klang-feed` that [tools.json](tools.json)
names, as the checks here run exactly that one: download the file at its `url`, compare the digest, and unpack it
*outside* this folder.

```sh
shasum -a 256 klang-feed-*-macos.tar.gz        # the digest in tools.json
tar xzf klang-feed-*-macos.tar.gz
export PATH="$PWD/$(ls -d klang-feed-*/)bin:$PATH"
klang-feed --version
```

Everything below is run in this repository's folder.

## 2 · Make a draft

Download the plugin's file from its GitHub release, install it, and take a picture of its window: click the window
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

This opens the file, measures everything in it, and **loads each plug-in once** to ask for its native IDs. So do it only
with a plugin you would run.

## 3 · Write what only a person can

The draft is `drafts/klang/gate/manifest.json`. Everything that says `TO WRITE` waits for you, and so does what is empty.
[The format](https://github.com/ORG/klang-feed/blob/main/spec/package/klang-package-1.md#3--fields) has every field.

| Field | What to write |
| --- | --- |
| `product.maker` | Who made it, as they write it |
| `product.tagline` | What it is, in one line that ends with a full stop. *A gate that opens without a click.* |
| `product.summary` | What somebody would use it for, in two sentences. Not the tagline again |
| `product.description` | Two short paragraphs: what is special about it, how it feels to use. A blank line (`\n\n`) between them |
| `product.features` | Three to six, a few words each |
| `product.categories` | The most fitting first, since the list is sorted by it. Use words that [the list](publishers/README.md) has already: *EQ, Compressor, Limiter, Reverb, Delay, Saturation, Distortion, Guitar, Filter, Gate, Phaser, Utility, Instrument* |
| `product.notes` | What doesn't work, or surprises. Each a whole sentence. Empty if nothing |
| `links.website`, `links.manual` | Their addresses, or `null`. `links.source` is filled in |
| `licence.plugin`, `licence.source` | The licence of what is downloaded, and of its source, as [SPDX](https://spdx.org/licenses/) names it: `GPL-3.0`, `MIT`. `licence.source` is `null` for a plugin with no public source |
| `licence.texts` | The address of the licence's text, at the release's tag: `https://github.com/acme/gate/blob/v1.0/LICENSE` |
| `licence.copyright` | The copyright line of that text, or `null` |
| `licence.thirdParty` | Parts of it under other terms, where the project says so |
| `media[].alt`, `media[].credit` | What the picture shows, for somebody who can't see it. Who took it: your name or your GitHub name |
| `release.publishedAt` | The day the release came out, as its page says. The draft has today's |
| `release.alsoOffers` | Other formats its maker has: *AAX, VST2, Standalone* |
| `updates` | Filled in: where newer releases appear. `tagPrefix` only where one repository releases several plugins, and the tag says which: `gate-v` |
| `provenance.origin` | `human`; `ai-assisted` if an AI wrote any of the words ([AI.md](AI.md)) |

**Your own words, not the maker's.** Their page is under their copyright. And name no other company's product: a plugin
"inspired by" a famous one is described by what it does.

A plugin with presets or other files beside it also needs `contents.data`, and `data` in its way to install: see
[the format](https://github.com/ORG/klang-feed/blob/main/spec/package/klang-package-1.md), and
[a package that has them](publishers/klang/surge-xt/1/manifest.json).

## 4 · Add it and check it

```sh
klang-feed add drafts/klang/gate
klang-feed check                       # is everything well made? Asks nobody
klang-feed validate klang/gate         # asks the web: links, the file, the tag, the licence
```

`add` puts the package in `publishers/klang/gate/1/` and writes its page, `publishers/klang/gate/README.md`. Read the
page: it is what people will see.

`check` must end with **0 findings**. What `validate` finds is told in a line each:

| It says | What to do |
| --- | --- |
| `link.gone`, `link.hollow` | Open the address yourself. Mend it, or put `null`. If it works in a browser and only refuses programs, leave it and say so in the pull request |
| `file.changed` | Your download isn't what lies at the address now: get it again, and make the draft again |
| `rights.licence` | The project states another licence than you wrote. Read its `LICENSE` file, and write that. If GitHub can't tell which it is, or it is one nobody here has read, leave it and say so in the pull request |
| `release.newer` | There is a newer release: use that, unless something is wrong with it |
| `form.words`, `form.picture`, `form.duplicate` | The line says what |
| *could be asked nothing* or *not run* | GitHub answers only so many questions an hour. Try later, or go on: it is asked again in the pull request |

**To mend something**: change the draft, and `klang-feed add drafts/klang/gate` again. Until it is approved, the same
revision may be replaced.

## 5 · Send it

```sh
git add publishers/klang/gate
git commit -s -m "Add Gate 1.0"
git push -u origin gate
```

`-s` signs the commit off: it says that you may send this, as the
[Developer Certificate of Origin](https://developercertificate.org) has it. Then open the pull request. Its form asks four
things. One pull request is for one plugin.

`publishers/README.md`, the list of all plugins, is not yours to change: it is made anew at each approval.

## What happens then

1. **The checks** run on your proposal, and a comment says what they found. Push to the same branch to mend it.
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

Then go through the manifest: is the licence text's address at the new tag? Is a note no longer true? Has the window changed
(`--picture` takes a new one)? `release.notes` may say what is new, in your own words. It says if a plug-in's native ID
is gone: projects that use it would lose the plugin, so ask its maker before you send it.

`add` makes `publishers/klang/gate/2/`. The folder `1/` stays as it is.

**A mistake in a package that is merged** (a wrong link, a better picture) is mended the same way: a new revision, for the same
version of the plugin.

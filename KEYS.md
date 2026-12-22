# The keys

Whoever reads this feed trusts three keys, and nothing else: not GitHub, not the web server, not Klang's word. How they work is
in [klang-feed's documents](https://github.com/klang-dpw/klang-feed/blob/main/docs/keys.md); this is who holds ours.

**None is made yet.** The feed begins with the ceremony below.

| Key | Says | Kind | Held by |
| --- | --- | --- | --- |
| **root** | Which keys count | A file with a passphrase, on two USB sticks and on no computer | The owner; the second stick is kept in another building |
| **approval** | What is offered | A file with a passphrase | The owner, on the Mac that approves |
| **online** | Every day: this is still the latest, and that is paused | A secret of the environment `feed`, for the publishing workflow on `main` alone, and a copy with the root's. Beside it lies a copy of the mirror's key, as GitHub shows no secret again | GitHub; the owner |

**On to hardware.** A file can be copied by whatever runs on the Mac, and a passphrase read as it is typed; a key on hardware can't.
Moving there is one new root, signed by this one, and leaves the feed's identity as it is, so no Klang has to be updated:
`klang-feed root next --key root.pem --root one.json --root two.json --approval approval.json`, then
`klang-feed root sign --key one.json`, as a new root counts only once one of its own keys signed it too, and then
[two pull requests, in this order](#a-key-is-lost-or-stolen).

The online key can take a plugin away and never add or change one. The feed's **identity** is the digest of its first root. It is
stated here once it exists, in Klang, and on Klang's website, so the three can be compared.

## The ceremony

By the owner, on their own Mac, with the network off while the keys are made. It is written down as it happens, in
`feed/ceremonies/<date>.md`: when, who, the tool's digest, and the public keys as `root show` says them. No passphrase and no
private key is ever written there, and none is shown to anybody, an assistant or a screen that is shared included.

1. `feed/feed.json` names this repository, as `repository`, since an approval says which commit of it it was made from; and in
   `accounts` who keeps the feed, by name and number, as the gate takes an approval from nobody else.
2. Take the release of `klang-feed` that `tools.json` names, compare its digest, and put its `bin/` on the path.
3. Look that `~/.klang-feed` isn't there yet. In an up-to-date clone: `klang-feed init --name Klang`. It asks for one passphrase, twice, for the root and the approval, and
   makes the three keys in `~/.klang-feed/<identity>/`.
4. `klang-feed root show` says the feed's identity and who signs what.
5. Copy the whole folder onto both sticks. Eject them, put them in again, so that it is they that answer and not the Mac's memory,
   and compare all three files on each by `shasum -a 256`. Then delete `root.pem` from the Mac.
6. Put `online.pem` into the environment `feed` as `KLANG_FEED_ONLINE_KEY`.
7. Commit `feed/` with `git commit -s`, as a pull request, and merge it. From now on the feed's identity never changes.
8. Only then the first approval, as every later one: [the owner's approval](REVIEWING.md#the-owners-approval), from a clone
   that has the merged commit. It names that commit, so `klang-feed approve` refuses to begin before the merge.

## What ends

An issue, *Something ends soon*, tells it 30 days before.

| | |
| --- | --- |
| **The root**, after a year | `klang-feed root next --key <the stick>/root.pem`, committed with `-s` and merged |
| **The approval** (`targets`, `plugins`), after six months | [The owner's approval](REVIEWING.md#the-owners-approval). Where nothing changed it is signed again as it is |

## A key is lost or stolen

`<stick>` is the folder with the keys on the stick that is left, and `<keys>` is `~/.klang-feed/<identity>`, where `--new` puts the new
key, and the one before beside it. Every new root is committed as a pull request, like an approval; several can go in one. A new key is
copied onto both sticks, as in the ceremony, and a root key then deleted from the Mac.

**Two pull requests, in this order, where the approval or the online key is another one:** first the new root alone. Once it is
merged, pull, approve, and send the approval. An approval names the commit it was made from, and what is made on a branch is
another commit once it is merged; `approve` and the gate refuse such a one. Between the two nothing is published, no pause
either: what is out goes on for up to eight days. So make both in one sitting.

**A pause that the replaced online key signed** and that this repository doesn't know of goes on, and each publishing names it: it may be
ours, not merged yet, or a thief's. `klang-feed resume <id> <revision> --since <time>` ends a thief's. A withdrawal of such a key goes on too, and
`klang-feed approve --not-withdrawn <digest>` ends it.

| | |
| --- | --- |
| **A stick**, lost or stolen | It holds all three, and the online one without a passphrase, so all three are replaced, **at once**: `klang-feed root next --new root --key <stick>/root.pem`, then `klang-feed root next --new approval --key <keys>/root.pem` and the same with `--new online`. Merge the roots, approve, give the environment `feed` the new online key, and merge the approval. The stick that is left gets the new keys in place of the old |
| **online**, stolen | It can hold plugins back, and hide news from new Macs. The same day: `klang-feed root next --new online --key <stick>/root.pem`, merge it, approve, give the environment `feed` the new key, and merge the approval |
| **approval**, lost | The sticks have a copy. If they don't: nothing new can be offered, and what is out goes on for up to six months. `klang-feed root next --new approval --key <stick>/root.pem`, merge it, approve, merge that |
| **approval**, stolen | Somebody can offer anything, if they can also publish. **At once**: pause the workflow, make the new root as above and merge it, approve from a clone you trust, reading *every* line, merge that, and start the workflow again. `recover` takes nothing from a place where the old key has the last word. Then [write it up](INCIDENTS.md) |
| **root**, stolen | Whoever has it can replace every key. **At once**: `klang-feed root next --new root --key <stick>/root.pem`, merge it. What was approved stays good |
| **root**, gone from both sticks | The feed ends with its root, within a year. A new feed begins, and Klang ships its identity in an update |

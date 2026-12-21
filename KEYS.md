# The keys

Whoever reads this feed trusts three keys, and nothing else: not GitHub, not the web server, not Klang's word. How they work is
in [klang-feed's documents](https://github.com/ORG/klang-feed/blob/main/docs/keys.md); this is who holds ours.

**None is made yet.** The feed begins with the ceremony below.

| Key | Says | Kind | Held by |
| --- | --- | --- | --- |
| **root** | Which keys count | Hardware, two of them, each enough alone | The owner; the second is kept in another building |
| **approval** | What is offered | Hardware | The owner |
| **online** | Every day: this is still the latest, and that is paused | A secret of the environment `feed`, for the publishing workflow on `main` alone, and a copy with the root's | GitHub; the owner |

The online key can take a plugin away and never add or change one. The feed's **identity** is the digest of its first root. It is
stated here once it exists, in Klang, and on Klang's website, so the three can be compared.

## The ceremony

By the owner, on a Mac that has just been installed and has no network, with somebody watching where there is one. It is
written down as it happens, in `feed/ceremonies/<date>.md`: when, who, the tools' digests, the public keys.

1. Before anything else, and with a network: `feed/feed.json` names this repository's address, as `repository`, since an
   approval says which commit of it it was made from. Every page names it too, so `klang-feed pages`, `klang-feed check`,
   and commit all of it.
2. Bring this repository and the release of `klang-feed` that `tools.json` names on a disk, and compare its digest.
3. Make the two root keys and the approval key on their hardware (P-256), so that no copy of them ever exists. Give the
   approval key a touch policy that remembers for some seconds: the first approval makes some hundred signatures. Write
   the small file for each that names its public half and the program that signs with it
   ([how](https://github.com/ORG/klang-feed/blob/main/docs/keys.md#a-key-on-hardware)).
4. Make the first root, for what lies here. Both root keys sign it, and the online key is made:
   `klang-feed init --name Klang --root one.json --root two.json --approval approval.json`. It remembers the approval's
   small file; the root's are named each time.
5. `klang-feed root show` says the feed's identity and who signs what. Compare the keys with what was written down.
6. Put the online key, `~/.klang-feed/<identity>/online.pem`, into the environment `feed` as `KLANG_FEED_ONLINE_KEY`, and a
   copy away with the second root key.
7. Commit `feed/`. On another Mac that has the tools, `klang-feed root show` in a clone says the same. From now on the feed's identity never
   changes.

**Before the first real one, all of it is rehearsed** with keys that are thrown away afterwards.

**Once a year** the root is signed again: `klang-feed root next --key one.json`. Commit it, and publish. `klang-feed status` warns 30 days before it
ends.

## A key is lost or stolen

`one.json`, `two.json` and `new.json` are the small files that name a key on hardware. Every new root is committed as a pull
request, like an approval.

| | |
| --- | --- |
| **online**, stolen | It can hold plugins back, and hide news from new Macs. The same day: `klang-feed root next --new online --key one.json`, approve, publish, and give the workflow the new key |
| **approval**, lost | Nothing new can be offered, and what is out goes on for up to six months. `klang-feed root next --approval new.json --key one.json`, approve, publish |
| **approval**, stolen | Somebody can offer anything, if they can also publish. **At once**: pause the workflow, make the new root as above, approve from a clone you trust, reading *every* line, publish. `recover` takes nothing from a place where the old key has the last word. Then [write it up](INCIDENTS.md) |
| **root**, one lost | The other makes the next root, which names itself and a new one: `klang-feed root next --key two.json --root two.json --root new.json`. Publish |
| **root**, one stolen | The same, **at once**: whoever has it can replace every key |
| **root**, both gone | The feed ends with its root, within a year. A new feed begins, and Klang ships its identity in an update |

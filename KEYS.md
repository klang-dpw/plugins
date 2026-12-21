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

By the owner, on a Mac that has just been installed and has no network, with somebody watching where there is one. It is written down
as it happens, in `feed/root/ceremony.md`: when, who, the tools' digests, the public keys.

1. Bring this repository and the release of `klang-feed` that `tools.json` names on a disk, and compare its digest.
2. Make the root's and the approval's keys on their hardware, so that no copy of them ever exists. Give the approval key a
   touch policy that remembers for some seconds: the first approval makes some hundred signatures.
3. Make the first root for `feed/feed.json` as it is here, signed by both of the root's keys.
4. Put the online key into the environment `feed` from this Mac's disk, and its copy away with the second root key.
5. Verify the root with `klang-feed check`, on another Mac.
6. Commit `feed/root/1.root.json`. From then on the feed's identity never changes.

**Once a year** the root is signed again: `klang-feed root next`. `klang-feed status` warns 60 days before it ends.

## A key is lost or stolen

| | |
| --- | --- |
| **online**, stolen | It can hold plugins back, and hide news from new Macs. The same day: `klang-feed root next --new online`, approve, publish, and give the workflow the new key |
| **approval**, lost | Nothing new can be offered, and what is out goes on for up to six months. `klang-feed root next --approval <the new key>`, approve, publish |
| **approval**, stolen | Somebody can offer anything, if they can also publish. **At once**: pause the workflow, make the new root as above, approve from a clone you trust, reading *every* line, publish. Then [write it up](INCIDENTS.md) |
| **root**, one lost | The other makes the next root, which names a new one |
| **root**, one stolen | The same, at once: whoever has it can replace every key |
| **root**, both gone | The feed ends with its root, within a year. A new feed begins, and Klang ships its identity in an update |

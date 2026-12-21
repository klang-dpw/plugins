# Publishers

A publisher answers for its packages. A plugin's id is `<publisher>/<plugin>`, and never changes: `acme/gate`.

- **`klang`** has other people's open-source plugins, each with its maker named. Anyone may add to it.
- **A maker** has a publisher of their own, for plugins they made, and nobody else may change what is in it.

## Become one

In the same pull request as your first plugin ([CONTRIBUTING.md](CONTRIBUTING.md)), add
`publishers/<your name>/publisher.json`:

```json
{
  "format": "klang-publisher/1",
  "name": "Acme",
  "curates": false,
  "website": "https://acme.example",
  "accounts": [{ "name": "acme-dev", "id": 1234 }],
  "teams": ["ABCDE12345"],
  "domain": null,
  "contact": "https://acme.example/security"
}
```

| Field | |
| --- | --- |
| `name` | As you write it, and as your packages' `product.maker` has it. If you change it, add the old one as `"formerly": ["Acme Audio"]`, for the packages that have it, and make your pages again: `klang-feed pages acme/gate …` |
| `curates` | `false`. `true` is for a publisher of other people's plugins |
| `website` | An https address, or `null` |
| `accounts` | The GitHub accounts of the people who may change your folder; an organization can't open a pull request. The one that opens yours is among them. `id` is its number, which <https://api.github.com/users/acme-dev> shows: a name that you give up can be somebody else's tomorrow |
| `teams` | The Apple Developer teams that sign your plugins: ten letters and digits. The draft has yours already, as `team` under `signing`. Where you name one, a package that another team signed, or none, is refused. Empty if you don't sign |
| `domain` | `null`, until it is proven ([below](#prove-your-domain)) |
| `contact` | Where a security problem is told: an https address, or `mailto:` and an address you don't mind being public. `null`: the people here |

The folder's name is what every id begins with: small letters, digits and `-`. The owner reviews every new publisher and
every later change to a `publisher.json`.

**Your name must be yours.** Refused are a name so close to another publisher's that people would take one for the other,
and the name of a known company or product from anybody but them. Then we ask for proof: the domain below, or a word
from the project's own account. The names that nobody may have are in [`feed/feed.json`](feed/feed.json), `reserved`.

## Your plugin is here already

Somebody added it under `klang`, with you as its maker. You can leave it so; ask for changes, or to have it
taken away, with the issue *I made this plugin*; or have it under your own name:

1. Write your `publisher.json`, and make the plugin yours in one pull request. `check` refuses the two side by side, as they
   have the same plug-ins.

   ```sh
   klang-feed new acme/gate --file … --url … --picture …
   git rm -r publishers/klang/gate
   klang-feed add drafts/acme/gate
   git add publishers/acme
   ```

   You may copy the words of `publishers/klang/gate/1/manifest.json` into your draft before you add it. Keep its
   `provenance.origin` then, as it says who wrote them.
2. We ask you to show that you are its maker. A pull request from the project's own account does. An organization can't
   open one, so there any of these does: your membership of it is public; your account made its releases; or a line in the
   project's repository names your pull request.
3. From the approval on, the Store offers yours. A Mac that has it as `klang/gate` keeps it, and gets no newer version
   under that name: whoever has it installs yours in its place, once. Their projects find it as before.

## Prove your domain

A publisher that has shown a website to be its own is **verified**. Its page says so, and a new version signed by the same Apple
team gets a light review ([REVIEWING.md](REVIEWING.md)), so it is out sooner.

Ask for it in a pull request that sets `domain` to `{ "name": "acme.example", "since": "2027-01-31" }` and has your pages made
again (`klang-feed pages` with each of your plugins), as they show it. The reviewer gives
you a token, and you put it in one of these places:

- the file `https://acme.example/.well-known/klang-publisher.txt`
- a DNS TXT record for `_klang.acme.example`

Leave it there: it is looked at, as domains change hands. If it is gone for a week, `domain` becomes `null` again. Nothing
else happens to your plugins. Every change of your `publisher.json` takes a new token, as the old one is public.

## Hand it on

**To somebody else**: a pull request that changes `accounts`, from an account that is in it now. We ask the old account in
public whether it is meant, and wait a week.

**You lost your account**: open the issue *I made this plugin*. We ask for proof from more than one place: the
domain alone may have been sold.

**You stop**: say so in an issue. Your plugins stay offered as they are, or go, as you like. An abandoned name isn't
given to anybody else, since Macs have plugins under it.

**We were asked, or saw, that a publisher isn't who they say**: everything of theirs is paused first and talked about
after ([INCIDENTS.md](INCIDENTS.md)).

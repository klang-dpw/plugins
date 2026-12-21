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
  "accounts": ["acme-dev"],
  "teams": ["ABCDE12345"],
  "domain": null,
  "contact": "https://acme.example/security"
}
```

| Field | |
| --- | --- |
| `name` | As you write it |
| `curates` | `false`. `true` is for a publisher of other people's plugins |
| `website` | An https address, or `null` |
| `accounts` | The GitHub accounts that may change your folder. The one that opens the pull request is among them |
| `teams` | The Apple Developer teams that sign your plugins: ten letters and digits. A package signed by another is refused. Empty if you don't sign. `codesign -dv Gate.vst3` says yours, as `TeamIdentifier` |
| `domain` | `null`, until it is proven ([below](#prove-your-domain)) |
| `contact` | Where a security problem is told: an https address, or `mailto:` and an address you don't mind being public. `null`: the people here |

The folder's name is what every id begins with: small letters, digits and `-`. The owner reviews every new publisher and
every later change to a `publisher.json`.

**Your name must be yours.** Refused are a name so close to another publisher's that people would take one for the other,
and the name of a known company or product from anybody but them. Then we ask for proof: the domain below, or a word
from the project's own account. `klang`, `apple`, `store`, `feed`, `official`, `admin` and `security` are reserved.

## Prove your domain

A publisher that has shown a website to be its own is **verified**. Its page says so, and a new version signed by the same Apple
team gets a light review ([REVIEWING.md](REVIEWING.md)), so it is out sooner.

Ask for it in a pull request that sets `domain` to `{ "name": "acme.example", "since": "2027-01-31" }`. The reviewer gives
you a token, and you put it in one of these places:

- the file `https://acme.example/.well-known/klang-publisher.txt`
- a DNS TXT record for `_klang.acme.example`

Leave it there: it is looked at every day, as domains change hands. If it is gone for a week, `domain` becomes `null` again.
Nothing else happens to your plugins.

## Hand it on

**To somebody else**: a pull request that changes `accounts`, from an account that is in it now. We ask the old account in
public whether it is meant, and wait a week.

**You lost your account**: open the issue *I made this plugin*. We ask for the domain's proof, or something as good.

**You stop**: say so in an issue. Your plugins stay offered as they are, or go, as you like. An abandoned name isn't
given to anybody else, since Macs have plugins under it.

**We were asked, or saw, that a publisher isn't who they say**: everything of theirs is paused first and talked about
after ([INCIDENTS.md](INCIDENTS.md)).

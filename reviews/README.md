# Review records

One file for each full review: `reviews/<publisher>/<plugin>/<revision>.md`. [REVIEWING.md](../REVIEWING.md) says what a full review
is.

```markdown
# acme/gate 2

- **Decided:** merged | refused | waits for the sender, on 2027-01-31, by @reviewer
- **Why a full review:** a new plugin | not signed | another licence | …
- **The project:** github.com/acme/gate, since 2023, three people commit to it
- **The source:** read v1.0...v1.1, 14 files. Network: none. Files: its presets folder
- **The file:** built by the maker by hand, no provenance. The installer only places the bundle
- **Tried:** in the test host and in a DAW, macOS 26, Apple silicon. Settings came back
- **The page:** says what it does. The picture is of this version
- **The checks warned of:** the manual's address refuses programs. It opens in a browser
- **Not looked at:** Intel. The DSP code
```

## The plugins this began with

The packages under `klang` that came with the first commit were there before these rules. For each of them the maker's file was
downloaded and opened, its bundles were measured, its signature read, and every plug-in loaded and played in the test host
on an Intel Mac; its links, digests and licence were checked. (`amsynth` alone has no way to install it here: only its page
was made.) **None had the full review above** when it came. Their source was searched later, on 30 December 2026: the
newest record of each says what was found.

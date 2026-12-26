<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# lamb

**A smooth lookahead limiter and compressor with a moving gain graph.**

![The lamb window: a light panel with a large gain reduction graph and level meters on top, and horizontal sliders for gain, attack, release and latency below, beside a curve view.](<1/media/lamb.webp>)

For holding peaks down or levelling a mix or a track while staying clean, or getting dirty on purpose. It looks ahead, so it can ease into each peak.

Set ratio and threshold, then shape how the gain falls and recovers. Release hold and adaptive release help against distortion and pumping.

At full lookahead and an infinite ratio it works as a brickwall limiter. With the shortest times it behaves as a clipper. A graph shows the gain as it moves.

## What it offers

- Limiter, compressor or clipper
- Shaped attack and release
- Release hold
- Adaptive release
- Adjustable stereo link
- Fixed or minimum latency

## Facts

|  |  |
| --- | --- |
| Maker | magnetophon |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Limiter, Compressor, Mastering, Dynamics |
| Licence | [AGPL-3.0](<https://github.com/magnetophon/lamb-rs/blob/v2.1.0/LICENSE>) |
| Parts under other terms | nih-plug: ISC; VST3 bindings: GPL-3.0 |
| Version | 2.1.0, of 2024-09-18 |
| Website | [github.com/magnetophon/lamb-rs](<https://github.com/magnetophon/lamb-rs>) |
| Manual | [github.com/magnetophon/lamb-rs#readme](<https://github.com/magnetophon/lamb-rs#readme>) |
| Source | [github.com/magnetophon/lamb-rs](<https://github.com/magnetophon/lamb-rs>) |
| Formats | CLAP, VST3 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/magnetophon/lamb-rs](<https://github.com/magnetophon/lamb-rs>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 35 MB |
| Package | `klang/lamb`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It is heavy on the processor.
- In fixed latency mode it delays by 100 ms, so use the minimum mode for playing live.
- It does not limit peaks between samples.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `lamb-v2.1.0-macos-universal.zip` from [github.com/magnetophon/lamb-rs/releases/download/v2.1.0/lamb-v2.1.0-macos-universal.zip](<https://github.com/magnetophon/lamb-rs/releases/download/v2.1.0/lamb-v2.1.0-macos-universal.zip>), 24 MB<br>SHA-256 `aa9e1b5187a4547408aade1da0dcf875c048d8c52357769ffec829e93a56f966`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `lamb.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `lamb.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `lamb.clap` | lamb | `magnetophon.nl lamb` | 1.0.0 | By no developer (ad-hoc) |
| `lamb.vst3` | lamb | `6d61676e65746f70686f6e206c616d62` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

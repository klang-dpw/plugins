<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Open Compressor

**A compressor with two views and a history of what it turns down.**

![A dark window with a blue transfer curve at the left, an orange gain reduction graph in the middle and level meters at the right. Below are six round knobs and two on/off switches.](<5/media/window.webp>)

*The curve and the orange history show how much the level is turned down.*

![A dark window with the compression curve, orange gain reduction over a grey wave, and two rows of knobs.](<5/media/more-1.webp>)

*The Advanced view adds knee, lookahead, stereo link and a sidechain filter.*

For evening out vocals, gluing drums or blending in a squashed copy. A few knobs cover most jobs, and the curve and history show how much the level is being turned down.

An advanced view adds knee, detection, stereo link, lookahead and an external sidechain with its own filter. The simple view tells you if a hidden setting is changed.

It works in mono or stereo, has factory presets to start from, and lets you save your own.

## Hear it

- **Squashed studio kit**: [without it](<5/media/squashed-studio-kit-before.flac>), [with it](<5/media/squashed-studio-kit.flac>). The room swells up between the hits. Set to: Threshold -40 dB, Ratio 20:1, Attack 1 ms, Release 60 ms, Makeup 22 dB.
- **Evened vocal**: [without it](<5/media/evened-vocal-before.flac>), [with it](<5/media/evened-vocal.flac>). Breaths and quiet words come up to the loud ones. Set to: Threshold -40 dB, Ratio 8:1, Attack 2 ms, Release 60 ms, Makeup 22 dB.

## Good for

- Evening out an uneven vocal take
- Gluing a drum kit together
- Blending a squashed copy under drums

## What it offers

- Simple and advanced views
- Soft knee and ratios up to infinity
- Auto release and auto makeup
- Sidechain input with high-pass
- Lookahead up to 10 ms
- Wet and dry mix

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Lets louder sounds through before compression starts. |
| Ratio | Holds back more of whatever passes the threshold. |
| Attack | Lets more of each hit through before the level drops. |
| Release | Takes longer to let the level back up. |
| Makeup | Raises the level after compression. |
| Mix | Gives more of the compressed sound, less of the dry. |

## Facts

|  |  |
| --- | --- |
| Maker | Hamelatoire |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Dynamics |
| Licence | [GPL-3.0](<https://github.com/hamelatoire-plugins/open-compressor/blob/v0.7.0/COPYING>) |
| Version | 0.7.0, of 2026-12-20 |
| Website | [hamelatoire-plugins.github.io/open-compressor/](<https://hamelatoire-plugins.github.io/open-compressor/>) |
| Source | [github.com/hamelatoire-plugins/open-compressor](<https://github.com/hamelatoire-plugins/open-compressor>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/hamelatoire-plugins/open-compressor](<https://github.com/hamelatoire-plugins/open-compressor>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 64 MB |
| Package | `klang/open-compressor`, revision 5 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It can check for newer versions once a day. This is off unless you turn it on in the Updates menu.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `open-compressor-plugins-macos-universal.zip` from [github.com/hamelatoire-plugins/open-compressor/releases/download/v0.7.0/open-compressor-plugins-macos-universal.zip](<https://github.com/hamelatoire-plugins/open-compressor/releases/download/v0.7.0/open-compressor-plugins-macos-universal.zip>), 39 MB<br>SHA-256 `f2c529c3fb708664376d7122a4cce05a7c3de4080630e8035b72c9c5b8d1db1e`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Compressor.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Compressor.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Compressor.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Compressor.clap` | Open Compressor | `com.hamelatoire.compressor` | 1.0.0 | By no developer (ad-hoc) |
| `Compressor.component` | Open Compressor | `61756678:436f6d70:486d6c74` | 0.7.0 | By no developer (ad-hoc) |
| `Compressor.vst3` | Open Compressor | `48616d656c61746f697265436f6d7072` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

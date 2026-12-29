<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZL Inflator

**A loudness saturator with two curves you can blend, in one band or three.**

![A wide window, dark on the left and pale on the right: a curve display, round knobs with their values in the middle, and two level meters on the right.](<1/media/window.webp>)

*The bent line on the left shows the shaping curve; input and output meters stand on the right.*

For making drums, buses and whole mixes sound louder and denser without a compressor. Pick two curve shapes, set how much each counts, and watch the result drawn as you turn.

The shaper lifts quieter parts of the signal towards the top, which adds harmonics and apparent loudness. The wet control sets how much of that you hear.

Band split treats lows, mids and highs apart, so heavy bass does not drive the rest. Oversampling up to 16 times keeps harsh artefacts down, and automatic gain compensation helps you compare fairly.

## Hear it

- **Studio drums**: [without it](<1/media/studio-drums-before.flac>), [with it](<1/media/studio-drums.flac>). Quieter parts of the kit are lifted towards the hits. Set to: IN Gain 16 dB, Curve 100 %, Weight 0 %, Over Sampling 4x.
- **Club mix, split**: [without it](<1/media/club-mix-split-before.flac>), [with it](<1/media/club-mix-split.flac>). Lows, mids and highs are each pushed up apart, adding harmonics. Set to: Band Split On, 1st Style SinMOD, Curve 100 %, Weight 0 %, IN Gain 14 dB, Over Sampling 4x.

## Good for

- Drums that need to sound denser
- A mix that should feel louder
- Bass that must not drive the highs

## What it offers

- Two blendable curve shapes
- Optional three-band split
- Oversampling up to 16x
- Curve display and level meters
- Automatic gain compensation
- Dark and light themes

## Its main controls

| Control | What it does |
| --- | --- |
| IN Gain (dB) | Pushes the signal harder into the shaping curve. |
| Curve (%) | Lifts quieter parts more when the style is Quartic or SinMOD. |
| Weight (%) | Shifts the balance from the first curve shape towards the second. |
| Wet (%) | Lets you hear more of the shaped signal and less of the dry. |
| OUT Gain (dB) | Raises the level that leaves the plugin. |

## Facts

|  |  |
| --- | --- |
| Maker | ZL Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Saturation, Mastering, Dynamics |
| Licence | [GPL-3.0](<https://github.com/ZL-Audio/ZLInflator/blob/0.3.0/LICENSE>) |
| Version | 0.3.0, of 2023-12-09 |
| Website | [zl-audio.github.io/](<https://zl-audio.github.io/>) |
| Source | [github.com/ZL-Audio/ZLInflator](<https://github.com/ZL-Audio/ZLInflator>) |
| Formats | AU, VST3 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/ZL-Audio/ZLInflator](<https://github.com/ZL-Audio/ZLInflator>) |
| Looked at for what it does | A reviewer, version 0.3.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 15 MB |
| Package | `klang/zl-inflator`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- The maker has archived the project, so no more updates are expected.
- An early version, which the maker says has not been fully tested in music software.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ZLInflator-0.3.0.dmg` from [github.com/ZL-Audio/ZLInflator/releases/download/0.3.0/ZLInflator-0.3.0.dmg](<https://github.com/ZL-Audio/ZLInflator/releases/download/0.3.0/ZLInflator-0.3.0.dmg>), 6 MB<br>SHA-256 `2b58fb846a1fe2354a3ce51be4ce21bfcad6cb6e142dd41ebef4a234dfc702f3`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZL Inflator.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZL Inflator.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZL Inflator.component` | ZL Inflator | `61756678:5a6c696e:5a6c6975` | 0.3.0 | By no developer (ad-hoc) |
| `ZL Inflator.vst3` | ZL Inflator | `abcdef019182faeb5a6c69755a6c696e` | 0.3.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

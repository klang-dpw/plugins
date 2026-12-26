<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZeroEQ

**An equaliser with eleven fixed bands, a live spectrum and no added delay.**

![A blue grey window with a dark spectrum display crossed by a white curve with coloured points. Columns of coloured knobs for each band sit below, with level meters and an output fader at right.](<2/media/window.webp>)

*Drag the coloured points on the spectrum, or turn the matching knobs below.*

For shaping a mix, a voice or a live feed by dragging points on the spectrum. The bands are always in the same places, so your hands learn where everything is.

There are two high-pass filters, a low shelf, six bells, a high shelf and a low-pass, each with its own colour. Drag a point for pitch and gain, and scroll over it for width or slope.

The spectrum before and after is drawn behind the curve, and can be switched off. An output fader and level meters sit at the side.

## Hear it

- **Curved rock mix**: [without it](<2/media/curved-rock-mix-before.flac>), [with it](<2/media/curved-rock-mix.flac>). The bottom and top rise while the low middle clears. Set to: Band 3 Gain 5.0, Band 5 Gain -6.0, Band 9 Gain 5.0.
- **Narrow voice**: [without it](<2/media/narrow-voice-before.flac>), [with it](<2/media/narrow-voice.flac>). The voice loses its lows and highs, as through a phone. Set to: Band 1 On On, Band 1 Freq 400.0​000000, Band 11 On On, Band 11 Freq 2999.9​997559.

## Good for

- Shaping a whole mix by dragging points
- Clearing up a voice for a live feed
- Cutting rumble and hiss with filters

## What it offers

- Eleven fixed bands
- No added latency
- Slopes from 6 to 48 dB per octave
- Spectrum before and after
- Five vertical scales
- Output gain and meters

## Its main controls

| Control | What it does |
| --- | --- |
| Band 3 Gain | Boosts the low shelf. |
| Band 5 Gain | Boosts a bell in the lower middle. |
| Band 9 Gain | Boosts a bell in the highs. |
| Band 1 Freq | Moves the first high-pass higher, when that band is on. |
| Band 11 Freq | Moves the low-pass higher, when that band is on. |

## Facts

|  |  |
| --- | --- |
| Maker | Jun Murakami |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Mastering |
| Licence | [AGPL-3.0](<https://github.com/Jun-Murakami/ZeroEQ/blob/v1.0.7/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; Jost and Red Hat Mono fonts: OFL-1.1 |
| Version | 1.0.7, of 2026-07-08 |
| Website | [jun-murakami.web.app/apps/zeroeq](<https://jun-murakami.web.app/apps/zeroeq>) |
| Source | [github.com/Jun-Murakami/ZeroEQ](<https://github.com/Jun-Murakami/ZeroEQ>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone, AAX, LV2 |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/Jun-Murakami/ZeroEQ](<https://github.com/Jun-Murakami/ZeroEQ>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 34 MB |
| Package | `klang/zeroeq`, revision 2 |

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ZeroEQ_1.0.7_macOS.pkg` from [github.com/Jun-Murakami/ZeroEQ/releases/download/v1.0.7/ZeroEQ\_1.0.7\_macOS.pkg](<https://github.com/Jun-Murakami/ZeroEQ/releases/download/v1.0.7/ZeroEQ_1.0.7_macOS.pkg>), 27 MB<br>SHA-256 `cd01413c41ae6b8788153c2b1f19a9a22a33a697379894b726075d4bc4960f10`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZeroEQ.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `ZeroEQ.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZeroEQ.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZeroEQ.clap` | ZeroEQ | `com.junmurakami.zeroeq` | 1.0.7 | Signed and notarized, team `AQDS3A93CQ` |
| `ZeroEQ.component` | ZeroEQ | `61756678:5a724571:4a6d6263` | 1.0.7 | Signed and notarized, team `AQDS3A93CQ` |
| `ZeroEQ.vst3` | ZeroEQ | `abcdef019182faeb4a6d62635a724571` | 1.0.7 | Signed and notarized, team `AQDS3A93CQ` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Disflux

**Smears the attack of a sound into a zap, a chirp or a thicker punch.**

![A small slate-grey window with a black oscilloscope showing two white waveforms in the middle, round knobs with green arcs at both sides and a frequency slider below.](<4/media/window.webp>)

*The scope in the middle shows the waveform, with Amount and Spread left, Mix and Pinch right.*

For kicks, basses and synth stabs that need a new kind of snap. It delays some frequencies more than others, which changes the shape of each hit without changing its tone much.

A chain of all-pass filters does the work. Amount and spread set how strong it is, while frequency and pinch say where in the range it happens.

A built-in scope shows the change to the waveform, and there are presets and colour themes. Small amounts add punch, large ones turn a kick into a laser.

## Hear it

- **Zapping kick**: [without it](<4/media/zapping-kick-before.flac>), [with it](<4/media/zapping-kick.flac>). Each kick turns into a falling zap. Set to: Amount 48, Frequency 100.
- **Punchy synth bass**: [without it](<4/media/punchy-synth-bass-before.flac>), [with it](<4/media/punchy-synth-bass.flac>). The start of each note gets a new snap. Set to: Amount 10, Frequency 150.

## See it

- [Knobs turned and bypass switched, with the waveform in view](<https://www.youtube.com/watch?v=kTaHSNKJ-_I>), by DTMer\_info

## Good for

- Turning a kick into a laser zap
- Adding punch to a soft bass
- New snap for synth stabs
- Changing a hit's shape, not much its tone

## What it offers

- Amount, spread, frequency and pinch controls
- Mix control
- Built-in oscilloscope
- Presets
- Colour themes

## Its main controls

| Control | What it does |
| --- | --- |
| Amount | Strengthens the smear, from added punch to a laser zap. |
| Frequency | Moves the effect higher up in the range. |
| Spread | Spreads the effect wider, changing how strong the chirp is. |
| Pinch | Tightens the effect around its place in the range. |
| Mix | Brings in more of the processed sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Dimethoxy |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Filter, Sound design |
| Licence | [AGPL-3.0](<https://github.com/Dimethoxy/Disflux/blob/v1.2.0/LICENSE.txt>) |
| Parts under other terms | Poppins and Sedgwick Ave Display fonts: OFL-1.1 |
| Version | 1.2.0, of 2026-05-11 |
| Website | [dimethoxy.com](<https://dimethoxy.com>) |
| Source | [github.com/Dimethoxy/Disflux](<https://github.com/Dimethoxy/Disflux>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone, LV2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/Dimethoxy/Disflux](<https://github.com/Dimethoxy/Disflux>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 34 MB |
| Package | `klang/disflux`, revision 4 |

## Good to know

- When loaded it asks api.dimethoxy.com whether there is a newer version and shows a notice if so. We found no setting to turn this off.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `disflux-v1.2.0-macos.pkg` from [github.com/Dimethoxy/Disflux/releases/download/v1.2.0/disflux-v1.2.0-macos.pkg](<https://github.com/Dimethoxy/Disflux/releases/download/v1.2.0/disflux-v1.2.0-macos.pkg>), 13 MB<br>SHA-256 `69d883ca5f568576a9308ce4ede7ff4471ce111ddd5c47cb261d2eec80030ad4`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Disflux.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Disflux.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Disflux.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Disflux.clap` | Disflux | `com.dimethoxy.disflux` | 1.2.0 | Signed and notarized, team `8CGSNT2H4G` |
| `Disflux.component` | Disflux | `61756678:44464c58:444d5458` | 1.2.0 | Signed and notarized, team `8CGSNT2H4G` |
| `Disflux.vst3` | Disflux | `abcdef019182faeb444d545844464c58` | 1.2.0 | Signed and notarized, team `8CGSNT2H4G` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

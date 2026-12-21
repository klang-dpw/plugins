<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ChowKick

**A kick drum synthesizer built from an old drum machine circuit.**

![The ChowKick window at its default settings](<1/media/editor.webp>)

A dedicated kick drum instrument that shapes a pulse and sends it through a tuned resonant filter, the way early drum machines did.

ChowKick models how the circuit makes the sound. A pulse with adjustable width, decay and noise hits a resonant filter, and the filter rings as the drum. The two displays show pulse and filter as you tune them.

Follow the keyboard to play bass lines, or fix the pitch for a steady kick. Bounce, tone and tightness take it from soft to hard.

## What it offers

- Pulse shaper with noise
- Resonant filter with several modes
- Follows incoming notes or a fixed pitch
- Portamento and polyphony
- Tuning support
- Factory presets

## Facts

|  |  |
| --- | --- |
| Maker | chowdsp |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Drums |
| Licence | [BSD-3-Clause](<https://github.com/Chowdhury-DSP/ChowKick/blob/v1.2.0/LICENSE>) |
| Copyright | Copyright (c) 2020, jatinchowdhury18 |
| Version | 1.2.0, of 2023-01-16 |
| Website | [chowdsp.com/products.html](<https://chowdsp.com/products.html>) |
| Manual | [chowdsp.com/manuals/ChowKickManual.pdf](<https://chowdsp.com/manuals/ChowKickManual.pdf>) |
| Source | [github.com/Chowdhury-DSP/ChowKick](<https://github.com/Chowdhury-DSP/ChowKick>) |
| Formats | AU, VST3 |
| Its maker also has | CLAP, VST2, Standalone |
| Oldest macOS | 10.12 |
| Newer versions are looked for at | [github.com/Chowdhury-DSP/ChowKick](<https://github.com/Chowdhury-DSP/ChowKick>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 20 MB |
| Package | `klang/chow-kick`, revision 1 |

## Good to know

- The publisher's installer also places a tuning library in the system Library. The plugin runs without them, and the catalog does not install them.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ChowKick-Mac-1.2.0.dmg` from [github.com/Chowdhury-DSP/ChowKick/releases/download/v1.2.0/ChowKick-Mac-1.2.0.dmg](<https://github.com/Chowdhury-DSP/ChowKick/releases/download/v1.2.0/ChowKick-Mac-1.2.0.dmg>), 19 MB<br>SHA-256 `de1833ac2bfd7f9d74ba61cb64f3fb7c600de348cba6b46d9c05c8df14d158f7`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ChowKick.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ChowKick.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ChowKick.component` | ChowKick | `61756d75:4b696b35:43686f77` | 1.2.0 | Signed and notarized, team `46MK76T24B` |
| `ChowKick.vst3` | ChowKick | `abcdef019182faeb43686f774b696b35` | 1.2.0 | Signed and notarized, team `46MK76T24B` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FH Multiband

**Compression or expansion in up to six bands that you place yourself.**

![A dark window with orange, green, blue and purple bands drawn over a spectrum, dashed edge handles for the chosen band, and a large threshold knob with smaller knobs below.](<2/media/window.webp>)

*Each coloured shape is one band; drag its edges and set its knobs below.*

Controls one part of the spectrum without touching the rest. Add bands where you need them, set each to compress or expand, and watch them move over a live analyzer.

Each band has its own threshold, range, ratio, knee and timing, and its own slope from 6 to 48 dB per octave. It can work on left and right or on mid and side.

A band can listen to itself or to an external sidechain. There is a linear phase mode for when the phase has to stay put, at the cost of delay.

## Hear it

- **Deep drum lows**: [without it](<2/media/deep-drum-lows-before.flac>), [with it](<2/media/deep-drum-lows.flac>). The boom of the kick is held back; the cymbals stay. Set to: Band 1 Active On, Band 1 Low 20 Hz, Band 1 High 200 Hz, Band 1 Threshold -45 dB, Band 1 Ratio 10 : 1, Band 1 Range -18 dB.
- **Rock band mids**: [without it](<2/media/rock-band-mids-before.flac>), [with it](<2/media/rock-band-mids.flac>). The upper mids step back when the band gets loud. Set to: Band 1 Active On, Band 1 Low 1.5 kHz, Band 1 High 6 kHz, Band 1 Threshold -45 dB, Band 1 Ratio 8 : 1, Band 1 Range -15 dB.

## Good for

- A bass that booms on some notes
- A mix that needs tighter lows and a calmer top
- A vocal that gets harsh when it gets loud

## What it offers

- Up to six free bands
- Compression or expansion per band
- Dynamic or linear phase
- Mid and side per band
- External sidechain
- Analyzer, presets, A and B

## Its main controls

| Control | What it does |
| --- | --- |
| Band 1 Threshold | Turning it up means only louder peaks move the band. |
| Band 1 Range | Sets how far, and which way, the band may move. |
| Band 1 Ratio | Makes the band react more firmly past the threshold. |
| Band 1 Low | Moves the band's lower edge up. |
| Band 1 High | Moves the band's upper edge up. |
| Band 1 Attack | Makes the band react more slowly. |
| Band 1 Release | Makes the band take longer to recover. |

## Facts

|  |  |
| --- | --- |
| Maker | Faderhaus |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Dynamics, Mastering, Dynamic EQ |
| Licence | [AGPL-3.0](<https://github.com/Faderhaus-vst/fh-multiband/blob/v0.1.3/LICENSE>) |
| Parts under other terms | Source Sans 3 font: OFL-1.1 |
| Version | 0.1.3, of 2026-12-24 |
| Source | [github.com/Faderhaus-vst/fh-multiband](<https://github.com/Faderhaus-vst/fh-multiband>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Faderhaus-vst/fh-multiband](<https://github.com/Faderhaus-vst/fh-multiband>) |
| Looked at for what it does | A reviewer, version 0.1.3 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 45 MB |
| Package | `klang/fh-multiband`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- An early version, numbered below 1.0.
- Linear phase and lookahead add delay.
- The maker calls its Mac versions a beta.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `FHMultiband-Mac.component.zip` from [github.com/Faderhaus-vst/fh-multiband/releases/download/v0.1.3/FHMultiband-Mac.component.zip](<https://github.com/Faderhaus-vst/fh-multiband/releases/download/v0.1.3/FHMultiband-Mac.component.zip>), 10 MB<br>SHA-256 `05f2935fd2a80005a0cd40473f0b0d782fa0e6d5dd8aab1e4af84bc8fd036c01`
   - Apple silicon and Intel: `FHMultiband-Mac.vst3.zip` from [github.com/Faderhaus-vst/fh-multiband/releases/download/v0.1.3/FHMultiband-Mac.vst3.zip](<https://github.com/Faderhaus-vst/fh-multiband/releases/download/v0.1.3/FHMultiband-Mac.vst3.zip>), 10 MB<br>SHA-256 `4ac8cb7074ea87804ed7ea28ece07c9c2c7fbf88deb6da7c58630dfa98a1eab4`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FH Multiband.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FH Multiband.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FH Multiband.component` | FH Multiband | `61756678:4d626e64:50626179` | 0.1.3 | By no developer (ad-hoc) |
| `FH Multiband.vst3` | FH Multiband | `abcdef019182faeb506261794d626e64` | 0.1.3 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

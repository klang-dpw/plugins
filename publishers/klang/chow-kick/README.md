<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ChowKick

**A kick drum synthesizer built from an old drum machine circuit.**

![A blue-grey window with a pulse display on the left and a filter curve on the right, rows of grey knobs with orange rings, a level slider and a keyboard below.](<5/media/window.webp>)

*Watch the two displays: the pulse on the left strikes the filter on the right.*

For kicks tuned to your song, and bass lines played with a kick drum. Shape a pulse, tune the filter that rings as the drum, and take the sound from soft to hard.

ChowKick models how the circuit makes the sound. A pulse with adjustable width, decay and noise hits a resonant filter, and the filter rings as the drum. The two displays show pulse and filter as you tune them.

Follow the keyboard to play bass lines, or fix the pitch for a steady kick. Bounce, tone and tightness take it from soft to hard.

## Hear it

- **Ringing kick**: [listen](<5/media/ringing-kick.flac>), [the notes](<5/media/bouncing-kick.mid>). A round, pitched kick on each beat. Set to: Frequency 60 Hz, Q 0.7.
- **Bouncing kick**: [listen](<5/media/bouncing-kick.flac>), [the notes](<5/media/bouncing-kick.mid>). The same drum, with a bounce in each hit. Set to: Bouncy.

## See it

- [The kick's knobs are turned one by one while a beat plays](<https://www.youtube.com/watch?v=iPB6sp5XcW0>), by Chowdhury DSP
- [Keys, noise and resonance settings are tried on the kick](<https://www.youtube.com/watch?v=bmp7s7iNPyQ>), by Soundgeek

## Good for

- Kicks with the sound of an early drum machine
- Bass lines that follow the keyboard
- Tuning a kick to your song

## What it offers

- Pulse shaper with noise
- Resonant filter with several modes
- Follows incoming notes or a fixed pitch
- Portamento and polyphony
- Tuning support
- Factory presets

## Its main controls

| Control | What it does |
| --- | --- |
| Frequency | Raises the pitch at which the drum rings. |
| Q | Makes the filter ring longer and clearer. |
| Damping | Makes the ringing die away sooner. |
| Tight | Tightens the hit. |
| Bounce | Adds more bounce to the hit. |
| Tone | Lets more of the upper end through. |
| Pulse Width \[ms\] | Makes the pulse that strikes the filter longer. |
| Noise Amount | Adds more noise to the strike. |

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
| Package | `klang/chow-kick`, revision 5 |

## Good to know

- Its maker’s installer also adds a tuning library to the system Library. The plugin runs without that library, and installing from here leaves it out.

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

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Riemann Synth

**A unison synth whose detune comes from a famous puzzle in mathematics.**

![A lime green window with dark panels: a preset selector on top, a line of zeros with a Height slider and voice displays, a Play button, chord buttons and keys, and a row of round knobs below.](<2/media/window.webp>)

*The line of zeros with its Height slider is on top, above the voices, chords, keys and knobs.*

For struck metal tones, odd bells, plucks and wide saw pads. Where a usual synth spreads its unison voices evenly or at random, this one tunes them by the zeros of the Riemann zeta function.

One main knob, Height, moves you along the line of zeros. Low down, a note rings like a gong or a detuned church bell. Higher up the voices crowd together until they sound like a familiar supersaw.

There is a hall, an echo timed by prime numbers, and grooves that play your held notes in the host’s tempo. A Play button runs chords for you, so you can try a sound without writing a clip.

## Hear it

- **Low bell**: [listen](<2/media/low-bell.flac>), [the notes](<2/media/low-bell.mid>). Low on the line, each note rings like struck metal. Set to: Glass bell, Height 22, Groove Held.
- **Supersaw pad**: [listen](<2/media/supersaw-pad.flac>), [the notes](<2/media/supersaw-pad.mid>). High on the line, the voices crowd into a wide supersaw. Set to: Supersaw pad.
- **Held chord arp**: [listen](<2/media/held-chord-arp.flac>), [the notes](<2/media/held-chord-arp.mid>). Each held chord comes out as an arpeggio in tempo. Set to: Trance arp.

## See it

- [Close looks at the knobs, the detune display and the presets](<https://www.youtube.com/watch?v=aLnvrP2bQ4I>), by Brumm Club

## Good for

- Struck metal tones and odd bells
- Wide saw pads under a track
- Plucks and arpeggios in the song's tempo
- Trying a unison tuned by mathematics

## What it offers

- 16, 32 or 64 voices a note
- 33 presets
- Stereo sides from a second set of zeros
- Echo with a repeat for every prime
- Stabs, Pulse and Arp grooves in tempo
- Resizable window

## Its main controls

| Control | What it does |
| --- | --- |
| Height | Crowds the voices together, from bell through metallic to supersaw and beyond. |
| Shape | Moves each voice from a sine wave toward a saw wave. |
| Brightness | Lets more of the high frequencies through. |
| Phase | Starts the voices more in step, so a note plucks harder. |
| Decay | Lets a note fade more slowly; at the very top it holds. |
| Width | Widens the sound, starting from mono. |
| Reverb | Adds more of the hall around the notes. |
| Echo | Makes the echo with its prime-numbered repeats louder. |

## Facts

|  |  |
| --- | --- |
| Maker | Daniel Breyer |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Sound design |
| Licence | [GPL-3.0](<https://github.com/Breysel/riemann-synth/blob/v1.0.0/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; Bricolage Grotesque and Figtree fonts: OFL-1.1 |
| Version | 1.0.0, of 2026-12-26 |
| Website | [brumm.club/learn/riemann-synth](<https://brumm.club/learn/riemann-synth>) |
| Manual | [github.com/Breysel/riemann-synth#in-a-host](<https://github.com/Breysel/riemann-synth#in-a-host>) |
| Source | [github.com/Breysel/riemann-synth](<https://github.com/Breysel/riemann-synth>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Breysel/riemann-synth](<https://github.com/Breysel/riemann-synth>) |
| Looked at for what it does | A reviewer, version 1.0.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 21 MB |
| Package | `klang/riemann-synth`, revision 2 |

## Good to know

- Looks for a new version of itself, once a day. It can’t be turned off.
- Needs macOS 13 or newer, or macOS 11 or 12 with Safari 16 or newer.
- At 176.4 and 192 kHz most presets are too heavy. At 88.2 and 96 kHz use a buffer of 128 samples or more.
- Its first release came out in December 2026.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Riemann-Synth-1.0.0-mac.pkg` from [github.com/Breysel/riemann-synth/releases/download/v1.0.0/Riemann-Synth-1.0.0-mac.pkg](<https://github.com/Breysel/riemann-synth/releases/download/v1.0.0/Riemann-Synth-1.0.0-mac.pkg>), 9 MB<br>SHA-256 `0ce8c8897a4931a6a307ed135daa2e192d93c63821a28d3c399adc2baa437ae1`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Riemann Synth.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Riemann Synth.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Riemann Synth.component` | Riemann Synth | `61756d75:5273796e:4272736c` | 1.0.0 | Signed and notarized, team `BX276TC6TT` |
| `Riemann Synth.vst3` | Riemann Synth | `abcdef019182faeb4272736c5273796e` | 1.0.0 | Signed and notarized, team `BX276TC6TT` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

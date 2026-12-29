<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# SKUNK

**A guitar and bass amp simulator with a pedal board, two close mics and a room.**

![A dark amp panel with a row of silver knobs, two small switches and a two-way mode selector, above input, gate, output and cabinet controls.](<2/media/window.webp>)

*The amp's knobs sit in the middle, with cabinet and levels below.*

![Four pedals side by side: a copper treble booster, a black distortion, a cream harmonizer and a green analog delay.](<2/media/window-2.webp>)

*Pedals run from left to right into the amp.*

![A drawn room with a speaker cabinet and room microphones, beside controls for two close microphones, a blend knob and a room level.](<2/media/window-3.webp>)

*Drag the cabinet or room mics; set the two close mics at the right.*

Nineteen built in models: guitar amps from small tweed style combos to high gain heads, bass amps and a bass preamp. Pedals go in front, cabinets behind, and it can play neural amp captures of your own.

Up to 16 pedals sit in front of the amp: drives, fuzz, compressors, modulation, pitch and delay. Behind it, built in cabinets take two microphones that you move across the speaker, plus room microphones in five rooms.

Auto Gain listens to your playing and sets the input level, Dual Mono keeps double tracked takes apart, and there is a tuner. You can load your own impulse responses.

## Hear it

- **Clean combo guitar**: [without it](<2/media/high-gain-guitar-before.flac>), [with it](<2/media/clean-combo-guitar.flac>). An amp and its reverb behind the notes. Set to: Amp Black 65, Black 65 REVERB 6.
- **High gain guitar**: [without it](<2/media/high-gain-guitar-before.flac>), [with it](<2/media/high-gain-guitar.flac>). The clean guitar turns heavily distorted. Set to: Amp Hot 100, Hot 100 PREAMP 7.5.
- **Driven bass amp**: [without it](<2/media/driven-bass-amp-before.flac>), [with it](<2/media/driven-bass-amp.flac>). The direct bass through a bass amp and cabinet. Set to: Amp Bass 300, Cabinet 8x10 Bass, Bass 300 GAIN 7.

## Good for

- Recording guitar or bass without an amp
- Clean to high gain amp tones
- Stacking pedals in front of an amp
- Shaping tone with two cabinet mics

## What it offers

- Guitar and bass amps from clean to high gain
- Up to 16 pedals in front
- Two movable microphones and a room
- Loads .nam captures and impulse responses
- Tuner, auto input level and dual mono
- MIDI footswitch control in the standalone app

## Its main controls

| Control | What it does |
| --- | --- |
| Amp | Chooses which of the amp models you play through. |
| Cabinet | Chooses the speaker cabinet behind the amp. |
| Input | Sends a stronger signal into the pedals and amp. |
| Noise Gate | Raises the level below which noise is silenced. |
| Mic Blend | Fades from microphone A toward microphone B. |
| Output | Makes the final sound louder. |

## Facts

|  |  |
| --- | --- |
| Maker | Studio Doreddo |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Guitar, Amp, Bass |
| Licence | [AGPL-3.0](<https://github.com/mackie1985/SKUNK/blob/v2.2.2/LICENSE.md>) |
| Version | 2.2.2, of 2026-12-26 |
| Website | [mackie1985.github.io/SKUNK/](<https://mackie1985.github.io/SKUNK/>) |
| Source | [github.com/mackie1985/SKUNK](<https://github.com/mackie1985/SKUNK>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone, AAX |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/mackie1985/SKUNK](<https://github.com/mackie1985/SKUNK>) |
| Looked at for what it does | A reviewer, version 2.2.2 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 42 MB |
| Package | `klang/skunk`, revision 2 |

## Before it is installed

- Not signed, and not checked by Apple.

## Good to know

- Looks for a new version of itself, once a day. You can turn this off in its settings.
- High quality mode is heavier on the processor. Eco mode in the settings uses about half.
- Neural captures use more processor than the built in amps.
- Recent updates changed how some amps sound at the same knob positions.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `SKUNK-macOS.zip` from [github.com/mackie1985/SKUNK/releases/download/v2.2.2/SKUNK-macOS.zip](<https://github.com/mackie1985/SKUNK/releases/download/v2.2.2/SKUNK-macOS.zip>), 26 MB<br>SHA-256 `0bc1f0733e0ad5ee5ac0f718d0325e14b2f5518a671d15a4f8b5b4475dcab5dd`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `SKUNK.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `SKUNK.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `SKUNK.component` | SKUNK | `61756678:536b3235:536b6e6b` | 2.2.2 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `SKUNK.vst3` | SKUNK | `abcdef019182faeb536b6e6b536b3235` | 2.2.2 | By no developer (ad-hoc), its code alone |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

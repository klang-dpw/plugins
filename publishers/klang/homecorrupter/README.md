<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Homecorrupter

**Lower the sample rate, bit depth and clock speed of anything, on the fly.**

![An old beige computer monitor on black, its dark screen showing the Homecorrupter title and orange sliders for sample rate, bit depth, clock speed, their speed and depth, and wet and dry.](<1/media/window.webp>)

*On the screen, main sliders are on the left and each one's wobble on the right.*

For turning clean parts into the grainy sound of old home computers and early samplers. Crush the bits, drop the sample rate, slow the playback, and let each one wobble on its own.

Three main controls do the damage: sample rate, bit depth and clock speed. Slowing the clock pulls the sound down in pitch, as far as half speed.

Each of the three has its own slow wave with speed and depth, so the damage can move over time. Wet and dry levels let you keep some of the clean signal underneath.

## Hear it

- **Crushed drums**: [without it](<1/media/crushed-drums-before.flac>), [with it](<1/media/crushed-drums.flac>). The hits turn grainy and lose their clean top end. Set to: Resample rate 7999 Hz, Resolution 6 Bits %.
- **Sagging piano**: [without it](<1/media/sagging-piano-before.flac>), [with it](<1/media/sagging-piano.flac>). The piano drops in pitch and wavers. Set to: Playback rate 75 %, Playback LFO 1 Hz, Playback LFO depth 60 %.

## See it

- [An old computer screen shows the sliders while a controller is moved](<https://www.youtube.com/watch?v=FjJDD6P3zfQ>), by igorski

## Good for

- Drums like an early sampler played them
- Clean keys that should sound old and grainy
- Pitch that sags and wavers over time

## What it offers

- Sample rate reduction down to 2 kHz
- Bit depth reduction
- Playback slowdown to half speed
- A separate LFO for each
- Wet and dry levels
- Makes up lost volume by itself

## Its main controls

| Control | What it does |
| --- | --- |
| Resample rate | Keeps more of the top end; lower values sound grainier. |
| Resolution | Adds more bits for a cleaner sound; fewer bits crush it. |
| Playback rate | Runs the clock nearer full speed; lower values drop the pitch. |
| Playback LFO depth | Makes the playback speed wobble more widely. |
| Wet mix | Makes the damaged signal louder. |
| Dry mix | Brings back more of the clean signal underneath. |

## Facts

|  |  |
| --- | --- |
| Maker | igorski.nl |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Lo-fi, Distortion, Sound design |
| Licence | [MIT](<https://github.com/igorski/homecorrupter/blob/1.2.0/LICENSE>) |
| Copyright | Copyright (c) 2020 Igor Zinken - https\://www\.igorski.nl |
| Parts under other terms | VST 3 SDK 3.7.11: GPL-3.0 |
| Version | 1.2.0, of 2026-08-29 |
| Website | [www\.igorski.nl/plugins/homecorrupter](<https://www.igorski.nl/plugins/homecorrupter>) |
| Source | [github.com/igorski/homecorrupter](<https://github.com/igorski/homecorrupter>) |
| Formats | VST3 |
| Its maker also has | VST2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/igorski/homecorrupter](<https://github.com/igorski/homecorrupter>) |
| Looked at for what it does | A reviewer, version 1.2.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 9 MB |
| Package | `klang/homecorrupter`, revision 1 |

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `homecorrupter.1.2.0_macos.zip` from [github.com/igorski/homecorrupter/releases/download/1.2.0/homecorrupter.1.2.0\_macos.zip](<https://github.com/igorski/homecorrupter/releases/download/1.2.0/homecorrupter.1.2.0_macos.zip>), 8 MB<br>SHA-256 `3eeadf2e351fb6e8df4e276ac2d590a0da96cd176f612e4aa0bc1a0a51b4910b`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `homecorrupter.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `homecorrupter.vst3` | Homecorrupter | `c0afa4d6749f464fb499a21c0e48ffa8` | 1.2.0 | Signed and notarized, team `4Q8VT5GKVT` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

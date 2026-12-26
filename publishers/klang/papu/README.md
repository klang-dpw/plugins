<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# PAPU

**A synthesizer that sounds like an old handheld game console.**

![The PAPU window: a preset bar at the top, four rows of round knobs for the four sound channels, and a waveform display on the right.](<1/media/papu.webp>)

For chiptune leads, basses and noisy drums. It recreates the sound chip of a classic handheld game console and puts its four channels on knobs you can play from a keyboard.

Two pulse channels, a wave channel and a noise channel can each go left, right or both. Sweep and vibrato give the familiar swoops and wobbles.

Pick the wave shape first, then shape the sound with the envelopes and tone controls.

## What it offers

- Two pulse channels, one wave channel and one noise channel
- Sweep and vibrato
- Bass and treble controls
- One to eight voices
- MIDI learn

## Facts

|  |  |
| --- | --- |
| Maker | SocaLabs |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Lo-fi |
| Licence | [GPL-2.0](<https://github.com/figbug/PAPU/blob/v1.2.10/LICENSE>) |
| Parts under other terms | gb\_apu sound chip core: LGPL-2.1; JUCE 8: AGPL-3.0 |
| Version | 1.2.10, of 2026-08-17 |
| Website | [socalabs.com/](<https://socalabs.com/>) |
| Source | [github.com/figbug/PAPU](<https://github.com/figbug/PAPU>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | VST2 |
| Oldest macOS | 10.11 |
| Newer versions are looked for at | [github.com/FigBug/PAPU](<https://github.com/FigBug/PAPU>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 70 MB |
| Package | `klang/papu`, revision 1 |

## Good to know

- The maker’s presets come only with the maker’s own installer, so they aren’t here: you start from one plain sound.
- When you open it, it asks socalabs.com for updates and news, at most once a day, and sends the plugin’s name and version, your system and your music program’s name. We found no switch to turn this off.
- If the maker’s crash reporter app is installed, the plugin starts it, and it uploads crash reports.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `PAPU.pkg` from [github.com/FigBug/PAPU/releases/download/v1.2.10/PAPU.pkg](<https://github.com/FigBug/PAPU/releases/download/v1.2.10/PAPU.pkg>), 46 MB<br>SHA-256 `56f30fa798fd5719ee36f15b063ba8f6b1d8caef269a6b766fcb09778a072609`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `PAPU.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `PAPU.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `PAPU.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `PAPU.clap` | PAPU | `com.socalabs.PAPU` | 1.2.10 | Signed and notarized, team `3FS7DJDG38` |
| `PAPU.component` | PAPU | `61756d75:50617075:536f6361` | 1.2.10 | Signed and notarized, team `3FS7DJDG38` |
| `PAPU.vst3` | PAPU | `56535450617075706170750000000000` | 1.2.10 | Signed and notarized, team `3FS7DJDG38` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

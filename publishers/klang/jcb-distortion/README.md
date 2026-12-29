<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBDistortion

**A three-band distortion with eight shapes and a bit crusher.**

![A wide purple and teal window with distortion knobs at the left, a spectrum graph in the middle, bit crusher knobs at the right, and level meters at both ends.](<4/media/window.webp>)

*Distortion knobs are on the left, the bit crusher on the right, the spectrum between.*

For anything from mild grit to broken digital noise on drums, bass or synths. Split the sound into three bands and choose which one gets the treatment.

Eight distortion shapes run from soft clipping to rectifying and fuzz, with drive, an asymmetry control, a tilt tone control and a resonant low-pass filter.

A bit crusher and a downsampler add digital damage. A spectrum display with draggable band edges and a curve view show what is going on, and dry/wet keeps it in check.

## Hear it

- **Gritty synth**: [without it](<4/media/gritty-synth-before.flac>), [with it](<4/media/gritty-synth.flac>). The middle of the line turns rough. Set to: Drive 12.
- **Crushed drums**: [without it](<4/media/crushed-drums-before.flac>), [with it](<4/media/crushed-drums.flac>). The drums turn grainy and digital. Set to: Bits On, Bits 5 bit, Downsample On, Downsample 20.

## Good for

- Mild grit on drums or bass
- Breaking only one band of a synth
- Turning a loop into broken digital noise

## What it offers

- Eight distortion shapes
- Three bands with solo
- Tilt and resonant low-pass
- Bit crusher and downsampler
- Output ceiling and safety limiter
- Spectrum and curve displays

## Its main controls

| Control | What it does |
| --- | --- |
| Band | Chooses which of the three bands gets distorted. |
| Mode | Steps through the eight distortion shapes. |
| Drive | Pushes the sound harder into the distortion. |
| Tilt | Tips the tone balance of the sound. |
| Bits | Keeps more bits, so the crushed sound gets less rough. |
| Downsample | Makes the sound grainier by lowering its sample rate. |
| Dry/Wet | Brings up more of the damaged sound against the clean one. |

## Facts

|  |  |
| --- | --- |
| Maker | Juan Carlos Blancas |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Distortion, Saturation, Lo-fi |
| Licence | [GPL-3.0](<https://github.com/cjitter/JCBDistortion/blob/v1.0.1/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; gen\~ exported code: GPL-3.0; json-parser: BSD-2-Clause |
| Version | 1.0.1, of 2025-11-22 |
| Source | [github.com/cjitter/JCBDistortion](<https://github.com/cjitter/JCBDistortion>) |
| Formats | AU, VST3 |
| Its maker also has | AAX |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/cjitter/JCBDistortion](<https://github.com/cjitter/JCBDistortion>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 53 MB |
| Package | `klang/jcb-distortion`, revision 4 |

## Good to know

- The hover help starts in Spanish. A button at the bottom switches it to English.
- Drive goes to 50 times gain. Turn your monitors down before trying it.
- Needs macOS 12 or later, though the maker’s page names an older version.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `JCBDistortion-Installer.dmg` from [github.com/cjitter/JCBDistortion/releases/download/v1.0.1/JCBDistortion-Installer.dmg](<https://github.com/cjitter/JCBDistortion/releases/download/v1.0.1/JCBDistortion-Installer.dmg>), 35 MB<br>SHA-256 `3e51dfe0e52697e7dbcf52de4f48f8724a97d5d96d0e8422e39ae2cf7b76a730`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `JCBDistortion.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `JCBDistortion.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `JCBDistortion.component` | JCBDistortion | `61756678:436f4535:436f6556` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |
| `JCBDistortion.vst3` | JCBDistortion | `abcdef019182faeb436f6556436f4535` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

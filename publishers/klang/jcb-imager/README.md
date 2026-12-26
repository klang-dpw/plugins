<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBImager

**A stereo width tool that works on three frequency bands.**

![The JCBImager window: a wide purple and teal strip with a spectrum on the left, large LOW, MID and HIGH knobs in the middle and a goniometer on the right.](<1/media/jcbimager.webp>)

For narrowing the low end and opening up the top of a mix or a bus. Each of the three bands has its own width and position, with solo and mute to hear what you are changing.

Move the two crossover points to decide where the bands meet. A goniometer, correlation and balance meters and a spectrum show what happens to the stereo image.

It can also read and write XY or mid and side signals. A dry and wet knob blends it with the original.

## What it offers

- Three bands with adjustable crossovers
- Width and position per band
- Solo and mute per band
- Goniometer and correlation meter
- XY and mid/side conversion
- A/B comparison

## Facts

|  |  |
| --- | --- |
| Maker | Coeval |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Stereo, Mastering, Utility |
| Licence | [GPL-3.0](<https://github.com/cjitter/JCBImager/blob/v1.0.2/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; gen\~ exported code: GPL-3.0 |
| Version | 1.0.2, of 2025-12-18 |
| Source | [github.com/cjitter/JCBImager](<https://github.com/cjitter/JCBImager>) |
| Formats | AU, VST3 |
| Its maker also has | AAX |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/cjitter/JCBImager](<https://github.com/cjitter/JCBImager>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 51 MB |
| Package | `klang/jcb-imager`, revision 1 |

## Good to know

- The greyed buttons for oversampling, dual mono, mid/side and MIDI are not built yet.
- Needs macOS 12 or later.
- Its tooltips are in Spanish or English; a button switches between them.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `JCBImager-Installer.dmg` from [github.com/cjitter/JCBImager/releases/download/v1.0.2/JCBImager-Installer.dmg](<https://github.com/cjitter/JCBImager/releases/download/v1.0.2/JCBImager-Installer.dmg>), 34 MB<br>SHA-256 `c971a665c770e20df4bc029f2356b82924cf85f35869f8be5661eb2a169f15ec`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `JCBImager.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `JCBImager.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `JCBImager.component` | JCBImager | `61756678:436f4537:436f6556` | 1.0.2 | Signed and notarized, team `R76A24RPN2` |
| `JCBImager.vst3` | JCBImager | `abcdef019182faeb436f6556436f4537` | 1.0.2 | Signed and notarized, team `R76A24RPN2` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# AmpForge

**A guitar amp and pedalboard in one plug-in, with effects for voice too.**

![A dark window with a list of pedals at the left and two rows of knobs for a noise gate and an amp, joined by a cable, under preset and A/B buttons.](<1/media/window.webp>)

*Pedals wait in the list at the left; the rack shows a noise gate feeding the amp.*

For guitar straight into the computer, and for quick vocal chains. Drag pedals into a rack around the amp, choose their order, and compare two settings at the press of a button.

An amp with four voicings sits with drive, wah, modulation, delay, reverb, EQ and a cabinet that loads your own impulse responses. A capture block plays .nam files of real gear.

Pitch correction, de-essing, doubling and harmony make a vocal chain from the same rack. Delay, tremolo and chorus can follow the tempo of your project.

## Hear it

- **Clean guitar**: [without it](<1/media/clean-guitar-before.flac>), [with it](<1/media/clean-guitar.flac>). The dry guitar gains crunch from the amp, an echo and a room. Set to: Amp Type 2, Amp Drive 22 dB, Amp Treble -10 dB, Delay On, Reverb On.
- **Heavy guitar**: [without it](<1/media/heavy-guitar-before.flac>), [with it](<1/media/heavy-guitar.flac>). The dry guitar through the distortion pedal and the hottest of the four amps. Set to: Distortion On, Distortion Drive 4 x, Distortion Tone 0.2, Amp Type 3, Amp Drive 0 dB, Amp Treble -12 dB.
- **Dry vocal**: [without it](<1/media/dry-vocal-before.flac>), [with it](<1/media/dry-vocal.flac>). A second voice sings an octave below, with some room around both. Set to: Amp Off, Screamer Off, Harmonizer On, Harmonizer Interval -12 st, Harmonizer Mix 0.5, Reverb On.

## Good for

- Recording a dry guitar in one slot
- Practising with a tuner and pedals
- A quick chain for a dry vocal
- Trying one pedal order against another

## What it offers

- 19 modules in a rack you reorder by dragging
- Four amp voicings and a tuner
- Loads .nam captures and your own cabinet impulse responses
- Pitch correction, de-esser, doubler and harmonizer
- A/B settings, presets and tempo sync

## Its main controls

| Control | What it does |
| --- | --- |
| Input Gain | Sends a stronger signal into the whole rack. |
| Screamer Drive | Pushes the overdrive pedal harder, for more grit. |
| Amp Drive | Pushes the amp harder, from clean into distortion. |
| Amp Bass | Adds more low end after the amp's distortion. |
| Amp Mid | Brings the amp's middle forward; below zero it scoops it out. |
| Amp Treble | Makes the amp brighter; below zero it takes the edge off. |
| Delay Mix | Makes the echoes louder against the dry signal. |
| Reverb Mix | Adds more of the room around the sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Atakan Ünsever |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Guitar, Amp, Effects, Vocals |
| Licence | [GPL-3.0-or-later](<https://github.com/Loursy/AmpForge/blob/v0.7.1/LICENSE>) |
| Parts under other terms | DPF: ISC; NeuralAmpModelerCore: MIT; Eigen: MPL-2.0; DejaVu Sans font: Bitstream-Vera |
| Version | 0.7.1, of 2026-12-19 |
| Website | [github.com/Loursy/AmpForge](<https://github.com/Loursy/AmpForge>) |
| Source | [github.com/Loursy/AmpForge](<https://github.com/Loursy/AmpForge>) |
| Formats | CLAP, VST3 |
| Its maker also has | Standalone, LV2 |
| Oldest macOS | 26.0 |
| Newer versions are looked for at | [github.com/Loursy/AmpForge](<https://github.com/Loursy/AmpForge>) |
| Looked at for what it does | A reviewer, version 0.7.1 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 6 MB |
| Package | `klang/ampforge`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- VST3 and CLAP only on a Mac besides LV2, so hosts that need Audio Units cannot use it.
- On a Mac it runs on Apple silicon only.
- Cabinet impulse responses and .nam captures are not included. You can bring your own, or fetch them from TONE3000 after signing in through your browser. The plugin then goes online for searches and downloads, and keeps your sign-in in a file in your home folder.
- Its Library tab looks through your Desktop, Documents, Downloads and Music folders for .nam files, so macOS may ask whether your music program may open them.
- An early version. There is an open report on Windows that effects do not work until they are removed and added again.
- Loading a .nam capture uses noticeably more processor.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon: `AmpForge-0.7.1-macos.zip` from [github.com/Loursy/AmpForge/releases/download/v0.7.1/AmpForge-0.7.1-macos.zip](<https://github.com/Loursy/AmpForge/releases/download/v0.7.1/AmpForge-0.7.1-macos.zip>), 5 MB<br>SHA-256 `c095a4fe795b2b425932c303ddde9559c4a8bf6c128ab700f7891ad25c495c23`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ampforge_main.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `ampforge_main.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ampforge_main.clap` | AmpForge | `com.ampforge.main` | 1.0 | By no developer (ad-hoc), its code alone |
| `ampforge_main.vst3` | AmpForge | `2046504473616c634d706d4166706d41` | 1.0 | By no developer (ad-hoc), its code alone |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

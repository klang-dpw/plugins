<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Unracked

**Six plugins that bring open source Eurorack modules into your host.**

![A wide light panel titled Physical Synth with black knobs for bow, blow, strike, geometry and brightness, two knobs ringed by rosettes on each side, and rows of jacks.](<1/media/window.webp>)

*Physical Synth puts the exciters on the left half and the resonating body on the right.*

![A tall light panel titled Granular 2 with a large density knob, time and pitch knobs, small knobs in teal, orange and red capsules, and rows of jacks.](<1/media/window-2.webp>)

*Granular 2 has Freeze and Seed buttons at the top, around the large Density knob.*

![A tall light panel titled Macro 1 with a black display showing four green letters, black knobs in two rows and jacks along the bottom.](<1/media/window-3.webp>)

*On Macro 1 the green display names the chosen shape.*

![A narrow light panel titled Resonator with large Frequency and Structure knobs, coloured lights at the top and jacks along the bottom.](<1/media/window-4.webp>)

*Resonator's large Frequency and Structure knobs sit above Brightness, Damping and Position.*

Granular textures, many coloured oscillators, struck and bowed bodies and ringing resonators, run on the original module code. Panels are laid out like the hardware, with input jacks you can drag to set a voltage.

You get six plugins. Granular 2 smears and freezes sound into clouds. Macro 1 and Macro 2 are oscillators with 47 shapes and 24 models. Physical Synth bows, blows and strikes a modelled body.

Resonator rings whatever you feed it, and comes a second time as Resonator Instrument for hosts that only play instruments from MIDI tracks. Each takes MIDI notes, with switches for which inputs they drive.

## Hear it

- **Sawtooth line**: [listen](<1/media/sawtooth-line.flac>), [the notes](<1/media/sawtooth-line.mid>). Macro 1's sawtooth shape plays a sixteenth line with accents. Set to: MIDI Gate 1.
- **Struck bells**: [listen](<1/media/struck-bells.flac>), [the notes](<1/media/struck-bells.mid>). Struck notes on a modelled body ring on and overlap. Set to: Damping 0.7, Voices 8.
- **One-finger chords**: [listen](<1/media/one-finger-chords.flac>), [the notes](<1/media/one-finger-chords.mid>). Only single keys are played, and each sounds a whole chord. Set to: Model Chords, Decay 0.7.

## Good for

- Leads and basses from many oscillator shapes
- Bells, strings and struck bodies played live
- Smearing and freezing audio into grain clouds
- Ringing resonances from whatever you feed in

## What it offers

- Six plugins: Granular 2, Macro 1 and 2, Physical Synth, Resonator and Resonator Instrument
- Built on the modules’ own open source DSP code
- Up to eight voices on the oscillators and the physical synth
- Granular buffer that loads and saves audio files
- Jacks you can set by hand or automate
- Granular delay that can follow the host tempo

## Its main controls

| Control | What it does |
| --- | --- |
| Shape | Steps through the oscillator shapes of Macro 1. |
| Model | Chooses which of the oscillator models Macro 2 plays. |
| Strike Level | Adds more of the striking exciter to Physical Synth. |
| Bow Level | Adds more bowing to the body in Physical Synth. |
| Damping | Lets the modelled body or resonator ring longer. |
| Brightness | Lets more high overtones ring out. |
| Space | Widens Physical Synth and, further up, adds reverb. |
| Dry/Wet | Moves from the input toward the granular processed sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Little Fish Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect, Instrument: Synthesizer, Physical modelling, Sound design |
| Plugins in it | Granular 2, Macro 1, Macro 2, Physical Synth, Resonator, Resonator Instrument |
| Licence | [GPL-3.0](<https://github.com/stevelittlefish/unracked-vst/blob/v1.0.4/LICENSE>) |
| Parts under other terms | Eurorack module DSP code: MIT; DPF: ISC; DejaVu fonts: Bitstream-Vera |
| Version | 1.0.4, of 2026-12-28 |
| Website | [www\.littlefishaudio.co.uk/unracked](<https://www.littlefishaudio.co.uk/unracked>) |
| Source | [github.com/stevelittlefish/unracked-vst](<https://github.com/stevelittlefish/unracked-vst>) |
| Formats | CLAP, VST3 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/stevelittlefish/unracked-vst](<https://github.com/stevelittlefish/unracked-vst>) |
| Looked at for what it does | A reviewer, version 1.0.4 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 72 MB |
| Package | `klang/unracked`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- A young project: its first version came out in December 2026.
- It comes as VST3 and CLAP, so hosts that need Audio Units cannot use it. The maker offers those apart and calls them experimental.
- The maker’s Granular 1 is left out here: it crashed on an Intel Mac in our test.
- Granular 2 and Resonator need audio to work on. Granular 2 ignores MIDI until you switch it on beside its jacks.
- Resonant and feedback settings can get loud. Start with the volume low.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Unracked-1.0.4-macOS.pkg` from [github.com/stevelittlefish/unracked-vst/releases/download/v1.0.4/Unracked-1.0.4-macOS.pkg](<https://github.com/stevelittlefish/unracked-vst/releases/download/v1.0.4/Unracked-1.0.4-macOS.pkg>), 43 MB<br>SHA-256 `ced058678df792638766b4ed25ce905e1d964f7759e9482f5b5abb78ef4bc610`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `granular2.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `granular2.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `macro1.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `macro1.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `macro2.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `macro2.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `physical.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `physical.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `resonator.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `resonator.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `resonator_instrument.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `resonator_instrument.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `granular2.clap` | Granular 2 | `audio.littlefish.granular2` | 1.0.4 | By no developer (ad-hoc) |
| `granular2.vst3` | Granular 2 | `2046504473616c63326172476873464c` | 1.0.4 | By no developer (ad-hoc) |
| `macro1.clap` | Macro 1 | `audio.littlefish.macro1` | 1.0.4 | By no developer (ad-hoc) |
| `macro1.vst3` | Macro 1 | `2046504473616c633163614d6873464c` | 1.0.4 | By no developer (ad-hoc) |
| `macro2.clap` | Macro 2 | `audio.littlefish.macro2` | 1.0.4 | By no developer (ad-hoc) |
| `macro2.vst3` | Macro 2 | `2046504473616c633263614d6873464c` | 1.0.4 | By no developer (ad-hoc) |
| `physical.clap` | Physical Synth | `audio.littlefish.physical` | 1.0.4 | By no developer (ad-hoc) |
| `physical.vst3` | Physical Synth | `2046504473616c63737968506873464c` | 1.0.4 | By no developer (ad-hoc) |
| `resonator.clap` | Resonator | `audio.littlefish.resonator` | 1.0.4 | By no developer (ad-hoc) |
| `resonator.vst3` | Resonator | `2046504473616c636e6f73526873464c` | 1.0.4 | By no developer (ad-hoc) |
| `resonator_instrument.clap` | Resonator Instrument | `audio.littlefish.resonator-instrument` | 1.0.4 | By no developer (ad-hoc) |
| `resonator_instrument.vst3` | Resonator Instrument | `2046504473616c636e4973526873464c` | 1.0.4 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

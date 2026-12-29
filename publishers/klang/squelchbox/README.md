<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# SquelchBox

**A one-voice acid bass synth with its own 16-step sequencer.**

![A silver panel with six small knobs on top, tempo and volume dials and effect switches in the middle, and a dark 16-step sequencer along the bottom with pitch sliders and step buttons.](<1/media/window.webp>)

*The six sound knobs run along the top; the 16-step sequencer fills the bottom.*

For squelching bass lines in the manner of a classic 80s silver bassline box. Write a pattern with accents and slides on 16 steps, or play it from a keyboard, and turn the filter while it runs.

The knobs are the familiar few: tuning, cutoff, resonance, envelope amount, decay and accent, with a saw or a narrow pulse behind them. Accented steps that follow closely build on each other, and slides glide from one note into the next.

The sequencer keeps four patterns with your project and can follow the song or run on its own. Distortion, a tempo delay and reverb sit on the front panel, and a pattern can be written out as a MIDI file.

## Hear it

- **Squelching saw**: [listen](<1/media/squelching-saw.flac>), [the notes](<1/media/squelching-saw.mid>). A resonant filter snaps shut on each note of the saw. Set to: Sync Internal, Cutoff 350 Hz, Resonance 85, Env Mod 80, Decay 250 ms, Accent 80.
- **Distorted square**: [listen](<1/media/distorted-square.flac>), [the notes](<1/media/distorted-square.mid>). A slower pulse-wave line, distorted and followed by delay. Set to: Sync Internal, Waveform Square, Cutoff 900 Hz, Resonance 50, Env Mod 40, Decay 600 ms, Slide 150 ms, Dist Enable On, Dist Drive 80, Delay Enable On, Delay Mix 35.

## Good for

- Squelching acid bass lines
- Writing a 16-step pattern with slides
- Turning the filter while a line runs

## What it offers

- One voice with saw or pulse wave
- Resonant four-pole ladder filter
- 16 steps with accent, slide and rest
- Four pattern memories, with swing and a randomizer
- Distortion, tempo delay and reverb
- Writes patterns out as MIDI files

## Its main controls

| Control | What it does |
| --- | --- |
| Waveform | Switches between a saw and a narrow pulse. |
| Cutoff | Opens the filter, making the bass brighter. |
| Resonance | Sharpens the filter's peak, for more squelch. |
| Env Mod | Makes each note sweep the filter further. |
| Decay | Lets each note's filter sweep take longer to close. |
| Accent | Makes accented notes stand out more. |
| Slide | Makes the glide between slid notes take longer. |
| Dist Drive | Pushes the distortion harder. |

## Facts

|  |  |
| --- | --- |
| Maker | REXIST |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Bass, Sequencer |
| Licence | [GPL-3.0](<https://github.com/Hornfisk/squelchbox/blob/v0.2.0/LICENSE>) |
| Version | 0.2.0, of 2026-04-19 |
| Website | [hornfisk.github.io/squelchbox/](<https://hornfisk.github.io/squelchbox/>) |
| Source | [github.com/Hornfisk/squelchbox](<https://github.com/Hornfisk/squelchbox>) |
| Formats | CLAP, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 10.12 |
| Newer versions are looked for at | [github.com/Hornfisk/squelchbox](<https://github.com/Hornfisk/squelchbox>) |
| Looked at for what it does | A reviewer, version 0.2.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 10 MB |
| Package | `klang/squelchbox`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- An early version (0.2.0).
- No Audio Unit: it comes as VST3 and CLAP, so hosts that load only Audio Units cannot use it.
- When notes played from a track overlap, letting go of the earlier one can cut off the later one.
- Exported MIDI files go to the hidden folder .local/share/squelchbox/exports in your home folder, and the button to open that folder does not work on a Mac.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon: `squelchbox-macos-arm64.zip` from [github.com/Hornfisk/squelchbox/releases/download/v0.2.0/squelchbox-macos-arm64.zip](<https://github.com/Hornfisk/squelchbox/releases/download/v0.2.0/squelchbox-macos-arm64.zip>), 7 MB<br>SHA-256 `d66f5762931d4f98c4e416827dec91eebdaaf40be7e0cb549c52fccd3ed274fd`
   - Intel: `squelchbox-macos-x86_64.zip` from [github.com/Hornfisk/squelchbox/releases/download/v0.2.0/squelchbox-macos-x86\_64.zip](<https://github.com/Hornfisk/squelchbox/releases/download/v0.2.0/squelchbox-macos-x86_64.zip>), 7 MB<br>SHA-256 `ac7dd88f42a8f95eb41cd499ea3c9070a176400cc0036e61e299117991025305`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `squelchbox.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `squelchbox.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `squelchbox.clap` | SquelchBox | `dev.rexist.squelchbox` | 1.0.0 | By no developer (ad-hoc) |
| `squelchbox.vst3` | SquelchBox | `537175656c6368426f78333033763031` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# gRainbow

**A grain synth that finds the pitches in your audio and plays them in tune.**

![A grey window with a rainbow between two sleeping clouds, a waveform and keyboard under it, grain and envelope graphs at the left, and macros and an LFO at the right.](<4/media/window.webp>)

*The rainbow shows grains playing; grain shape and envelopes are at the left.*

For turning any recording into a playable texture. Drop in a long, varied clip and it picks out spots that match each note, so the grains stay in tune across the keyboard.

A small neural network listens to your clip and marks up to six places for every one of the twelve notes. Grains are then played from those spots, with little need for stretching.

Shape the grains for the whole sound or note by note, then move things with envelopes, LFOs and macros.

## Hear it

- **Grain chords**: [listen](<4/media/grain-chords.flac>), [the notes](<4/media/grain-chords.mid>). Long chords made from grains of one recording.
- **Slow grains**: [listen](<4/media/slow-grains.flac>), [the notes](<4/media/slow-grains.mid>). With fewer grains a second, the texture starts to pulse. Set to: Master Grain Rate 3.

## See it

- [From loading a clip to playing its grains across the keys](<https://www.youtube.com/watch?v=F_Pc66i5C-k>), by Strange Loops Audio
- [Sounds loaded and grain settings changed while notes play](<https://www.youtube.com/watch?v=LqM1NuIxsLY>), by Elektronick Musick

## Good for

- Turning any recording into a playable texture
- Playing grains from a clip in tune
- Pads grown from your own recordings

## What it offers

- Pitch detection picks grain positions
- Up to 150 grains at once
- Settings per note and per grain source
- Three LFOs, envelopes and four macros
- Presets carry their audio with them

## Its main controls

| Control | What it does |
| --- | --- |
| Master Grain Rate | Changes how fast the grains are fired. |
| Master Grain Tilt | Tilts the shape of each grain towards its end. |
| Amp Env Decay | Makes notes take longer to fall to their sustain. |
| Amp Env Sustain | Keeps held notes louder. |

## Facts

|  |  |
| --- | --- |
| Maker | Strange Loops Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Sampler, Ambient |
| Licence | [GPL-3.0](<https://github.com/StrangeLoopsAudio/gRainbow/blob/v1.0.3/LICENSE>) |
| Parts under other terms | JUCE: GPL-3.0; Pitch detection model: Apache-2.0; ONNX Runtime: MIT; RTNeural: BSD-3-Clause; League Spartan font: OFL-1.1 |
| Version | 1.0.3, of 2024-02-01 |
| Website | [strangeloopsaudio.gumroad.com/](<https://strangeloopsaudio.gumroad.com/>) |
| Source | [github.com/StrangeLoopsAudio/gRainbow](<https://github.com/StrangeLoopsAudio/gRainbow>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/StrangeLoopsAudio/gRainbow](<https://github.com/StrangeLoopsAudio/gRainbow>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 52 MB |
| Package | `klang/grainbow`, revision 4 |

## Good to know

- Silent until you load an audio file or a preset.
- Some users report that notes above a certain point, or some samples, do not play.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `gRainbow-1.0.3-macOS.dmg` from [github.com/StrangeLoopsAudio/gRainbow/releases/download/v1.0.3/gRainbow-1.0.3-macOS.dmg](<https://github.com/StrangeLoopsAudio/gRainbow/releases/download/v1.0.3/gRainbow-1.0.3-macOS.dmg>), 27 MB<br>SHA-256 `5256157ad626ea12bad5cab0ded3ea31075428cd2dcf59ddea6e906420fc0109`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `gRainbow.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `gRainbow.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `gRainbow.component` | gRainbow | `61756d75:534c3031:534c6f6f` | 1.0.3 | Signed and notarized, team `JL55QKLQ4G` |
| `gRainbow.vst3` | gRainbow | `abcdef019182faeb534c6f6f534c3031` | 1.0.3 | Signed and notarized, team `JL55QKLQ4G` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# OCompressor

**A compressor with drive, EQ and a sidechain you can play from MIDI notes.**

![The OCompressor window with input and threshold faders, a compression curve, levels over time and gain reduction on top, and knobs, an EQ and drive below.](<2/media/window.webp>)

*At work, with the EQ and valve drive on*

For shaping dynamics and tone in one place: compress, colour with drive, adjust a three band EQ and limit the peaks. MIDI notes can drive the gain, so you get pumping without a kick track.

It began as a plugin from 2007 to 2013 and has been written anew for current formats, with its old presets. The detector listens to RMS or peaks and can lean towards the highs, and the gain can move in an exponential or straight line.

A crossover keeps the lows out of the compression, and there is stereo width, a dry signal for parallel work and a choice of limiter shapes.

## Hear it

- **Squeezed drums**: [without it](<2/media/squeezed-drums-before.flac>), [with it](<2/media/squeezed-drums.flac>). The hits are held down and the quieter details rise. Set to: Threshold -32 dB, Ratio 1:8, Attack 3 ms, Release 90 ms.
- **Driven bass**: [without it](<2/media/driven-bass-before.flac>), [with it](<2/media/driven-bass.flac>). The clean bass gains added grit. Set to: Drive After, Drive Type Crunch, Drive Amount +18 dB.

## Good for

- Drum loops that need push and grit
- Pumping pads and bass without a kick
- Bass compressed above the lows only
- Parallel compression on a drum bus

## What it offers

- Compressor with knee, range and peak or RMS detection
- MIDI notes as a sidechain
- 20 drive characters, before or after
- Three band EQ for the sound or the detector
- Crossover, stereo width and limiter
- 74 presets

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Raises the level where compression begins, so less gets compressed. |
| Ratio | Holds down what passes the threshold harder. |
| Attack | Lets more of each hit through before compression takes hold. |
| Release | Takes longer to let go after a loud moment. |
| Crossover | Keeps more of the low end out of the compression. |
| Drive Amount | Drives the chosen drive character harder. |
| Dry Gain | Blends in more of the uncompressed sound. |
| Audio / MIDI | Hands control of the gain over from audio to MIDI notes. |

## Facts

|  |  |
| --- | --- |
| Maker | Oleg Sharonov |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Dynamics, Distortion, EQ |
| Licence | [MIT](<https://github.com/agorka2000-droid/ocompressor/blob/v1.0.0/LICENSE>) |
| Copyright | Copyright (c) 2026 Oleg Sharonov |
| Parts under other terms | IBM Plex Sans Condensed: OFL-1.1 |
| Version | 1.0.0, of 2026-12-25 |
| Website | [sample.cloud/ocompressor](<https://sample.cloud/ocompressor>) |
| Source | [github.com/agorka2000-droid/ocompressor](<https://github.com/agorka2000-droid/ocompressor>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/agorka2000-droid/ocompressor](<https://github.com/agorka2000-droid/ocompressor>) |
| Looked at for what it does | A reviewer, version 1.0.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 11 MB |
| Package | `klang/ocompressor`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- The sidechain takes MIDI or the track itself, not another audio track.
- Some hosts send no notes to an Audio Unit effect, so the MIDI sidechain may need the VST3 or CLAP.
- The detector adds left and right together, so a mono track needs a threshold about 6 dB lower than a stereo one.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `OCompressor-1.0.0-macos.pkg` from [github.com/agorka2000-droid/ocompressor/releases/download/v1.0.0/OCompressor-1.0.0-macos.pkg](<https://github.com/agorka2000-droid/ocompressor/releases/download/v1.0.0/OCompressor-1.0.0-macos.pkg>), 5 MB<br>SHA-256 `a22f611baa46b0db0bdc1be2437868e93ad2125c08cbaed1e7b8154d9dd7f854`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `OCompressor.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `OCompressor.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `OCompressor.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `OCompressor.clap` | OCompressor | `com.olegsharonov.ocompressor` | 1.0.0 | By no developer (ad-hoc) |
| `OCompressor.component` | OCompressor | `61756678:4f636d70:4f6c7368` | 1.0.0 | By no developer (ad-hoc) |
| `OCompressor.vst3` | OCompressor | `ba6292e6aec259efbae0dbd0ce0cf877` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Relief Compressor

**Clean compression with a sidechain equalizer you can shape.**

![A pale green window with a transfer curve and level meters on the left, a gain reduction meter beside it, and yellow, green and grey knobs with detector buttons on the right.](<5/media/window.webp>)

*The curve and the GR meter at the left show what the compressor is doing.*

![A pale green window on its Sidechain EQ page, with a curve and blue and green knobs.](<5/media/more-1.webp>)

*The Sidechain EQ page decides what the compressor listens to.*

For everyday compression on tracks and buses. Choose how it listens, shape what it listens to with a small sidechain equalizer, and watch the curve and gain reduction as you set it.

The detector can follow peaks or average level, work in linear or decibel terms, and optionally use a mode that lowers distortion on bass. A short lookahead can be switched on.

Threshold, ratio, knee, attack and release are all there, with makeup, mix, input and output. A second page filters the sidechain so a kick does not pull everything down.

## Hear it

- **Studio drums**: [without it](<5/media/studio-drums-before.flac>), [with it](<5/media/studio-drums.flac>). The room swells up between the hits. Set to: Threshold -36 dB, Ratio 20, Attack 1 ms, Release 60 ms, Makeup 20 dB.
- **Even bass**: [without it](<5/media/even-bass-before.flac>), [with it](<5/media/even-bass.flac>). Soft and hard notes come closer together. Set to: Threshold -36 dB, Ratio 12, Attack 2 ms, Release 80 ms, Makeup 20 dB.

## Good for

- Evening out a track without added colour
- Holding a drum bus together
- Stopping a kick from pulling everything down
- Learning compression by watching the curve

## What it offers

- Peak or RMS detection
- Sidechain equalizer with listen
- Optional short lookahead
- Soft knee and dry mix
- Curve and gain reduction meters

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Raises the level where compression starts, so less gets compressed. |
| Ratio | Holds down more of what rises above the threshold. |
| Attack | Lets more of each hit through before the compressor reacts. |
| Release | Takes longer to let go after a loud moment. |
| Knee | Makes compression set in more gradually around the threshold. |
| Makeup | Raises the level after compression. |
| Mix | Brings up more of the compressed sound against the dry one. |

## Facts

|  |  |
| --- | --- |
| Maker | yg331 |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Dynamics, Mastering |
| Licence | [GPL-3.0](<https://github.com/Kiriki-liszt/Relief_Compressor/blob/v1.0.0/LICENSE>) |
| Parts under other terms | VST 3 SDK: GPL-3.0; VSTGUI: BSD-3-Clause |
| Version | 1.0.0, of 2024-10-29 |
| Source | [github.com/Kiriki-liszt/Relief\_Compressor](<https://github.com/Kiriki-liszt/Relief_Compressor>) |
| Formats | VST3 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/Kiriki-liszt/Relief\_Compressor](<https://github.com/Kiriki-liszt/Relief_Compressor>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 4 MB |
| Package | `klang/relief-compressor`, revision 5 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Mono and stereo only.
- Its lookahead adds a very short delay.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Relief.Compressor.macOS.v1.0.0.zip` from [github.com/Kiriki-liszt/Relief\_Compressor/releases/download/v1.0.0/Relief.Compressor.macOS.v1.0.0.zip](<https://github.com/Kiriki-liszt/Relief_Compressor/releases/download/v1.0.0/Relief.Compressor.macOS.v1.0.0.zip>), 3 MB<br>SHA-256 `d59cf67050f5c9223ae9140e435d969dee3febaeb7c334c29996d211a9c75eba`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Relief_Compressor.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Relief_Compressor.vst3` | Relief Compressor | `c7aa80bf71b65a2a887bcce96ce488a7` | 1.0.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Harmonic Compressor

**Seven analog-style circuits, harmonic colour and a large live curve.**

![A dark teal window with a large graph showing a bright green transfer curve. Level meters stand at both sides, and round knobs for threshold, ratio, makeup and mix run along the bottom.](<3/media/window.webp>)

*The large curve in the middle shows where compression starts and how hard it works.*

![The window four times: black and green, white and grey, dark blue and cyan, and purple and magenta.](<3/media/themes.webp>)

*Four of its colour themes.*

![The white window with four panels open over the graph: compression, harmonics, sidechain and transient.](<3/media/modules.webp>)

*Panels for harmonics, sidechain and transients open over the graph.*

For holding a mix together, or bringing up the room around a drum kit. Pick a circuit, set the compression on a large curve, and add even or odd harmonics separately from it.

Harmonic Compressor starts with the circuit. Choose between VCA, FET, opto, diode-bridge and hybrid designs, then add even harmonics for warmth or odd harmonics for density, independently of the compression.

The big transfer curve shows threshold, knee, ratio and the current level together, and a transient section restores attack that compression takes away. Whole-number steps make settings easy to recall and to repeat on the other channel.

## Hear it

- **Squeezed studio drums**: [without it](<3/media/squeezed-studio-drums-before.flac>), [with it](<3/media/squeezed-studio-drums.flac>). The room comes up between the hits, with some grit. Set to: Threshold -32, Ratio 8, Makeup Gain 8, 2nd Harmonic 30, 3rd Harmonic 30.
- **Sharper dry groove**: [without it](<3/media/sharper-dry-groove-before.flac>), [with it](<3/media/sharper-dry-groove.flac>). The start of each hit stands out more. Set to: Transient Enable On, Transient Attack 70.
- **Harmonic bass**: [without it](<3/media/harmonic-bass-before.flac>), [with it](<3/media/harmonic-bass.flac>). The bass gets denser and easier to hear. Set to: Input Gain 12, 3rd Harmonic 100, 2nd Harmonic 100.

## Good for

- Holding a mix together before mastering
- Bringing up the room around drums
- Adding harmonic colour without heavy squeezing
- Restoring attack that compression took away

## What it offers

- Seven modelled compression circuits
- Independent even and odd harmonics
- Integrated transient designer
- Peak, RMS and VU metering
- External side-chain
- Interactive transfer curve

## Its main controls

| Control | What it does |
| --- | --- |
| Algorithm | Switches between the seven compressor circuits. |
| Threshold | Raising it lets more of the sound pass uncompressed. |
| Ratio | Squeezes harder above the threshold. |
| Attack | Lets more of each hit through before squeezing. |
| Release | Takes longer to let go after a loud moment. |
| Makeup Gain | Raises the level after compression. |
| 3rd Harmonic | Adds odd harmonics for a denser sound. |
| Mix | Blends in more of the compressed sound. |

## Facts

|  |  |
| --- | --- |
| Maker | MistaMin |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Saturation, Mastering |
| Licence | [LicenseRef-MistaMin-Freeware](<https://github.com/MistaMin/HarmonicCompressor/blob/v1.6.0/LICENSE-BINARIES.txt>); its source is under MIT |
| Copyright | Copyright (c) 2025 Marcos Quirino Deida |
| Version | 1.6.0, of 2026-11-29 |
| Website | [opengrid.studio/](<https://opengrid.studio/>) |
| Manual | [github.com/MistaMin/HarmonicCompressor/releases/download/v1.6.0/HarmonicCompressor-1.6.0-User-Manual.pdf](<https://github.com/MistaMin/HarmonicCompressor/releases/download/v1.6.0/HarmonicCompressor-1.6.0-User-Manual.pdf>) |
| Source | [github.com/MistaMin/HarmonicCompressor](<https://github.com/MistaMin/HarmonicCompressor>) |
| Formats | AU, VST3 |
| Its maker also has | CLAP, AAX, LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/MistaMin/HarmonicCompressor](<https://github.com/MistaMin/HarmonicCompressor>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 8 MB |
| Package | `klang/harmonic-compressor`, revision 3 |

## Good to know

- Its source is under the MIT licence. The plugin its maker offers for download has terms of its own: it is free to use and to pass on as it is, and may not be sold.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Harmonic-Compressor-1.6.0-macos.pkg` from [github.com/MistaMin/HarmonicCompressor/releases/download/v1.6.0/Harmonic-Compressor-1.6.0-macos.pkg](<https://github.com/MistaMin/HarmonicCompressor/releases/download/v1.6.0/Harmonic-Compressor-1.6.0-macos.pkg>), 14 MB<br>SHA-256 `0e93d8422c42b8d2a03c17dd7c61738aa78faa7992685ef443907fc6aac966d6`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Harmonic Compressor.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Harmonic Compressor.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Harmonic Compressor.component` | Harmonic Compressor | `61756678:48636d70:4f704772` | 1.6.0 | Signed and notarized, team `ZQYU67JUBH` |
| `Harmonic Compressor.vst3` | Harmonic Compressor | `56535448636d706861726d6f6e696320` | 1.6.0 | Signed and notarized, team `ZQYU67JUBH` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

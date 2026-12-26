<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# CHOW Tape Model

**A physical model of a reel-to-reel machine, from hiss to hysteresis.**

![The CHOW Tape Model window at its default settings](<2/media/editor.webp>)

A research-based model of analog tape with controls for the tape, the heads and the transport, from faint colour to a machine in need of service.

CHOW Tape Model grew out of published research on tape magnetization. Drive, saturation and bias set how the tape itself responds, while speed, gap, spacing and azimuth model the machine around it.

Add wow, flutter, dropouts or the chewed sound of a damaged reel when clean is not the goal. A mix-group function keeps several instances in step across a session.

## What it offers

- Physical model of tape hysteresis
- Playback losses: speed, gap, thickness, spacing and azimuth
- Wow, flutter, degrade and chew
- Oversampling up to high quality settings
- Mix groups that link instances
- Factory presets for many machine types

## Facts

|  |  |
| --- | --- |
| Maker | chowdsp |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Saturation, Tape |
| Licence | [GPL-3.0](<https://github.com/jatinchowdhury18/AnalogTapeModel/blob/v2.11.4/LICENSE>) |
| Version | 2.11.4, of 2023-11-05 |
| Website | [chowdsp.com/products.html](<https://chowdsp.com/products.html>) |
| Manual | [chowdsp.com/manuals/ChowTapeManual.pdf](<https://chowdsp.com/manuals/ChowTapeManual.pdf>) |
| Source | [github.com/jatinchowdhury18/AnalogTapeModel](<https://github.com/jatinchowdhury18/AnalogTapeModel>) |
| Formats | AU, VST3 |
| Its maker also has | CLAP, AAX, VST2, Standalone |
| Oldest macOS | 10.9 |
| Newer versions are looked for at | [github.com/jatinchowdhury18/AnalogTapeModel](<https://github.com/jatinchowdhury18/AnalogTapeModel>) |
| Looked at for what it does | A reviewer, version 2.11.4 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 27 MB |
| Package | `klang/chow-tape-model`, revision 2 |

## Good to know

- Looks for a new version of itself, each time it opens. It can’t be turned off.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ChowTapeModel-Mac-2.11.4.dmg` from [github.com/jatinchowdhury18/AnalogTapeModel/releases/download/v2.11.4/ChowTapeModel-Mac-2.11.4.dmg](<https://github.com/jatinchowdhury18/AnalogTapeModel/releases/download/v2.11.4/ChowTapeModel-Mac-2.11.4.dmg>), 29 MB<br>SHA-256 `9b37e2b6cb6c0a839ee9c65e1a958834ca647b3edfc4bd144115c483b4d64f82`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `CHOWTapeModel.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `CHOWTapeModel.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `CHOWTapeModel.component` | CHOWTapeModel | `61756678:4a646f78:43686f77` | 2.11.4 | Signed and notarized, team `46MK76T24B` |
| `CHOWTapeModel.vst3` | CHOWTapeModel | `abcdef019182faeb43686f774a646f78` | 2.11.4 | Signed and notarized, team `46MK76T24B` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

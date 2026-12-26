<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBExpander

**An expander for pulling down bleed and noise between the notes.**

![A wide purple and teal strip with four knobs and three smaller ones at the left, a level display with a white transfer curve in the middle and five timing knobs at the right.](<2/media/window.webp>)

*The white line in the middle shows how quiet parts are lowered, over the moving level.*

For cleaning up drum microphones, vocals or anything with spill, more gently than a gate. You set how far the quiet parts drop, how soft the knee is and how quickly it moves.

The detector can listen through high and low pass filters or to an external sidechain. Up to 10 ms of lookahead keeps transients whole.

Delta lets you hear only what is being removed, and a soft clipper sits on the output. Two settings can be compared with A/B.

## Hear it

- **Studio drums**: [without it](<2/media/studio-drums-before.flac>), [with it](<2/media/studio-drums.flac>). The room drops away between the hits. Set to: Threshold -16.0, Ratio 10.0 : 1, Range -40.0 dB, Release 90.0 ms. It is not made equally loud.
- **What gets removed**: [without it](<2/media/what-gets-removed-before.flac>), [with it](<2/media/what-gets-removed.flac>). Only the sound that the expander takes away. Set to: Threshold -16.0, Ratio 10.0 : 1, Range -40.0 dB, DELTA-LISTEN 1. It is not made equally loud.

## Good for

- Lowering spill between drum hits
- Quieting noise between sung lines
- Cleanup that is gentler than a gate
- Checking what gets removed from a track

## What it offers

- Threshold, ratio, range and soft knee
- Attack, hold and release
- Filtered or external sidechain
- Lookahead up to 10 ms
- Delta listening
- Output soft clipper

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Raises the level below which the sound is pulled down. |
| Ratio | Pulls quiet parts down more steeply. |
| Range | Toward zero, limits how far quiet parts can drop. |
| Attack | Makes the expander react more slowly at the start of hits. |
| Release | Makes the expander change back more slowly. |
| Hold | Holds longer after each hit before pulling down. |
| Knee | Softens the bend around the threshold. |
| DELTA-LISTEN | Plays only what is being removed. |

## Facts

|  |  |
| --- | --- |
| Maker | Coeval |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Dynamics, Effects |
| Licence | [GPL-3.0](<https://github.com/cjitter/JCBExpander/blob/v1.0.1/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; gen\~ exported code: GPL-3.0 |
| Version | 1.0.1, of 2025-11-24 |
| Source | [github.com/cjitter/JCBExpander](<https://github.com/cjitter/JCBExpander>) |
| Formats | AU, VST3 |
| Its maker also has | AAX |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/cjitter/JCBExpander](<https://github.com/cjitter/JCBExpander>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 46 MB |
| Package | `klang/jcb-expander`, revision 2 |

## Good to know

- The greyed buttons for oversampling, dual mono, mid/side and MIDI are not built yet.
- Needs macOS 12 or later.
- Its tooltips are in Spanish or English; a button switches between them.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `JCBExpander-Installer.dmg` from [github.com/cjitter/JCBExpander/releases/download/v1.0.1/JCBExpander-Installer.dmg](<https://github.com/cjitter/JCBExpander/releases/download/v1.0.1/JCBExpander-Installer.dmg>), 33 MB<br>SHA-256 `4de58d154d68ffa150251f8739fcbfbbeb77fffa967693ab28f2a91f10c936e3`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `JCBExpander.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `JCBExpander.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `JCBExpander.component` | JCBExpander | `61756678:436f4532:436f6556` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |
| `JCBExpander.vst3` | JCBExpander | `abcdef019182faeb436f6556436f4532` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

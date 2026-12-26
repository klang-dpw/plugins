<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBExpander

**An expander for pulling down bleed and noise between the notes.**

![The JCBExpander window: a wide purple and teal strip with dynamics knobs on the left, a transfer curve and level display in the middle and timing knobs on the right.](<1/media/jcbexpander.webp>)

For cleaning up drum microphones, vocals or anything with spill, more gently than a gate. You set how far the quiet parts drop, how soft the knee is and how quickly it moves.

The detector can listen through high and low pass filters or to an external sidechain. Up to 10 ms of lookahead keeps transients whole.

Delta lets you hear only what is being removed, and a soft clipper sits on the output. Two settings can be compared with A/B.

## What it offers

- Threshold, ratio, range and soft knee
- Attack, hold and release
- Filtered or external sidechain
- Lookahead up to 10 ms
- Delta listening
- Output soft clipper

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
| Package | `klang/jcb-expander`, revision 1 |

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

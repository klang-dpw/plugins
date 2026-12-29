<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBTransient

**Shape the attack and the sustain of a sound separately.**

![A wide, low window shading from purple to blue. Round knobs sit on both sides of a central graph with a grey waveform, filter knobs sit above it and level meters stand at the edges.](<4/media/window.webp>)

*Attack and sustain controls are at the left, the graph in the middle, timing at the right.*

For making drums snap harder or ring less, and for bringing plucked parts forward or back. Attack and sustain can each be raised or lowered by up to 18 dB.

You set how sensitive it is and how its envelope moves, and a graph shows the input, the output and the change as it happens.

A filtered or external sidechain decides what it reacts to, lookahead keeps fast peaks from slipping through, and Delta lets you hear only the attack or sustain change.

## Hear it

- **Snappy dry drums**: [without it](<4/media/snappy-dry-drums-before.flac>), [with it](<4/media/snappy-dry-drums.flac>). Each hit snaps harder and rings less. Set to: Attack Gain 10, Sustain Gain -10.
- **Softened guitar**: [without it](<4/media/softened-guitar-before.flac>), [with it](<4/media/softened-guitar.flac>). The pick attacks fall back and the notes ring longer. Set to: Attack Gain -10, Sustain Gain 8.

## Good for

- Making drums snap harder
- Shortening drums that ring too long
- Pushing plucked parts back in a mix
- Bringing out the body of soft hits

## What it offers

- Attack and sustain ±18 dB
- Sensitivity and envelope controls
- Internal or external sidechain
- Lookahead up to 10 ms
- Delta listening
- Soft clipper and dry/wet

## Its main controls

| Control | What it does |
| --- | --- |
| Attack Gain | Makes the start of each hit stronger. |
| Sustain Gain | Makes the ring after each hit louder. |
| Sensitivity | Changes how readily it reacts to hits. |
| Lookahead | Lets it catch fast peaks before they slip through. |
| Soft Clip | Rounds off more of the peaks. |
| DELTA-LISTEN | Lets you hear only the change being made. |

## Facts

|  |  |
| --- | --- |
| Maker | Juan Carlos Blancas |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Dynamics, Drums |
| Licence | [GPL-3.0](<https://github.com/cjitter/JCBTransient/blob/v1.0.1/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; gen\~ exported code: GPL-3.0; json-parser: BSD-2-Clause |
| Version | 1.0.1, of 2025-11-24 |
| Source | [github.com/cjitter/JCBTransient](<https://github.com/cjitter/JCBTransient>) |
| Formats | AU, VST3 |
| Its maker also has | AAX |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/cjitter/JCBTransient](<https://github.com/cjitter/JCBTransient>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 46 MB |
| Package | `klang/jcb-transient`, revision 4 |

## Good to know

- The hover help starts in Spanish. A button at the bottom switches it to English.
- Made for stereo, with both sides always linked.
- Needs macOS 12 or later, although the maker’s page names an older version.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `JCBTransient-Installer.dmg` from [github.com/cjitter/JCBTransient/releases/download/v1.0.1/JCBTransient-Installer.dmg](<https://github.com/cjitter/JCBTransient/releases/download/v1.0.1/JCBTransient-Installer.dmg>), 33 MB<br>SHA-256 `9a742290d54ee397480bad3269a75d0da396e0dd8169668550cd12576b7b0bab`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `JCBTransient.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `JCBTransient.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `JCBTransient.component` | JCBTransient | `61756678:436f4533:436f6556` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |
| `JCBTransient.vst3` | JCBTransient | `abcdef019182faeb436f6556436f4533` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBCompressor

**A compressor that shows what it turns down, on a curve and a waveform.**

![A wide purple and teal window with round knobs on both sides, a graph with a white curve over a blue waveform in the middle and level faders at the edges.](<4/media/window.webp>)

*The middle graph draws the transfer curve over the moving waveform.*

For controlling drums, voices or a whole mix when you want to see what the compressor does. A transfer curve and waveform show how much it turns down, and when.

Besides threshold, ratio, attack, release and knee it has three ways of reading the level, up to 10 ms of lookahead and parallel mixing for keeping the punch.

The sidechain can listen to the input or another track, with high and low cuts. Delta plays only what is being removed, and an optional soft clipper catches peaks at the end.

## Hear it

- **Studio drums**: [without it](<4/media/studio-drums-before.flac>), [with it](<4/media/studio-drums.flac>). The room swells up after each hit. Set to: Threshold -36, Ratio 20 : 1, Attack 1 ms, Release 60 ms, Makeup Gain 12.
- **Steady bass**: [without it](<4/media/steady-bass-before.flac>), [with it](<4/media/steady-bass.flac>). Soft and hard notes come closer together. Set to: Threshold -34, Ratio 12 : 1, Attack 2 ms, Release 80 ms, Makeup Gain 12.

## Good for

- Evening out drums with uneven hits
- Holding a voice or bass steady
- Seeing exactly when a compressor turns down
- Parallel compression that keeps the punch

## What it offers

- Three detector modes
- External sidechain with filters
- Lookahead up to 10 ms
- Dry, wet and parallel mix
- Delta listening
- Soft clipper on the output

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Raising it leaves more of the sound uncompressed. |
| Ratio | Turns down whatever passes the threshold more strongly. |
| Attack | Lets more of each hit through before turning down. |
| Release | Makes the compressor take longer to let go. |
| Knee | Makes compression set in more gradually around the threshold. |
| Makeup Gain | Makes the compressed sound louder. |
| Dry/Wet | Changes the balance between the dry and compressed sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Juan Carlos Blancas |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Compressor, Dynamics |
| Licence | [GPL-3.0](<https://github.com/cjitter/JCBCompressor/blob/v1.0.1/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; gen\~ exported code: GPL-3.0; json-parser: BSD-2-Clause |
| Version | 1.0.1, of 2025-11-24 |
| Source | [github.com/cjitter/JCBCompressor](<https://github.com/cjitter/JCBCompressor>) |
| Formats | AU, VST3 |
| Its maker also has | AAX |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/cjitter/JCBCompressor](<https://github.com/cjitter/JCBCompressor>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 49 MB |
| Package | `klang/jcb-compressor`, revision 4 |

## Good to know

- The hover help starts in Spanish. A button at the bottom switches it to English.
- It needs macOS 12 or later, although the maker’s page says an older version will do.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `JCBCompressor-Installer.dmg` from [github.com/cjitter/JCBCompressor/releases/download/v1.0.1/JCBCompressor-Installer.dmg](<https://github.com/cjitter/JCBCompressor/releases/download/v1.0.1/JCBCompressor-Installer.dmg>), 38 MB<br>SHA-256 `bf7318b65de74fbeed25b80be5f7d1e6422851a5c798b2cec37059c30235acef`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `JCBCompressor.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `JCBCompressor.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `JCBCompressor.component` | JCBCompressor | `61756678:436f4531:436f6556` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |
| `JCBCompressor.vst3` | JCBCompressor | `abcdef019182faeb436f6556436f4531` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

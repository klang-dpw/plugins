<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Kohaku

**A compressor and limiter that adds more colour the harder it works.**

![A pink rack panel with two cream needle meters at the top, amber knobs in a compress group and a limit group below, and small levers beside round lamps.](<6/media/window.webp>)

*The Full view: gain reduction on the left meter, compressor knobs lower left, limiter beside them.*

![The same compressor in black, with amber knobs, two lit needle meters and small switches.](<6/media/maker.webp>)

*The same panel in black.*

For holding a mix, a drum bus or a voice together with some weight. The harder it works, the more colour it adds, and Drive pushes the transformers behind it without changing the level.

Compressor and limiter each have their own release, with automatic settings that let go quickly after a peak and slowly after a long loud part. A lever takes all the added colour out and leaves only the compression and limiting.

Mix blends in the uncompressed sound, and the two channels can be tied together or left free. Two sets of settings can be compared, and every step can be undone.

## Hear it

- **Studio drums**: [without it](<6/media/studio-drums-before.flac>), [with it](<6/media/studio-drums.flac>). The hits thicken and the room comes up. Set to: Comp Threshold -42 dBFS, Comp Ratio 6:1, Comp Attack Fast, Comp Recovery 100 ms, Comp Gain +12 dB, Drive +10 dB.
- **Steady voice**: [without it](<6/media/steady-voice-before.flac>), [with it](<6/media/steady-voice.flac>). Quiet words and breaths come up to the loud ones. Set to: Comp Threshold -42 dBFS, Comp Ratio 6:1, Comp Attack Fast, Comp Recovery 100 ms, Comp Gain +10 dB, Drive +6 dB.

## Good for

- Holding a drum bus together with weight
- Keeping a voice steady and forward
- Gluing a whole mix gently
- Parallel compression with the dry sound

## What it offers

- Compressor and limiter in one
- Automatic release
- Transformer and amplifier colour, or none
- Parallel mix
- Needles for reduction and level
- Compare A and B, with undo

## Its main controls

| Control | What it does |
| --- | --- |
| Comp Threshold | Raising it leaves more of the sound uncompressed. |
| Comp Ratio | Holds loud parts down more firmly. |
| Comp Recovery | Sets how long the compressor takes to let go. |
| Comp Gain | Makes the compressed sound louder. |
| Drive | Pushes the transformers harder without changing the level. |
| Limit Level | Raises the ceiling, so the limiter acts less. |
| Mix | Blends in more of the compressed sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Osamuyuu |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Limiter, Saturation, Analog |
| Licence | [AGPL-3.0](<https://github.com/Osamuyuu/kohaku/blob/v1.1.0/LICENSE>) |
| Version | 1.1.0, of 2026-12-27 |
| Website | [github.com/Osamuyuu/kohaku](<https://github.com/Osamuyuu/kohaku>) |
| Source | [github.com/Osamuyuu/kohaku](<https://github.com/Osamuyuu/kohaku>) |
| Formats | AU, VST3 |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/Osamuyuu/kohaku](<https://github.com/Osamuyuu/kohaku>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 53 MB |
| Package | `klang/kohaku`, revision 6 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It opens in a Simple view. The limiter, attack, recovery, saturation switch and A/B are only in Full.
- The labels are in English. The help line, and the explanations under the labels in the Simple view, are in Korean only.
- The limiter lets the first moments of a sudden loud sound through. Don’t use it as a last safety stop.
- With Mix at zero the sound is still coloured. Use the IN lever to hear the original.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Kohaku-mac.zip` from [github.com/Osamuyuu/kohaku/releases/download/v1.1.0/Kohaku-mac.zip](<https://github.com/Osamuyuu/kohaku/releases/download/v1.1.0/Kohaku-mac.zip>), 20 MB<br>SHA-256 `3c81afce2139af4e24f3c0b7c5e896d294f6a105ee62bf5cfcec8aea1d084626`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Kohaku.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kohaku.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Kohaku.component` | Kohaku | `61756678:4b686b31:52706c79` | 1.1.0 | By no developer (ad-hoc) |
| `Kohaku.vst3` | Kohaku | `abcdef019182faeb52706c794b686b31` | 1.1.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

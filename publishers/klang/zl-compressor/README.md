<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZL Compressor

**A transparent, visual compressor that also expands and shapes.**

![A dark display with a white wave, a pink line for the reduction, an orange curve and knobs along the bottom.](<5/media/more-1.webp>)

*At work: pink shows how much it turns down, over the curve it follows.*

![A near-black window with an orange transfer curve over faint level lines. Small icons run down the left edge and a strip of dark round knobs and buttons lies along the bottom.](<5/media/window.webp>)

*The orange curve shows the response; the main knobs run along the bottom.*

A precise dynamics processor with four compression styles, four processing directions and a live display of what it does to the signal.

ZL Compressor shows the signal, its level and the gain change on one scrolling display, so you set it by eye as well as by ear. Compress downwards, inflate upwards, expand or shape: the same controls cover all four directions.

A side-chain equalizer with eight bands decides what the detector hears, and lookahead and oversampling keep fast settings clean. It is a good first choice when you want control without colour.

## Hear it

- **Rising drum room**: [without it](<5/media/rising-drum-room-before.flac>), [with it](<5/media/rising-drum-room.flac>). The room rises after each hit. Set to: Threshold -42 dB, Ratio 10, Attack 5, Release 120.
- **Tightened kit**: [without it](<5/media/tightened-kit-before.flac>), [with it](<5/media/tightened-kit.flac>). Expanding: the quiet ringing between hits drops back. Set to: Compression Direction Expand, Threshold -34 dB, Ratio 2, Attack 1, Release 120.

## See it

- [A short tour: the curve, the meters and the side-chain equalizer](<https://www.youtube.com/watch?v=WDxXEAfy4rg>), by Luyu Liu
- [The controls changed one by one on drums and other tracks](<https://www.youtube.com/watch?v=IGMPTfiJfdw>), by 【RMC】ryo-hey's music channel

## Good for

- Controlling level without adding colour
- Seeing gain changes while you set them
- Expanding quiet parts away from loud ones
- Keeping the detector from reacting to lows

## What it offers

- Compress, inflate, expand and shape
- Four processor styles
- Eight-band side-chain equalizer
- Lookahead and up to 8x oversampling
- Optional clipper after the compressor
- Peak and RMS display in real time

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold (dB) | Moves the level where processing starts higher. |
| Ratio | Makes the processing above the threshold stronger. |
| Attack | Makes the level change set in more slowly. |
| Release | Takes longer to let go after a loud moment. |
| Compression Direction | Picks compress, inflate, expand or shape. |
| Makeup Gain | Raises the level after processing. |
| Wet | Gives more of the processed sound, less of the original. |

## Facts

|  |  |
| --- | --- |
| Maker | ZL Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Expander |
| Licence | [AGPL-3.0](<https://github.com/ZL-Audio/ZLCompressor/blob/0.6.1/LICENSE.md>) |
| Version | 0.6.1, of 2026-09-28 |
| Website | [zl-audio.github.io/plugins/zlcompressor/](<https://zl-audio.github.io/plugins/zlcompressor/>) |
| Manual | [zl-audio.github.io/plugins/zlcompressor/manual/](<https://zl-audio.github.io/plugins/zlcompressor/manual/>) |
| Source | [github.com/ZL-Audio/ZLCompressor](<https://github.com/ZL-Audio/ZLCompressor>) |
| Formats | AU, VST3 |
| Its maker also has | AAX, Standalone |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/ZL-Audio/ZLCompressor](<https://github.com/ZL-Audio/ZLCompressor>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 17 MB |
| Package | `klang/zl-compressor`, revision 5 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Apple silicon and Intel have separate downloads.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Intel: `ZL.Compressor-0.6.1-macOS-x86-64.dmg` from [github.com/ZL-Audio/ZLCompressor/releases/download/0.6.1/ZL.Compressor-0.6.1-macOS-x86-64.dmg](<https://github.com/ZL-Audio/ZLCompressor/releases/download/0.6.1/ZL.Compressor-0.6.1-macOS-x86-64.dmg>), 14 MB<br>SHA-256 `f3398bf867c30713c20a3e295a1b204b7dee725c4bd33f9705b0a52ddc6b4e8e`
   - Apple silicon: `ZL.Compressor-0.6.1-macOS-arm64.dmg` from [github.com/ZL-Audio/ZLCompressor/releases/download/0.6.1/ZL.Compressor-0.6.1-macOS-arm64.dmg](<https://github.com/ZL-Audio/ZLCompressor/releases/download/0.6.1/ZL.Compressor-0.6.1-macOS-arm64.dmg>), 13 MB<br>SHA-256 `7a38ed5a54aea2300ee430decbd261d5c6539573ff6e7d56071bc49ce3d6df0d`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZL Compressor.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZL Compressor.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZL Compressor.component` | ZL Compressor | `61756678:436f6d70:5a6c6975` | 0.6.1 | By no developer (ad-hoc) |
| `ZL Compressor.vst3` | ZL Compressor | `abcdef019182faeb5a6c6975436f6d70` | 0.6.1 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

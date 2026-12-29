<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZL Equalizer 2

**A dynamic equalizer with up to 24 bands that shows where tracks clash.**

![A dark graph with a yellow curve over a grey and purple spectrum, and a panel for the chosen band.](<6/media/more-1.webp>)

*A dynamic band at work: the green area is how far it may move.*

![A dark window filled by a frequency graph with a thick yellow curve over thinner coloured ones, four coloured dots at its peaks and dip, and a slim bar of settings on top.](<6/media/window.webp>)

*Each coloured dot is a band, and the yellow line is their combined curve.*

For shaping a mix or a track right on the curve. Double-click for a band, drag it into place, and let it move only when that range gets too loud.

ZL Equalizer 2 puts the curve first. Double-click to add a band, drag it into place, and make any band dynamic with its own threshold, attack, release and side-chain filter. Collision detection points out where two signals fight for the same range.

Under the surface it works in 64-bit floating point with filters made so that high curves keep their shape near the top of the spectrum. Choose minimum phase for everyday work, or another structure when phase matters.

## Hear it

- **Brighter kit**: [without it](<6/media/brighter-kit-before.flac>), [with it](<6/media/brighter-kit.flac>). The cymbals open up and the snare gets sharper. Set to: Band 1: high shelf at 5 kHz, +9 dB.
- **Fuller piano**: [without it](<6/media/fuller-piano-before.flac>), [with it](<6/media/fuller-piano.flac>). The left hand gains weight under the melody. Set to: Band 1: low shelf at 300 Hz, +9 dB.

## See it

- [Bands added and pulled on a guitar loop](<https://www.youtube.com/watch?v=-YFrfD6jWas>), by OneLoveProduction
- [A full tutorial in chapters, from the first band to the dynamics](<https://www.youtube.com/watch?v=VzmNqjWfE2Y>), by Luyu Liu

## Good for

- Shaping a full mix on a curve
- Taming a range only when it gets loud
- Finding where two tracks fight
- Treating the middle and sides apart

## What it offers

- Up to 24 bands, each static or dynamic
- 11 filter types and seven slopes
- Five stereo modes, including mid and side
- Six filter structures, from minimum phase to linear phase
- Side-chain filter per dynamic band
- Collision detection against another track

## Its main controls

| Control | What it does |
| --- | --- |
| Freq0 | Moves the first band higher in frequency. |
| Q0 | Makes the first band narrower. |

## Facts

|  |  |
| --- | --- |
| Maker | ZL Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Dynamic EQ |
| Licence | [AGPL-3.0](<https://github.com/ZL-Audio/ZLEqualizer/blob/1.4.2/LICENSE.md>) |
| Version | 1.4.2, of 2026-11-09 |
| Website | [zl-audio.github.io/plugins/zlequalizer2/](<https://zl-audio.github.io/plugins/zlequalizer2/>) |
| Manual | [zl-audio.github.io/plugins/zlequalizer2/manual/](<https://zl-audio.github.io/plugins/zlequalizer2/manual/>) |
| Source | [github.com/ZL-Audio/ZLEqualizer](<https://github.com/ZL-Audio/ZLEqualizer>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/ZL-Audio/ZLEqualizer](<https://github.com/ZL-Audio/ZLEqualizer>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 20 MB |
| Package | `klang/zl-equalizer-2`, revision 6 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Apple silicon and Intel have separate downloads.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Intel: `ZL.Equalizer.2-1.4.2-macOS-x86-64.dmg` from [github.com/ZL-Audio/ZLEqualizer/releases/download/1.4.2/ZL.Equalizer.2-1.4.2-macOS-x86-64.dmg](<https://github.com/ZL-Audio/ZLEqualizer/releases/download/1.4.2/ZL.Equalizer.2-1.4.2-macOS-x86-64.dmg>), 13 MB<br>SHA-256 `734eecee702bdb3d59651618393805fa9d3bbc97fe0df046b4a77090aacad25f`
   - Apple silicon: `ZL.Equalizer.2-1.4.2-macOS-arm64.dmg` from [github.com/ZL-Audio/ZLEqualizer/releases/download/1.4.2/ZL.Equalizer.2-1.4.2-macOS-arm64.dmg](<https://github.com/ZL-Audio/ZLEqualizer/releases/download/1.4.2/ZL.Equalizer.2-1.4.2-macOS-arm64.dmg>), 11 MB<br>SHA-256 `12122f35b25d3707aac19e83ee9d57a47e7257962c92e40650392bb2e1b95fff`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZL Equalizer 2.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZL Equalizer 2.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZL Equalizer 2.component` | ZL Equalizer 2 | `61756678:45717532:5a6c6975` | 1.4.2 | By no developer (ad-hoc) |
| `ZL Equalizer 2.vst3` | ZL Equalizer 2 | `abcdef019182faeb5a6c697545717532` | 1.4.2 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

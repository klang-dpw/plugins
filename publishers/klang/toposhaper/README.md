<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Toposhaper

**A distortion that bends the shape between a sound’s own peaks.**

![A cartoon laboratory with a sleeping cat on a shelf, a green blackboard with a rising curve, three flasks marked Drive, Thresh and Smooth, and an oscilloscope showing a blue wave with dots.](<2/media/window.webp>)

*Draw the bend on the blackboard; dots on the oscilloscope mark the peaks that stay put.*

For distortion that keeps the outline of a sound while its inside changes, from a gentle roundness to full ruin. You draw the bend on a blackboard and watch the result on a small oscilloscope.

It finds the high and low points of the wave, pins them where they are, and reshapes only what lies between. Threshold decides which points count, so fine detail can stay or turn into texture.

Smoothing calms the parts between the points before they are bent, and folding lets the curve turn back on itself. A few presets show the range.

## Hear it

- **Analogue line**: [without it](<2/media/analogue-line-before.flac>), [with it](<2/media/analogue-line.flac>). The tone changes while the line keeps its outline. Set to: Threshold 0.30.
- **Dry bass**: [without it](<2/media/dry-bass-before.flac>), [with it](<2/media/dry-bass.flac>). New edge grows on the bass notes. Set to: Threshold 0.05.

## Good for

- Distortion that keeps a sound's outline
- Gentle roundness on a synth line
- Turning fine detail into texture
- Ruining a loop by hand-drawn curve

## What it offers

- Curve you draw by hand
- Threshold for which peaks are kept
- Two kinds of smoothing
- Optional folding
- Oversampling up to 8 times
- Oscilloscope that marks the pinned points

## Its main controls

| Control | What it does |
| --- | --- |
| Drive | Bends the wave between its peaks more strongly. |
| Threshold | Keeps only larger peaks fixed, so less detail is preserved. |
| Smooth Mix | Calms the parts between the peaks more before bending. |
| Smooth Mode | Chooses between the two kinds of smoothing. |
| Oversampling | Raises the oversampling rate, up to 8 times. |

## Facts

|  |  |
| --- | --- |
| Maker | Ankalot |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Distortion, Sound design |
| Licence | [GPL-3.0](<https://github.com/Ankalot/Toposhaper/blob/v0.1.0/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; Caveat and Oswald fonts: OFL-1.1 |
| Version | 0.1.0, of 2026-10-19 |
| Website | [github.com/Ankalot/Toposhaper](<https://github.com/Ankalot/Toposhaper>) |
| Source | [github.com/Ankalot/Toposhaper](<https://github.com/Ankalot/Toposhaper>) |
| Formats | AU, VST3 |
| Oldest macOS | 10.11 |
| Newer versions are looked for at | [github.com/Ankalot/Toposhaper](<https://github.com/Ankalot/Toposhaper>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 24 MB |
| Package | `klang/toposhaper`, revision 2 |

## Before it is installed

- Not signed, and not checked by Apple.

## Good to know

- Adds a delay of 2048 samples, so it is better for mixing than for playing through live.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `Toposhaper-v0.1.0-macOS-AU.zip` from [github.com/Ankalot/Toposhaper/releases/download/v0.1.0/Toposhaper-v0.1.0-macOS-AU.zip](<https://github.com/Ankalot/Toposhaper/releases/download/v0.1.0/Toposhaper-v0.1.0-macOS-AU.zip>), 5 MB<br>SHA-256 `bb9aee8a3cf7c9f288c9fc5ecddd98bf1f40e73131a2fe53313d72f91fb2ecf7`
   - Apple silicon and Intel: `Toposhaper-v0.1.0-macOS-VST3.zip` from [github.com/Ankalot/Toposhaper/releases/download/v0.1.0/Toposhaper-v0.1.0-macOS-VST3.zip](<https://github.com/Ankalot/Toposhaper/releases/download/v0.1.0/Toposhaper-v0.1.0-macOS-VST3.zip>), 5 MB<br>SHA-256 `f24b32ee7156adf967873b7ba461263dfeaaaba82fa99b24542ef4b2469ab573`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Toposhaper.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Toposhaper.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Toposhaper.component` | Toposhaper | `61756678:54707368:416e6b74` | 0.1.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `Toposhaper.vst3` | Toposhaper | `abcdef019182faeb416e6b7454707368` | 0.1.0 | By no developer (ad-hoc), its code alone |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

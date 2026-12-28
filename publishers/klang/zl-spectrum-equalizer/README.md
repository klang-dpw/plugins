<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZL Spectrum Equalizer

**A dynamic equalizer that reacts frequency by frequency.**

![A dark graph with a yellow curve that follows small ripples over a grey and purple spectrum.](<5/media/more-1.webp>)

*Its bands react to the spectrum in fine detail, as the ripples on the curve show.*

![A nearly black graph with a thick orange curve over thin coloured band curves and four coloured dots, a frequency scale below and a small toolbar on top.](<5/media/window.webp>)

*Each coloured dot is a band, and the orange line is their combined curve.*

A linear-phase equalizer whose dynamic bands work inside the spectrum, taming resonances where they appear instead of turning down the whole band.

ZL Spectrum Equalizer looks like its sibling, but its dynamics run in the frequency domain. A dynamic band follows each part of the spectrum on its own, so a harsh note can be controlled while its neighbours stay untouched.

Use it on bright vocals, ringing drums and dense mixes. Resolution, smoothing and tilt decide how surgical it is and how much latency it adds.

## Hear it

- **Tamed rock mix**: [without it](<5/media/tamed-rock-mix-before.flac>), [with it](<5/media/tamed-rock-mix.flac>). The harsh upper middle steps back where it sticks out. Set to: Band 1: 3 kHz, dynamic, up to -18 dB.
- **Softer cymbals**: [without it](<5/media/softer-cymbals-before.flac>), [with it](<5/media/softer-cymbals.flac>). The bright edge of the cymbals is held back. Set to: Band 1: high shelf at 5 kHz, dynamic, up to -20 dB.

## See it

- [A quick tour of the dynamic bands and spectrum settings](<https://www.youtube.com/watch?v=qp_mmVIGBcc>), by Luyu Liu
- [A talk through the bands and their dynamics as the spectrum moves](<https://www.youtube.com/watch?v=IS0d4aVv0Q4>), by unfa🇺🇦

## Good for

- Taming harsh notes on bright vocals
- Controlling ringing on drums
- Calming resonances in a dense mix
- Precise linear-phase tone shaping

## What it offers

- Up to 24 linear-phase bands
- Per-frequency dynamics with threshold, attack and release
- Ten filter types and five stereo modes
- Selectable spectral resolution
- Side-chain smoothing and tilt

## Its main controls

| Control | What it does |
| --- | --- |
| Freq0 | Moves the first band higher in frequency. |
| Gain0 | Raises the level of the first band. |
| Q0 | Makes the first band narrower. |

## Facts

|  |  |
| --- | --- |
| Maker | ZL Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Dynamic EQ, Spectral |
| Licence | [AGPL-3.0](<https://github.com/ZL-Audio/ZLSpectrumEqualizer/blob/0.1.2/LICENSE.md>) |
| Version | 0.1.2, of 2026-11-09 |
| Website | [zl-audio.github.io/plugins/zlspeceq/](<https://zl-audio.github.io/plugins/zlspeceq/>) |
| Manual | [zl-audio.github.io/plugins/zlspeceq/manual/](<https://zl-audio.github.io/plugins/zlspeceq/manual/>) |
| Source | [github.com/ZL-Audio/ZLSpectrumEqualizer](<https://github.com/ZL-Audio/ZLSpectrumEqualizer>) |
| Formats | AU, VST3 |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/ZL-Audio/ZLSpectrumEqualizer](<https://github.com/ZL-Audio/ZLSpectrumEqualizer>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 16 MB |
| Package | `klang/zl-spectrum-equalizer`, revision 5 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Apple silicon and Intel have separate downloads.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Intel: `ZL.Spectrum.Equalizer-0.1.2-macOS-x86-64.dmg` from [github.com/ZL-Audio/ZLSpectrumEqualizer/releases/download/0.1.2/ZL.Spectrum.Equalizer-0.1.2-macOS-x86-64.dmg](<https://github.com/ZL-Audio/ZLSpectrumEqualizer/releases/download/0.1.2/ZL.Spectrum.Equalizer-0.1.2-macOS-x86-64.dmg>), 7 MB<br>SHA-256 `7a86445b239421cb4c77745494579f675cd7b4dacdf3e0a855ce864cbd1acda3`
   - Apple silicon: `ZL.Spectrum.Equalizer-0.1.2-macOS-arm64.dmg` from [github.com/ZL-Audio/ZLSpectrumEqualizer/releases/download/0.1.2/ZL.Spectrum.Equalizer-0.1.2-macOS-arm64.dmg](<https://github.com/ZL-Audio/ZLSpectrumEqualizer/releases/download/0.1.2/ZL.Spectrum.Equalizer-0.1.2-macOS-arm64.dmg>), 6 MB<br>SHA-256 `bbb1be4f72fda6242a0eb6225291eab2c2204d4286aa2891f1ecc3c1a3c6dca7`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZL Spectrum Equalizer.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZL Spectrum Equalizer.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZL Spectrum Equalizer.component` | ZL Spectrum Equalizer | `61756678:53657175:5a6c6975` | 0.1.2 | By no developer (ad-hoc) |
| `ZL Spectrum Equalizer.vst3` | ZL Spectrum Equalizer | `abcdef019182faeb5a6c697553657175` | 0.1.2 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

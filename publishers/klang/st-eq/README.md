<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ST EQ

**A 24 band equalizer with dynamic bands and linear phase when you need it.**

![The ST EQ window with a low cut, a dynamic bell and a high shelf drawn over a live spectrum, and a panel of controls for the chosen band.](<3/media/window.webp>)

*A vocal preset with a spectral band taming resonances*

For shaping anything from a single voice to a whole mix. Drag bands on a large curve over a live spectrum, and let any bell, shelf or tilt band react to the level of the music.

Bands can sit on the left, right, middle or sides, and cuts go from gentle to brickwall. A spectral mode works on each frequency inside a band, which tames resonances that come and go. Run it with zero latency, natural phase or linear phase.

You can sketch a curve, match the tone of a reference, and see where this track crowds others that also have ST plugins on them.

## Hear it

- **Rock mix**: [without it](<3/media/rock-mix-before.flac>), [with it](<3/media/rock-mix.flac>). More weight down low and more top. Set to: Band 1 Used On, Band 1 Frequency 90 Hz, Band 1 Gain +10 dB, Band 1 Q 0.7, Band 2 Used On, Band 2 Frequency 6 kHz, Band 2 Gain +10 dB, Band 2 Q 0.5. Recorded with version 0.2.9.
- **Sung voice**: [without it](<3/media/sung-voice-before.flac>), [with it](<3/media/sung-voice.flac>). Less around 300 Hz, more around 4 kHz. Set to: Band 1 Used On, Band 1 Frequency 300 Hz, Band 1 Gain -8 dB, Band 2 Used On, Band 2 Frequency 4 kHz, Band 2 Gain +7 dB, Band 2 Q 0.7. Recorded with version 0.2.9.

## Good for

- Vocals with resonances that come and go
- Cleaning up low end rumble on any track
- Mastering moves that call for linear phase
- Making room between instruments that fight

## What it offers

- Up to 24 bands with 10 shapes
- Dynamic and spectral bands with external sidechain
- Zero latency, natural phase and linear phase modes
- Stereo, left, right, mid or side per band
- EQ sketch and EQ match
- Spectrum analyser that shows clashes between tracks

## Its main controls

| Control | What it does |
| --- | --- |
| Band 1 Frequency | Moves the band higher up the spectrum. |
| Band 1 Gain | Boosts the band's part of the spectrum. |
| Band 1 Q | Makes the band narrower. |
| Band 1 Dynamic Range | Lets the band boost further as the level reacts. |
| Gain Scale | Makes every band's boost and cut stronger together. |
| Output Gain | Raises the level after the equalizer. |

## Facts

|  |  |
| --- | --- |
| Maker | Stokarski Studios |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Dynamic EQ, Mastering, Stereo |
| Licence | [AGPL-3.0](<https://github.com/davidstokarski/st-eq/blob/v0.2.10/LICENSE>) |
| Parts under other terms | ST Shell: AGPL-3.0; JUCE 9: AGPL-3.0; Inter typeface: OFL-1.1 |
| Version | 0.2.10, of 2026-12-29 |
| Website | [www\.stokarskistudios.com](<https://www.stokarskistudios.com>) |
| Source | [github.com/davidstokarski/st-eq](<https://github.com/davidstokarski/st-eq>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/davidstokarski/st-eq](<https://github.com/davidstokarski/st-eq>) |
| Looked at for what it does | A reviewer, version 0.2.9 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 40 MB |
| Package | `klang/st-eq`, revision 3 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Looks for a new version of itself, each time it opens. You can turn this off in its settings.
- An early version, 0.2.10.
- Linear phase and spectral bands add latency.
- The view of other tracks works only when the host runs the ST plugins in the same process.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ST-EQ-0.2.10-macOS.zip` from [github.com/davidstokarski/st-eq/releases/download/v0.2.10/ST-EQ-0.2.10-macOS.zip](<https://github.com/davidstokarski/st-eq/releases/download/v0.2.10/ST-EQ-0.2.10-macOS.zip>), 17 MB<br>SHA-256 `ee09688707cf5c20ce641d11d815e1f4c8924f59044a143b295d6561b88dfd79`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ST EQ.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ST EQ.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ST EQ.component` | ST EQ | `61756678:53746571:53744175` | 0.2.10 | By no developer (ad-hoc) |
| `ST EQ.vst3` | ST EQ | `abcdef019182faeb5374417553746571` | 0.2.10 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

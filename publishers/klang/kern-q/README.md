<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Kern-Q

**A clean parametric equalizer with up to 24 bands, each able to turn dynamic.**

![The Kern-Q window with a low cut, a low boost, a dynamic dip and high bands drawn over a spectrum, and a panel of knobs for the chosen band.](<2/media/window.webp>)

*A dynamic band dips in the upper mids; its own knobs lie on the card below.*

For precise tone work on single tracks and on the mix. Double-click to add a band, drag it on the curve, and make any band with gain react to the level of the music when a fixed cut is too much.

Bands come as bells, shelves, cuts, notch, band pass and tilt, with slopes up to brickwall, and can work on stereo, left, right, mid or side. It adds no latency.

Dynamic bands have a fixed or automatic threshold and can listen to the sidechain. You can hold a speaker button to hear only what one band touches, and drag to hunt for trouble.

## Hear it

- **Brighter drums**: [without it](<2/media/brighter-drums-before.flac>), [with it](<2/media/brighter-drums.flac>). The cymbals and snare come forward. Set to: Band 1 Used On, Band 1 Frequency 5 kHz, Band 1 Gain 9 dB, Band 1 Q 0.5.
- **Ducking band**: [without it](<2/media/ducking-band-before.flac>), [with it](<2/media/ducking-band.flac>). The voice's upper range is held back on louder notes. Set to: Band 1 Used On, Band 1 Frequency 2 kHz, Band 1 Q 0.5, Band 1 Dynamics On, Band 1 Dynamic Range -18 dB.

## Good for

- Harsh spots that only jump out now and then
- Cuts and boosts on any track in a mix
- Gentle mid and side moves on a master
- Hunting down a ringing frequency by ear

## What it offers

- Up to 24 bands with slopes from 6 dB per octave to brickwall
- Dynamic bands with automatic threshold and sidechain
- Stereo, left, right, mid or side per band
- Zero latency
- Band listening and spectrum analyser
- Gain scale and auto gain

## Its main controls

| Control | What it does |
| --- | --- |
| Band 1 Frequency | Moves the first band higher up the spectrum. |
| Band 1 Gain | Boosts the range around the first band. |
| Band 1 Q | Narrows the first band. |
| Gain Scale | Makes every band's boost or cut stronger. |
| Output | Raises the level after the equalizer. |

## Facts

|  |  |
| --- | --- |
| Maker | Kernlab |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Dynamic EQ, Mastering |
| Licence | [AGPL-3.0](<https://github.com/Zhekich123/Kern-Q/blob/v1.0.3/LICENSE>) |
| Version | 1.0.3, of 2026-12-28 |
| Source | [github.com/Zhekich123/Kern-Q](<https://github.com/Zhekich123/Kern-Q>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Zhekich123/Kern-Q](<https://github.com/Zhekich123/Kern-Q>) |
| Looked at for what it does | A reviewer, version 1.0.3 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 29 MB |
| Package | `klang/kern-q`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It has no preset list of its own. Save settings with your host’s presets.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Kern-Q-1.0.3-macOS.zip` from [github.com/Zhekich123/Kern-Q/releases/download/v1.0.3/Kern-Q-1.0.3-macOS.zip](<https://github.com/Zhekich123/Kern-Q/releases/download/v1.0.3/Kern-Q-1.0.3-macOS.zip>), 12 MB<br>SHA-256 `8d3629c60ac9109beb6e9af0f2212bac3a6e58466c129254ec50c142a2164d1a`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Kern-Q.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kern-Q.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kern-Q.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Kern-Q.clap` | Kern-Q | `com.kernlab.kernq` | 1.0.3 | By no developer (ad-hoc) |
| `Kern-Q.component` | Kern-Q | `61756678:4b726e71:41636c6e` | 1.0.3 | By no developer (ad-hoc) |
| `Kern-Q.vst3` | Kern-Q | `abcdef019182faeb41636c6e4b726e71` | 1.0.3 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

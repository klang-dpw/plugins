<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Relief EQ

**A clear five band EQ with a spectrum behind the curve, for everyday mixing.**

![A light panel with a graph of a black EQ curve over a blue spectrum on the left and five colour coded columns of round knobs on the right.](<1/media/window.webp>)

*The black curve shows the EQ over the live spectrum; each coloured column is one band.*

For the ordinary work of a mix, from trimming low rumble on one track to shaping the master. Five bands with large, colour coded knobs sit beside a graph that shows the curve over a live spectrum.

Each band can be a bell, a gentle or steeper shelf, or a low or high pass with slopes from 6 to 24 dB per octave, and can be switched off on its own. The values are written on the knobs.

At 44.1 and 48 kHz it works at twice the rate, so curves near the top keep their shape, at the cost of a very short delay. Shelves are gentle by default, which keeps broad boosts smooth.

## Hear it

- **Studio drums**: [without it](<1/media/studio-drums-before.flac>), [with it](<1/media/studio-drums.flac>). A high shelf lifts the top: cymbals and attacks come forward. Set to: Band5 Type High Shelf, Band5 Hz 5000, Band5 dB 8.
- **Metal riff**: [without it](<1/media/metal-riff-before.flac>), [with it](<1/media/metal-riff.flac>). A wide cut scoops the middle out of the guitar. Set to: Band3 Hz 700, Band3 Q 0.7, Band3 dB -10.

## See it

- [Bands are moved while the curve and spectrum follow](<https://www.youtube.com/watch?v=MLztYepcxMI>), by FREE PLUGINS FREE

## Good for

- Trimming low rumble from a single track
- Broad, smooth boosts on a master
- Cutting a crowded range while watching the spectrum

## What it offers

- Five bands, each with a choice of seven types
- Low and high pass from 6 to 24 dB per octave
- Spectrum analyser behind the curve
- 64-bit processing
- Output level and an in switch
- Resizable window

## Its main controls

| Control | What it does |
| --- | --- |
| Band1\_Type | Chooses the band's shape: bell, shelf, low pass or high pass. |
| Band1\_Hz | Moves the first band higher up in frequency. |
| Band1\_Order | Makes a low or high pass on this band cut more steeply. |
| Band3\_Hz | Moves the third band higher up in frequency. |
| Band3\_dB | Boosts the third band's range more; below zero it cuts. |
| Band3\_Q | Narrows the third band's bell to a tighter range. |
| Level | Raises the output level. |

## Facts

|  |  |
| --- | --- |
| Maker | yg331 |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Mastering |
| Licence | [GPL-3.0](<https://github.com/Kiriki-liszt/Relief_EQ/blob/v1.1.7/LICENSE>) |
| Parts under other terms | PFFFT: BSD-3-Clause; VSTGUI: BSD-3-Clause |
| Version | 1.1.7, of 2024-12-03 |
| Source | [github.com/Kiriki-liszt/Relief\_EQ](<https://github.com/Kiriki-liszt/Relief_EQ>) |
| Formats | VST3 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/Kiriki-liszt/Relief\_EQ](<https://github.com/Kiriki-liszt/Relief_EQ>) |
| Looked at for what it does | A reviewer, version 1.1.7 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 4 MB |
| Package | `klang/relief-eq`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Offered here as VST3 only, so hosts that need Audio Units cannot use it. The maker’s Audio Unit is not signed, and Apple silicon Macs refuse to load it.
- Adds 17 samples of delay at 44.1 and 48 kHz.
- The maker has tried the Mac version on Intel only, though it is built for Apple silicon too.
- One user reports that in Reason a device reset scrambles the settings and the spectrum does not show.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Relief.EQ.macOS.v1.1.7.0.zip` from [github.com/Kiriki-liszt/Relief\_EQ/releases/download/v1.1.7/Relief.EQ.macOS.v1.1.7.0.zip](<https://github.com/Kiriki-liszt/Relief_EQ/releases/download/v1.1.7/Relief.EQ.macOS.v1.1.7.0.zip>), 3 MB<br>SHA-256 `5b9d8adae1e6435b4d401ef03edc391e5fa4356d337edc85ba66fa24127995c6`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Relief_EQ.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Relief_EQ.vst3` | Relief EQ | `eb8ea8e4adf058f5a94a0c179dfe6c8d` | 1.1.7.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

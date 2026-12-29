<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Plasma

**Lopsided distortion with filters in between, for loud and nasty sounds.**

![A slate grey window with a large scope showing two squared-off waveforms, gain knobs at both sides and six columns of green-ringed knobs for distortion and filters below.](<1/media/window.webp>)

*The scope shows the squared-off output; the two distortion columns flank the filters.*

![The slate grey window with the drive knobs turned down, the scope showing two thin uneven waveforms, and an update button at the top left.](<1/media/window-2.webp>)

*With both drives low, the scope shows a small, unclipped waveform.*

For kicks, basses and leads that should sound aggressive. Two distortion stages sit around a set of resonant filters, so you shape the dirt before and after you make it.

Each stage has its own type, drive and symmetry, and symmetry is what tips the distortion to one side for a rougher tone. A control called girth adds more bite in the treble.

Between them are a highpass, a peak, a pair of peaks you can spread apart and a lowpass, each with adjustable resonance. A scope shows the waveform you end up with, and the colours of the window can be changed. The maker had hard dance styles in mind.

## Hear it

- **Nasty drums**: [without it](<1/media/nasty-drums-before.flac>), [with it](<1/media/nasty-drums.flac>). The drums turn into hard, loud distortion. Set to: Drive 7, Girth 0.5, Late Drive 4.
- **Peaked synth bass**: [without it](<1/media/peaked-synth-bass-before.flac>), [with it](<1/media/peaked-synth-bass.flac>). Two boosted peaks change the colour of the distorted bass. Set to: Drive 4, Dual Peak Freq 900, Dual Peak Gain 24, Dual Peak Width 50, Lowpass Freq 6000, Late Distortion Type Saturate, Late Drive 5.

## See it

- [The distortion and filter knobs are turned while the display changes](<https://www.youtube.com/watch?v=iqOi_6MXIi0>), by Elektronick Musick

## Good for

- Kicks that should hit loud and nasty
- Aggressive bass lines for hard dance
- Leads that need to cut through harshly

## What it offers

- Two distortion stages with 12 types to choose from
- Symmetry and girth controls on each stage
- Highpass, single peak, dual peak and lowpass filters
- Oscilloscope for the output
- Dry/wet mix
- Scalable window with adjustable colours

## Its main controls

| Control | What it does |
| --- | --- |
| Drive | Distorts harder in the first stage. |
| Bias | Moving it off centre tips the first distortion to one side. |
| Girth | Adds more bite in the treble at the first stage. |
| Dual Peak Gain | Boosts the pair of peaks between the two distortions. |
| Dual Peak Width | Spreads the two peaks further apart. |
| Lowpass Freq | Lets more treble through the lowpass filter. |
| Late Drive | Distorts harder in the second stage. |
| Mix | Blends in more of the distorted signal. |

## Facts

|  |  |
| --- | --- |
| Maker | Dimethoxy |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Distortion, Filter, Sound design |
| Licence | [GPL-3.0](<https://github.com/Dimethoxy/Plasma/blob/v1.2.1/LICENSE>) |
| Parts under other terms | Poppins: OFL-1.1; Sedgwick Ave Display: OFL-1.1 |
| Version | 1.2.1, of 2024-12-01 |
| Website | [dimethoxy.com](<https://dimethoxy.com>) |
| Source | [github.com/Dimethoxy/Plasma](<https://github.com/Dimethoxy/Plasma>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/Dimethoxy/Plasma](<https://github.com/Dimethoxy/Plasma>) |
| Looked at for what it does | A reviewer, version 1.2.1 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 19 MB |
| Package | `klang/plasma`, revision 1 |

## Good to know

- Looks for a new version of itself, each time it opens. It can’t be turned off.
- Distortion this strong gets loud quickly, so start with the output turned down.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `plasma-v1.2.1-macos.pkg` from [github.com/Dimethoxy/Plasma/releases/download/v1.2.1/plasma-v1.2.1-macos.pkg](<https://github.com/Dimethoxy/Plasma/releases/download/v1.2.1/plasma-v1.2.1-macos.pkg>), 11 MB<br>SHA-256 `245b217f02e92536ac3b595cd92065068ebb4901a1cdac2628b3f6d0e9ad55ee`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Plasma.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Plasma.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Plasma.component` | Plasma | `61756678:516d6638:446d7478` | 1.2.1 | Signed and notarized, team `8CGSNT2H4G` |
| `Plasma.vst3` | Plasma | `abcdef019182faeb446d7478516d6638` | 1.2.1 | Signed and notarized, team `8CGSNT2H4G` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

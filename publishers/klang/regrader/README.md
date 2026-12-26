<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Regrader

**A delay whose repeats fall apart in a different way each time.**

![A green on black window in the style of an old terminal, with five boxes of sliders for echoes, bit crushing, rate, filter and wobble, and a short note at the lower right.](<2/media/window.webp>)

*Each box of sliders is one kind of damage done to the echoes.*

A degenerating delay: every repeat can lose resolution, drift in rate, pass a moving filter and wobble, until little of the original is left.

Regrader gives echoes a fate. Reduce bit depth and sample rate as repeats continue, sweep a filter across them or let a flanger pull them out of tune. The green terminal interface says what to expect.

Sync it to the beat and automate the damage. It is most useful on the sounds you already thought were finished.

## Hear it

- **Crumbling drums**: [without it](<2/media/crumbling-drums-before.flac>), [with it](<2/media/crumbling-drums.flac>). The repeats turn grainy behind the clean hits. Set to: Delay feedback 0.60 0 - 1, Bit resolution 0.25 0 - 16, Decimator resolution 0.30 1 - 32, Decimator rate 0.40 %.
- **Wobbling synth**: [without it](<2/media/wobbling-synth-before.flac>), [with it](<2/media/wobbling-synth.flac>). The echoes sweep and warble while the line plays. Set to: Delay feedback 0.60 0 - 1, Flanger LFO rate 1.50 Hz, Flanger width 0.70 %, Flanger feedback 0.60 %, Filter LFO rate 1.00 Hz.

## Good for

- Echoes that decay into digital grit
- Wrecking a part that sounded finished
- Automating damage in time with the beat

## What it offers

- Host-synced or free delay
- Bit-depth and sample-rate reduction per repeat
- Filter with its own oscillator
- Flanger-style wobble
- Effects placed before or after the feedback mix

## Its main controls

| Control | What it does |
| --- | --- |
| Delay time | Makes the gap between repeats longer. |
| Delay feedback | Makes the echoes repeat more times. |
| Delay mix | Makes the echoes louder against the dry sound. |
| Bit resolution | Keeps more bits; turn it down for grittier repeats. |
| Filter cutoff | Raises the point where the filter starts to work. |
| Flanger width | Widens the flanger's sweep. |

## Facts

|  |  |
| --- | --- |
| Maker | igorski.nl |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Delay, Lo-fi |
| Licence | [MIT](<https://github.com/igorski/regrader/blob/1.0.5/LICENSE>) |
| Copyright | Copyright (c) 2018 Igor Zinken |
| Version | 1.0.5, of 2025-05-08 |
| Website | [www\.igorski.nl/download/regrader](<https://www.igorski.nl/download/regrader>) |
| Source | [github.com/igorski/regrader](<https://github.com/igorski/regrader>) |
| Formats | VST3 |
| Its maker also has | AUv3, VST2, Standalone |
| Oldest macOS | 10.10 |
| Newer versions are looked for at | [github.com/igorski/regrader](<https://github.com/igorski/regrader>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 16 MB |
| Package | `klang/regrader`, revision 2 |

## Good to know

- The Audio Unit is published only inside an AUv3 app, which the catalog does not install.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `regrader.1.0.5_macos.zip` from [github.com/igorski/regrader/releases/download/1.0.5/regrader.1.0.5\_macos.zip](<https://github.com/igorski/regrader/releases/download/1.0.5/regrader.1.0.5_macos.zip>), 10 MB<br>SHA-256 `d3b77b466f270888fb866e67c86fafcdfafc9ff781420ca9ab77da7c7987f356`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `regrader.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `regrader.vst3` | Regrader | `9a615ad3fff74b54a6afdde5d9995465` | 1.0.5 | Signed and notarized, team `4Q8VT5GKVT` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

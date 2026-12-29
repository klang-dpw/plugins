<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Sky Blue EQ4

**A broad tone shaping EQ with a high shelf for air, up to 40 kHz.**

![A sky blue strip with coloured round knobs for sub, 40, 160 and 650 Hz and 2.5 kHz, a selector marked Sky High, a yellow Sky Gain knob and a small white attenuator.](<1/media/window.webp>)

*Five coloured band knobs run across, with the high shelf selector, its gain and the attenuator at right.*

For quick, wide moves on a vocal, a bus or a whole mix. Six fixed bands go up or down, and a separate high shelf lifts the top from a corner you choose between 2.5 and 40 kHz.

There are knobs for the sub, 40, 160 and 650 Hz and 2.5 kHz, each with five steps either way, plus the high shelf with its own gain and an attenuator for the level.

The bands run side by side, not one after another, so neighbouring moves add up more gently. Boosting a band does not lift the level of everything else. At normal sample rates it works at four times the rate, which keeps the top curves in shape.

## Hear it

- **Airy vocal**: [without it](<1/media/airy-vocal-before.flac>), [with it](<1/media/airy-vocal.flac>). The top of the voice is lifted by the high shelf. Set to: Sky Freq 10k, Sky 8.
- **Heavier drums**: [without it](<1/media/heavier-drums-before.flac>), [with it](<1/media/heavier-drums.flac>). More weight at the bottom and less in the middle. Set to: Sub +4, 40 +5, 160 +3, 650 -5.

## See it

- [The knobs are turned over a playing mix](<https://www.youtube.com/watch?v=KsEjVUBmAZU>), by Elektronick Musick

## Good for

- A dull vocal that needs air
- Adding weight under a drum bus
- Broad tone moves across a whole mix

## What it offers

- Five fixed bands from the sub to 2.5 kHz
- High shelf with corners from 2.5 to 40 kHz
- Parallel band layout
- Output attenuator and an in switch
- Oversampled at 44.1 to 96 kHz
- Resizable window

## Its main controls

| Control | What it does |
| --- | --- |
| Sub | Raises the lowest band of the sound. |
| 160 | Raises the band around 160 Hz. |
| 650 | Raises the middle band around 650 Hz. |
| 2k5 | Raises the band from around 2.5 kHz. |
| Sky Freq | Moves the corner of the high shelf higher. |
| Sky | Lifts more of the top end above the chosen corner. |
| InputAtten | Raises the level, from minus ten up towards no attenuation. |

## Facts

|  |  |
| --- | --- |
| Maker | yg331 |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Mastering |
| Licence | [GPL-3.0](<https://github.com/Kiriki-liszt/Sky_Blue_EQ4/blob/v1.1.0.1/LICENSE>) |
| Parts under other terms | SIMDe: MIT; VSTGUI: BSD-3-Clause |
| Version | 1.1.0.1, of 2024-01-05 |
| Source | [github.com/Kiriki-liszt/Sky\_Blue\_EQ4](<https://github.com/Kiriki-liszt/Sky_Blue_EQ4>) |
| Formats | AU |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/Kiriki-liszt/Sky\_Blue\_EQ4](<https://github.com/Kiriki-liszt/Sky_Blue_EQ4>) |
| Looked at for what it does | A reviewer, version 1.1.0.1 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 11 MB |
| Package | `klang/sky-blue-eq4`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Offered here as an Audio Unit only. The maker’s VST3 is left out: it crashed on an Apple silicon Mac in our test.
- The maker has tried the Mac version on Intel only, not on Apple silicon.
- Adds 24 samples of delay at 44.1 and 48 kHz, and 12 at 88.2 and 96 kHz.
- One person reports processor spikes in Reaper on an older Mac.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Mac_v1.1.0.1.zip` from [github.com/Kiriki-liszt/Sky\_Blue\_EQ4/releases/download/v1.1.0.1/Mac\_v1.1.0.1.zip](<https://github.com/Kiriki-liszt/Sky_Blue_EQ4/releases/download/v1.1.0.1/Mac_v1.1.0.1.zip>), 16 MB<br>SHA-256 `0face3fe3e54c3eba8e745426ab5812075ef4b1a40c68c5b829c0b5f8598e2b8`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Sky_Blue_EQ4.component` to `~/Library/Audio/Plug-Ins/Components/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Sky_Blue_EQ4.component` | Sky\_Blue\_EQ4 | `61756678:79534234:59673331` | 1.0 | By no developer (ad-hoc), its code alone |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

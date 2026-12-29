<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# InstaWidth

**Stereo width in three bands, with the low end kept in mono.**

![A dark blue window with a round stereo scope drawn in green at the left, orange and blue knobs in framed sections to its right, and green and yellow correlation bars along the bottom.](<3/media/window.webp>)

*The scope shows the stereo spread; the bars at the bottom show correlation per band.*

For widening or narrowing a mix or a bus without losing the centre. Each of three bands gets its own width, and a scope and correlation meter show what happens in mono.

It works on the difference between left and right, so the middle stays as it was. A low cut on that difference holds kick and bass in the centre, and a de-esser tames sharp sounds at the sides.

Choose minimum phase for no added delay, or linear phase with a choice of precision. A tilt control leans the sides darker or brighter, and an automatic guard can rein in width that would cancel in mono.

## Hear it

- **Widened brass**: [without it](<3/media/widened-brass-before.flac>), [with it](<3/media/widened-brass.flac>). The orchestra spreads out to both sides. Set to: Low Width 150%, Mid Width 200%, High Width 200%, Monomaker Off.
- **Club mix, folded**: [without it](<3/media/club-mix-folded-before.flac>), [with it](<3/media/club-mix-folded.flac>). Everything at the sides moves into the middle. Set to: Low Width 0%, Mid Width 0%, High Width 0%.

## Good for

- Widening a mix without losing its centre
- Narrowing a bus that spreads too far
- Keeping kick and bass in the middle
- Checking how width holds up in mono

## What it offers

- Width in three bands
- Mono low end
- Side de-esser and tilt
- Minimum or linear phase
- Scope and correlation meter
- Automatic mono guard

## Its main controls

| Control | What it does |
| --- | --- |
| Low Width | Widens the low band. |
| Mid Width | Widens the middle band. |
| High Width | Widens the high band. |
| Mono Below | Keeps the sides centred up to a higher frequency. |
| Side Tilt | Leans the sides brighter. |
| De-ess Range | Lets the de-esser cut sharp side sounds further. |

## Facts

|  |  |
| --- | --- |
| Maker | Ariel Hartung |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Stereo, Mastering, Metering |
| Licence | [GPL-3.0](<https://github.com/hariel1985/InstaWidth/blob/v1.0.0/LICENSE>) |
| Parts under other terms | Rajdhani font: OFL-1.1 |
| Version | 1.0.0, of 2026-05-17 |
| Source | [github.com/hariel1985/InstaWidth](<https://github.com/hariel1985/InstaWidth>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/hariel1985/InstaWidth](<https://github.com/hariel1985/InstaWidth>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 48 MB |
| Package | `klang/instawidth`, revision 3 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Linear phase adds delay, from about 6 ms to over 100 ms at the higher settings.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `InstaWidth-AU-macOS.zip` from [github.com/hariel1985/InstaWidth/releases/download/v1.0.0/InstaWidth-AU-macOS.zip](<https://github.com/hariel1985/InstaWidth/releases/download/v1.0.0/InstaWidth-AU-macOS.zip>), 9 MB<br>SHA-256 `aea53ae37151b0afd0a9a978536413fa095e4f30806274c037cd07d1ab585a36`
   - Apple silicon and Intel: `InstaWidth-VST3-macOS.zip` from [github.com/hariel1985/InstaWidth/releases/download/v1.0.0/InstaWidth-VST3-macOS.zip](<https://github.com/hariel1985/InstaWidth/releases/download/v1.0.0/InstaWidth-VST3-macOS.zip>), 9 MB<br>SHA-256 `8db7a5632b6c45eb4a13cc3fcbbdedabd88efd3993688af2daa26075e861cd7d`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `InstaWidth.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `InstaWidth.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `InstaWidth.component` | InstaWidth | `61756678:49776964:496e7374` | 1.0.0 | By no developer (ad-hoc) |
| `InstaWidth.vst3` | InstaWidth | `abcdef019182faeb496e737449776964` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Overglint

**A stereo enhancer that lifts quiet detail and adds colour band by band.**

![A dark window with two columns, one teal and one orange, each with sliders for four bands, signal paths between them and four knobs below.](<2/media/window.webp>)

*Lift on the left, saturation on the right*

Brings up quiet detail, adds saturation that reacts to level and adds upper harmonics. All three are mixed in beside the dry sound, with no added delay.

Four bands run from the lows to the air. On the left you lift what is quiet, on the right you add saturation, and the middle of each row shows which of the two you are hearing and in what order.

Three knobs set how much of each comes through, and a fourth sets the output. Left and right are detected on their own.

## Hear it

- **Solo voice**: [without it](<2/media/solo-voice-before.flac>), [with it](<2/media/solo-voice.flac>). Added harmonics sit on top of the voice. Set to: Exciter 110.
- **Coloured drums**: [without it](<2/media/coloured-drums-before.flac>), [with it](<2/media/coloured-drums.flac>). Saturation is added to the kit as it hits. Set to: Dyno amount 90, Dyno master threshold -40.

## Good for

- A dull vocal that needs air and presence
- An acoustic guitar where the small details get lost
- A drum bus that needs more bite

## What it offers

- Upward compression in four bands
- Level dependent saturation in the same bands
- Exciter that adds 2nd, 3rd and 4th harmonics
- Saturation before, after or beside the lift
- No added latency

## Its main controls

| Control | What it does |
| --- | --- |
| Exciter | Adds more 2nd, 3rd and 4th harmonics. |
| Dyno amount | Brings in more of the level-dependent saturation. |
| Mix | Brings in more of the lift and exciter. |
| Output | Raises the output level. |

## Facts

|  |  |
| --- | --- |
| Maker | Plugarikehitys |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Dynamics, Saturation, Compressor |
| Licence | [GPL-3.0](<https://github.com/awkinnunen/Overglint/blob/v1.2.1-ui.2/COPYING>) |
| Parts under other terms | Fira Sans and Fira Mono (drawn into the artwork): OFL-1.1 |
| Version | 1.2.1-ui.2, of 2026-12-21 |
| Source | [github.com/awkinnunen/Overglint](<https://github.com/awkinnunen/Overglint>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/awkinnunen/Overglint](<https://github.com/awkinnunen/Overglint>) |
| Looked at for what it does | A reviewer, version 1.2.1-ui.2 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 3 MB |
| Package | `klang/overglint`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Its maker calls it an experimental project with limited testing. Start with your monitors turned down.
- Strong exciter settings can push the output above full scale.
- The Audio Unit works on stereo channels.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `Overglint-1.2.1-macOS-AU.zip` from [github.com/awkinnunen/Overglint/releases/download/v1.2.1-ui.2/Overglint-1.2.1-macOS-AU.zip](<https://github.com/awkinnunen/Overglint/releases/download/v1.2.1-ui.2/Overglint-1.2.1-macOS-AU.zip>), 5 MB<br>SHA-256 `6ac751b5a001fdc67c9e7e654d4dc852e7a6bba7be6c59fd061e2253138fc28b`
   - Apple silicon and Intel: `Overglint-1.2.1-macOS-VST3.zip` from [github.com/awkinnunen/Overglint/releases/download/v1.2.1-ui.2/Overglint-1.2.1-macOS-VST3.zip](<https://github.com/awkinnunen/Overglint/releases/download/v1.2.1-ui.2/Overglint-1.2.1-macOS-VST3.zip>), 5 MB<br>SHA-256 `5ce3ad53f1b0057315765bc3c19bf0528781370066a00e5b44771246f10c4f3b`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Overglint.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Overglint.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Overglint.component` | Overglint | `61756678:41737472:506c6772` | 1.2.1 | By no developer (ad-hoc) |
| `Overglint.vst3` | Overglint | `2046504473616c637274734172676c50` | 1.2.1 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

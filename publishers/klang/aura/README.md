<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# AURA

**An equaliser that learns a reference sound and shapes yours toward it.**

![A dark window with a large spectrum graph in blue-grey lines, a row below for learning the current and reference sounds and matching, and sliders for phase, amount, smoothing and link along the bottom.](<2/media/window.webp>)

*Learn your sound and the reference in the middle row, then press Match.*

For bringing a take or a mix closer in tone to one you like. Let it listen to your track, then to the reference, and it draws the curve between them.

You decide how much of that curve to use, how smooth it is and between which pitches it works. It can keep updating from the last few seconds while you play.

Minimum phase adds no delay, linear phase keeps the timing of the waves intact, and the result can be saved as an impulse response.

## Good for

- A mix that should sit closer to a reference
- Takes recorded on different days that don’t match
- Saving a tone match as an impulse response

## What it offers

- Learns from your track or a file
- Adjustable amount and smoothing
- Limit the match to a band
- Running update
- Minimum or linear phase
- Exports the curve as a WAV

## Its main controls

| Control | What it does |
| --- | --- |
| Amount | Applies more of the learned curve to your sound. |
| Smoothing | Rounds off the fine detail in the correction curve. |
| Low Freq | Raises the lowest pitch that the match reaches. |
| High Freq | Raises the highest pitch that the match reaches. |
| Phase | Chooses no added delay, or keeping the timing of waves intact. |
| Running | Keeps updating the match from the last few seconds you played. |
| Output | Makes the result louder or quieter. |

## Facts

|  |  |
| --- | --- |
| Maker | Céline Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: EQ, Mastering |
| Licence | [AGPL-3.0](<https://github.com/Celine-audio/AURA/blob/v2.0.0/LICENSE>) |
| Parts under other terms | JUCE: AGPL-3.0; Jura, JetBrains Mono and Nico Moji fonts: OFL-1.1; Font Awesome Free icons: CC-BY-4.0 |
| Version | 2.0.0, of 2026-12-16 |
| Website | [celine-audio.github.io/CelineWebsite/](<https://celine-audio.github.io/CelineWebsite/>) |
| Source | [github.com/Celine-audio/AURA](<https://github.com/Celine-audio/AURA>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Celine-audio/AURA](<https://github.com/Celine-audio/AURA>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 60 MB |
| Package | `klang/aura`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Linear phase adds delay.
- On first opening it asks whether to look for new versions online. It stays off unless you say yes.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `AURA-2.0.0-macOS.zip` from [github.com/Celine-audio/AURA/releases/download/v2.0.0/AURA-2.0.0-macOS.zip](<https://github.com/Celine-audio/AURA/releases/download/v2.0.0/AURA-2.0.0-macOS.zip>), 32 MB<br>SHA-256 `d86503958f165858cd658df12da5b39d1e640596df04cc158bbd456f4aff4f2f`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `AURA.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `AURA.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `AURA.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `AURA.clap` | AURA | `com.celineaudio.aura` | 2.0.0 | By no developer (ad-hoc) |
| `AURA.component` | AURA | `61756678:43454e32:43656c69` | 2.0.0 | By no developer (ad-hoc) |
| `AURA.vst3` | AURA | `abcdef019182faeb43656c6943454e32` | 2.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

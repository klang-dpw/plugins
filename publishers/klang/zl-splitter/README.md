<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZL Splitter

**Split one track into two parts you can process separately.**

![A dark display with an orange wave of sharp hits inside a larger blue wave.](<3/media/more-1.webp>)

*Split into hits, in orange, and what rings on, in blue.*

![A very dark window with an empty frequency grid and a row of small icons and view names along the top.](<3/media/window.webp>)

*Choose the kind of split with the icons along the top.*

A utility that separates audio into left and right, mid and side, low and high, or transient and steady parts, and sends each to its own output.

ZL Splitter is the plumbing behind many mixing tricks. Split a drum loop into attacks and body, or a synth into lows and highs, then process the two outputs on separate tracks and add them back together.

Frequency splits can use matched analog-style or linear-phase filters, and a spectrum view shows both halves.

## Good for

- Processing drum attacks apart from their body
- Effecting highs while the lows stay put
- Working on mid and side separately
- Splitting left and right onto two tracks

## What it offers

- Left/right, mid/side, low/high splitting
- Transient and steady separation
- Peak and steady separation
- Matched or linear-phase crossover filters
- Spectrum and waveform displays

## Its main controls

| Control | What it does |
| --- | --- |
| Split Type | Chooses which two parts the sound is divided into. |
| LH Freq | Moves the low and high split upwards. |
| LH Slope | Separates the lows and highs more sharply. |
| TS Balance | Shifts the border between transient and steady sound. |
| LH Filter Type | Chooses matched analog-style or linear-phase crossover filters. |
| Swap | Trades the two parts between the outputs. |

## Facts

|  |  |
| --- | --- |
| Maker | ZL Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Utility, Routing |
| Licence | [AGPL-3.0](<https://github.com/ZL-Audio/ZLSplitter/blob/0.4.0/LICENSE.md>) |
| Version | 0.4.0, of 2026-11-07 |
| Website | [zl-audio.github.io/plugins/zlsplitter/](<https://zl-audio.github.io/plugins/zlsplitter/>) |
| Manual | [zl-audio.github.io/plugins/zlsplitter/manual/](<https://zl-audio.github.io/plugins/zlsplitter/manual/>) |
| Source | [github.com/ZL-Audio/ZLSplitter](<https://github.com/ZL-Audio/ZLSplitter>) |
| Formats | AU, VST3 |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/ZL-Audio/ZLSplitter](<https://github.com/ZL-Audio/ZLSplitter>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 14 MB |
| Package | `klang/zl-splitter`, revision 3 |

## Before it is installed

- Not signed, and not checked by Apple.

## Good to know

- Apple silicon and Intel have separate downloads.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Intel: `ZL.Splitter-0.4.0-macOS-x86-64.dmg` from [github.com/ZL-Audio/ZLSplitter/releases/download/0.4.0/ZL.Splitter-0.4.0-macOS-x86-64.dmg](<https://github.com/ZL-Audio/ZLSplitter/releases/download/0.4.0/ZL.Splitter-0.4.0-macOS-x86-64.dmg>), 6 MB<br>SHA-256 `68c116aff419e445d01423cd0ae4b14f713bdeecfc929d23aa2b0336f3c497c5`
   - Apple silicon: `ZL.Splitter-0.4.0-macOS-arm64.dmg` from [github.com/ZL-Audio/ZLSplitter/releases/download/0.4.0/ZL.Splitter-0.4.0-macOS-arm64.dmg](<https://github.com/ZL-Audio/ZLSplitter/releases/download/0.4.0/ZL.Splitter-0.4.0-macOS-arm64.dmg>), 5 MB<br>SHA-256 `4aad01333a37087fd910ecbbce0cc31b57d83005dfa552bead7afc8e730c9e72`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZL Splitter.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZL Splitter.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZL Splitter.component` | ZL Splitter | `61756678:53706c69:5a6c6975` | 0.4.0 | Intel: Not signed<br>Apple silicon: By no developer (ad-hoc), its code alone |
| `ZL Splitter.vst3` | ZL Splitter | `abcdef019182faeb5a6c697553706c69` | 0.4.0 | By no developer (ad-hoc), its code alone |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

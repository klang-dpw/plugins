<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Phase Align

**Lines up two recordings of the same source so they add instead of cancel.**

![The Phase Align window: a dark hardware style panel with a Delay knob on the left, a Phase knob on the right, three round buttons and a correlation meter screen with Meter and Analyse buttons.](<1/media/phase-align.webp>)

For drums with several microphones, or a bass recorded both direct and through a speaker. Feed it the other track and it helps you match timing, phase and polarity.

Delay moves in tiny steps either way, and a phase control turns the signal further where timing alone is not enough. Meters show how well the two agree, band by band.

An analyse button listens to both and suggests settings for you to try. Then trust your ears for the last step.

## What it offers

- Delay of up to 4 ms either way in fine steps
- Phase rotation with three modes
- Polarity switch
- Sidechain correlation meter and views
- Analyse button that suggests settings

## Facts

|  |  |
| --- | --- |
| Maker | Leigh Pierce |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Utility, Stereo |
| Licence | [AGPL-3.0](<https://github.com/tehguitarist/PhaseAlign/blob/v1.0.2/LICENSE>) |
| Parts under other terms | DSEG and IBM Plex Mono fonts: OFL-1.1 |
| Version | 1.0.2, of 2026-11-24 |
| Source | [github.com/tehguitarist/PhaseAlign](<https://github.com/tehguitarist/PhaseAlign>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/tehguitarist/PhaseAlign](<https://github.com/tehguitarist/PhaseAlign>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 15 MB |
| Package | `klang/phase-align`, revision 1 |

## Good to know

- It needs the other track sent to its sidechain to measure anything.
- The constant phase mode adds about 43 ms of delay, and the delay control about 4 ms.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon: `PhaseAlign-macOS-v1.0.2.zip` from [github.com/tehguitarist/PhaseAlign/releases/download/v1.0.2/PhaseAlign-macOS-v1.0.2.zip](<https://github.com/tehguitarist/PhaseAlign/releases/download/v1.0.2/PhaseAlign-macOS-v1.0.2.zip>), 7 MB<br>SHA-256 `e446522f367eb481d5973fc32686ea2d17292a81ed7cf11adf1dba46aacd05af`
   - Intel: `PhaseAlign-macOS-Intel-v1.0.2.zip` from [github.com/tehguitarist/PhaseAlign/releases/download/v1.0.2/PhaseAlign-macOS-Intel-v1.0.2.zip](<https://github.com/tehguitarist/PhaseAlign/releases/download/v1.0.2/PhaseAlign-macOS-Intel-v1.0.2.zip>), 8 MB<br>SHA-256 `af8d50308aaec4ac28f33140eb81a1bd5287d6454d8820d8252a032f4de1edb4`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Phase Align.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Phase Align.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Phase Align.component` | Phase Align | `61756678:5068416c:4c707263` | 1.0.2 | Signed and notarized, team `5M9Z5FD62S` |
| `Phase Align.vst3` | Phase Align | `abcdef019182faeb4c7072635068416c` | 1.0.2 | Signed and notarized, team `5M9Z5FD62S` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

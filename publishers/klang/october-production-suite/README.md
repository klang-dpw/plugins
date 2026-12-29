<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# OctobIR and OctoBASS

**Two plugins: a two-slot cabinet loader and an all-in-one bass channel.**

![A pale grey window with an orange spectrum display and curve on top, knobs for squash, mode, crossover, output and gate below, and three file slots at the right.](<1/media/window.webp>)

*The vertical line in the display marks the crossover; compressor knobs sit left, file slots right.*

![A tall pale window with two loaded cabinet files on top, an orange panel with input and blend meters, and knobs for blend, output, threshold, range, knee, attack and release.](<1/media/window-2.webp>)

*The two cabinet slots are on top, with meters showing the input level and the blend.*

OctobIR blends two cabinet impulse responses, and can move between them as you play. OctoBASS splits a bass in two, squashing the lows and driving the highs.

OctobIR holds two impulse responses, meaning recordings of a speaker cabinet or a space. Set the blend by hand, or let the level of your playing or of a sidechain signal move it.

OctoBASS compresses everything below the crossover in one of four styles. The band above it can run through two neural amp captures and a cabinet file, with a noise gate and a graphic EQ you shape by dragging points. You bring the captures and cabinets you like.

## Hear it

- **Squashed bass**: [without it](<1/media/squashed-bass-before.flac>), [with it](<1/media/squashed-bass.flac>). The low notes are held more even under heavy compression. Set to: Squash 100%, Crossover 600 Hz, Compression Mode Tight.
- **Synth low end**: [without it](<1/media/synth-low-end-before.flac>), [with it](<1/media/synth-low-end.flac>). Everything below the crossover comes forward. Set to: Low Level 10 dB, Crossover 250 Hz, Squash 59%, Compression Mode Glue.

## See it

- [OctoBASS is used on a bass track in a metal mix](<https://www.youtube.com/watch?v=2IXuBt0V-WM>), by The Octobers

## Good for

- Bass lines with uneven low notes
- Driving the highs while the lows stay separate
- Blending two speaker cabinet responses
- Cabinet tone that follows how hard you play

## What it offers

- Two cabinet slots with static or level-driven blend
- Sidechain input to steer the blend
- Crossover with four compression styles for the lows
- Two neural capture slots and a cabinet slot for the highs
- Noise gate and graphic EQ with low and high cuts
- Footswitch control of the slots through your host

## Its main controls

| Control | What it does |
| --- | --- |
| Squash | Compresses the bass below the crossover harder. |
| Compression Mode | Picks one of four compression styles for the lows. |
| Crossover | Moves the split higher, so more of the bass counts as lows. |
| Low Level | Makes the band below the crossover louder. |
| Gate | Raises the level that the band above the crossover must reach to get through. |
| Static Blend | Moves the mix from the first cabinet response towards the second. |

## Facts

|  |  |
| --- | --- |
| Maker | October Production Co. |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Bass, Amp, Guitar, Compressor |
| Plugins in it | OctoBASS, OctobIR |
| Licence | [GPL-3.0](<https://github.com/gianni-cappelletti/October-Production-Co/blob/v2.4.0/LICENSE>) |
| Parts under other terms | October Production Co. name and logo: LicenseRef-OPC-Trademark; Courier Prime: OFL-1.1; Press Start 2P: OFL-1.1 |
| Version | 2.4.0, of 2026-10-23 |
| Source | [github.com/gianni-cappelletti/October-Production-Co](<https://github.com/gianni-cappelletti/October-Production-Co>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/gianni-cappelletti/October-Production-Co](<https://github.com/gianni-cappelletti/October-Production-Co>) |
| Looked at for what it does | A reviewer, version 2.4.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 45 MB |
| Package | `klang/october-production-suite`, revision 1 |

## Before it is installed

- Not signed, and not checked by Apple.

## Good to know

- Needs a separate sound library, which you get from its maker.
- Cabinet files and captures are not included. You load your own; the maker has a starter set in the repository.
- OctobIR leaves your sound unchanged until you load an impulse response.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `OctoberPluginsSuite-2.4.0-macOS.dmg` from [github.com/gianni-cappelletti/October-Production-Co/releases/download/v2.4.0/OctoberPluginsSuite-2.4.0-macOS.dmg](<https://github.com/gianni-cappelletti/October-Production-Co/releases/download/v2.4.0/OctoberPluginsSuite-2.4.0-macOS.dmg>), 18 MB<br>SHA-256 `72a5e7fd47836e4ba27348d6e8a6c06d3d98e10e94b102d6064bcd788e128163`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `OctoBASS.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `OctoBASS.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `OctobIR.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `OctobIR.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `OctoBASS.component` | OctoBASS | `61756678:4f626173:4f637462` | 2.4.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `OctoBASS.vst3` | OctoBASS | `abcdef019182faeb4f6374624f626173` | 2.4.0 | By no developer (ad-hoc), its code alone |
| `OctobIR.component` | OctobIR | `61756678:4f626972:4f637462` | 2.4.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `OctobIR.vst3` | OctobIR | `abcdef019182faeb4f6374624f626972` | 2.4.0 | By no developer (ad-hoc), its code alone |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

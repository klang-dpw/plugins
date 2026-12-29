<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Kickback

**A drum machine where every drum is a circuit, solved while it plays.**

![A dark green drum machine with a coloured step grid, knobs at the right, a lit circuit board for the bass drum and a green scope.](<3/media/window.webp>)

*Below the step grid is the bass drum's circuit, with wires to other drums.*

![The drum machine with its step grid above a circuit board seen at an angle in depth, knobs for the bass drum and a scope.](<3/media/window-2.webp>)

*The selected drum's circuit board can be viewed in depth.*

![The drum machine with its step grid above a dark schematic of the snare drum, a tray of part symbols, knobs and a scope.](<3/media/window-3.webp>)

*The snare's schematic sits beside a tray of parts for changing it.*

For drum patterns with the feel of classic analog machines, and a circuit behind each hit that you can open up. There are no samples; sequence it inside the plugin or play it from your keyboard.

Sixteen drums, each with its own board, and for every one a choice of circuits after nine machines, from 1959 to 1987. Program up to eight patterns of 32 steps, set how hard and how often each hit plays, or drag the pattern into your project as MIDI.

Click a drum and its circuit appears. Change a part, run a wire from one drum to another so the bass drum wakes a conga, or lower the supply voltage for all of them. A pedal, echo and room can take as much of each drum as you like.

## Hear it

- **Machine kit beat**: [listen](<3/media/machine-kit-beat.flac>), [the notes](<3/media/fuzz-pedal-drums.mid>). Kick, snare and hats straight from the circuits. Set to: Volume +18 dB. Recorded with version 0.2.0.
- **Fuzz pedal drums**: [listen](<3/media/fuzz-pedal-drums.flac>), [the notes](<3/media/fuzz-pedal-drums.mid>). The drums turn rough through the fuzz pedal. Set to: Volume +12 dB, Pedal Fuzz, Pedal amount 80%. Recorded with version 0.2.0.

## Good for

- Drum patterns in an analog machine style
- Editing the circuit behind each drum
- Dragging step patterns into your project
- Separate drum outputs for mixing

## What it offers

- 16 drums solved part by part, no samples
- Circuits after nine machines, 1959 to 1987
- Eight patterns of up to 32 steps
- Wires between drums and editable circuits
- Separate outputs per drum
- 22 kits

## Its main controls

| Control | What it does |
| --- | --- |
| Bass Drum decay | Makes the bass drum ring longer. |
| Snare Drum tune | Raises the pitch of the snare. |
| Swing | Delays the off-beat steps for a looser feel. |
| Supply | Raises the supply voltage of every drum circuit. |
| Echo | Adds more echo. |
| Room | Adds more room around the drums. |
| Accent | Makes accented hits stand out more. |

## Facts

|  |  |
| --- | --- |
| Maker | Nyegaard |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Drums, Sequencer, Analog |
| Licence | [AGPL-3.0](<https://github.com/Nyegaard/rosin-family/blob/v0.4.0/LICENSE>) |
| Parts under other terms | drawing and 3D code after Kelvin: GPL-3.0-or-later; lemus circuit netlists: AGPL-3.0; yocto\_tr808\_ngspice netlist: MIT |
| Version | 0.4.0, of 2026-12-29 |
| Website | [github.com/Nyegaard/rosin-family](<https://github.com/Nyegaard/rosin-family>) |
| Source | [github.com/Nyegaard/rosin-family](<https://github.com/Nyegaard/rosin-family>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Nyegaard/rosin-family](<https://github.com/Nyegaard/rosin-family>) |
| Looked at for what it does | A reviewer, version 0.2.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 48 MB |
| Package | `klang/kickback`, revision 3 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Heavy on the processor, most of all the drums of the 1987 circuits and the snare and toms of the 1983 ones. If it crackles, raise the buffer size.
- An early version. It has not been compared with the hardware it follows, and its maker does not know of anybody who has tried it on a Mac.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Kickback-Mac.zip` from [github.com/Nyegaard/rosin-family/releases/download/v0.4.0/Kickback-Mac.zip](<https://github.com/Nyegaard/rosin-family/releases/download/v0.4.0/Kickback-Mac.zip>), 27 MB<br>SHA-256 `c8e8e528615217442c3ea8fc28fb28fa0a6b9f9611de36c87bb2b69b4d3bddc0`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Kickback.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kickback.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Kickback.component` | Kickback | `61756d75:4b69636b:526f736e` | 0.4.0 | By no developer (ad-hoc) |
| `Kickback.vst3` | Kickback | `abcdef019182faeb526f736e4b69636b` | 0.4.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

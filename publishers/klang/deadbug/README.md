<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Deadbug

**An eight-voice synth whose circuits you can solder and cut while you play.**

![A dark teal synth window with a copper circuit board seen in depth, glowing joints and a yellow probe. A green scope and an orange filter curve stand at the right, rows of knobs and a keyboard below.](<3/media/window.webp>)

*The board in depth, with the scope and the filter curve at the right and knobs below.*

![A flat view of a brown circuit board with parts and red, yellow and green wires across it, a green scope and filter curve at the right, knobs for modulation and effects and a keyboard.](<3/media/window-2.webp>)

*Coloured wires added across the bench change the circuit; effect knobs sit below.*

![A black schematic of resistors, diodes, amplifiers and transistors in green and grey lines, a tray of part symbols at the left and a keyboard along the bottom.](<3/media/window-3.webp>)

*The schematic view, with a tray of parts at the left to build with.*

For leads, basses and strange noises from circuits you can take apart. The filter, mixer and amplifier are worked out part by part, so moving or removing a resistor changes what you hear.

Pick a filter board, play, and then get your hands in it. Drag a part to change its value, join two points with a new part, swap a transistor for another or cut something out. One button puts it all back as it was drawn.

You can watch the circuit as a flat bench, in 3D or as a schematic. There are boards of its own, boards that follow classic synths, four pedals, and a board you can write yourself as text. Supply voltage, temperature and part tolerance are controls too.

## Hear it

- **Copper bass**: [listen](<3/media/copper-bass.flac>), [the notes](<3/media/copper-bass.mid>). A bass line shaped by the circuit's filter. Set to: Copper Bass. Recorded with version 0.2.0.
- **Solder lead**: [listen](<3/media/solder-lead.flac>), [the notes](<3/media/solder-lead.mid>). A melody played on a singing lead sound. Set to: Solder Lead. Recorded with version 0.2.0.
- **Slow dawn**: [listen](<3/media/slow-dawn.flac>), [the notes](<3/media/slow-dawn.mid>). Long chords, held one after another. Set to: Slow Dawn. Recorded with version 0.2.0.

## Good for

- Basses and leads with a filter that bites back
- Experiments with a circuit you change while it plays
- Unstable and chaotic textures for sound design
- Learning what the parts in a synth filter do

## What it offers

- Filter, mixer, amplifier and pedals solved part by part
- Five boards of its own and twenty-six after real instruments
- Bench, 3D and schematic views you can edit
- Write your own circuit as text
- 85 sounds and your own presets
- Oscillators, envelopes, chorus, echo and room

## Its main controls

| Control | What it does |
| --- | --- |
| Circuit | Swaps the filter board the sound runs through. |
| Cutoff | Opens the filter and makes the sound brighter. |
| Resonance | Makes the filter ring more strongly around its cutoff. |
| Drive | Pushes the signal harder into the circuit. |
| Envelope to cutoff | Sets how far each note's envelope moves the filter. |
| Supply | Raises the voltage that feeds the circuit. |
| Pedal | Puts one of four effect pedals after the synth. |

## Facts

|  |  |
| --- | --- |
| Maker | Nyegaard |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Analog, Sound design |
| Licence | [AGPL-3.0](<https://github.com/Nyegaard/rosin-family/blob/v0.4.0/LICENSE>) |
| Parts under other terms | drawing and 3D code after Kelvin: GPL-3.0-or-later; Bobbin circuit deck: GPL-3.0 |
| Version | 0.4.0, of 2026-12-29 |
| Website | [github.com/Nyegaard/rosin-family](<https://github.com/Nyegaard/rosin-family>) |
| Source | [github.com/Nyegaard/rosin-family](<https://github.com/Nyegaard/rosin-family>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Nyegaard/rosin-family](<https://github.com/Nyegaard/rosin-family>) |
| Looked at for what it does | A reviewer, version 0.2.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 54 MB |
| Package | `klang/deadbug`, revision 3 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Heavy on the processor, more so with many voices or with Steps set to Fine. On an Intel Mac it needs a processor from about 2014 or newer.
- An early version. The boards have not been compared with the hardware they follow, and the Mac build has had little testing in real hosts.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Deadbug-Mac.zip` from [github.com/Nyegaard/rosin-family/releases/download/v0.4.0/Deadbug-Mac.zip](<https://github.com/Nyegaard/rosin-family/releases/download/v0.4.0/Deadbug-Mac.zip>), 29 MB<br>SHA-256 `af5a9d9437f3a7388351da8782b70177310d12379e0bda01640207954ff2aa22`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Deadbug.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Deadbug.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Deadbug.component` | Deadbug | `61756d75:44627567:526f736e` | 0.4.0 | By no developer (ad-hoc) |
| `Deadbug.vst3` | Deadbug | `abcdef019182faeb526f736e44627567` | 0.4.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

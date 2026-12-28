<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# TetraOP

**Four wavetable oscillators that can modulate each other.**

![A dark grey window with four oscillator panels and two filters, waveform displays for the first two, a red envelope graph and a green LFO graph below.](<5/media/window.webp>)

*Four oscillators fill the top; the envelope and LFO graphs sit underneath.*

![A dark window with four oscillators showing different blue waves, an orange envelope and a green LFO.](<5/media/more-1.webp>)

*Four oscillators with different waves, all sent through the first filter.*

For basses, bells and metallic leads that move while you hold them. It joins the sweep of wavetables with the bite of FM.

Each of the four oscillators plays a wavetable, has up to sixteen voices of unison, and can bend or multiply any of the others. Ten ready layouts get you going, and a matrix lets you draw your own.

Modulation is dragged where you want it: envelopes, LFOs, macros, velocity and more, onto nearly any knob. Two filters and an effects page finish the sound.

## Hear it

- **Metal bass**: [listen](<5/media/metal-bass.flac>), [the notes](<5/media/metal-bass.mid>). Short bass notes with a clanging FM edge. Set to: FM BA 0.45, B Level 0.35, B Pitch Semis 19, Mono On.
- **FM bells**: [listen](<5/media/fm-bells.flac>), [the notes](<5/media/fm-bells.mid>). Struck notes that ring out and fade. Set to: FM BA 0.25, B Level 0.25, B Pitch Semis 31, Env1 Decay 1.5, Env1 Sustain 0, Env1 Release 1.5.
- **Wide lead**: [listen](<5/media/wide-lead.flac>), [the notes](<5/media/wide-lead.mid>). A melody on two stacks of detuned voices. Set to: A Unison Voices 7, B Unison Voices 5, A Morph 0.66, B Morph 0.66, B Level 0.6.

## See it

- [Sounds played one after another with the synthesizer open](<https://www.youtube.com/watch?v=1YSSWMZztDY>), by SYNTH ANATOMY
- [The four oscillators, their modulation and routing explained](<https://www.youtube.com/watch?v=af5le1D-G8I>), by X3N

## Good for

- Metallic basses that bite
- Bell tones built with FM
- Wide leads with stacked unison
- Building sounds by dragging modulation onto knobs

## What it offers

- Four wavetable oscillators
- FM and ring modulation between any of them
- Up to 16 unison voices each
- Two filters
- Drag-and-drop modulation
- Presets and wavetables included

## Its main controls

| Control | What it does |
| --- | --- |
| A Morph | Sweeps oscillator A further through its wavetable. |
| FM AB | Adds frequency modulation between oscillators A and B. |
| A Unison Voices | Stacks more detuned copies of oscillator A. |
| Filter1 Cutoff | Opens the first filter, letting more highs through. |
| Env1 Attack | Makes notes fade in more slowly. |
| Env1 Release | Lets notes ring longer after the keys are let go. |

## Facts

|  |  |
| --- | --- |
| Maker | tiagolr |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, FM |
| Licence | [GPL-3.0](<https://github.com/tiagolr/tetraop/blob/v1.0.4/LICENSE>) |
| Version | 1.0.4, of 2026-12-01 |
| Source | [github.com/tiagolr/tetraop](<https://github.com/tiagolr/tetraop>) |
| Formats | AU, VST3 |
| Its maker also has | CLAP |
| Oldest macOS | 10.15 |
| It also places | `~/Library/Application Support/TetraOP/presets`: Presets<br>`~/Library/Application Support/TetraOP/wavetables`: Wavetables |
| Newer versions are looked for at | [github.com/tiagolr/tetraop](<https://github.com/tiagolr/tetraop>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 33 MB |
| Package | `klang/tetraop`, revision 5 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It can load wavetables but has no editor to draw them.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `tetraop-macos-vst3-v1.0.4.zip` from [github.com/tiagolr/tetraop/releases/download/v1.0.4/tetraop-macos-vst3-v1.0.4.zip](<https://github.com/tiagolr/tetraop/releases/download/v1.0.4/tetraop-macos-vst3-v1.0.4.zip>), 14 MB<br>SHA-256 `89b0cd261b28fc8fa49c63b08a92b665827be8229fa87166712ddb60cd5c3262`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `TetraOP.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `TetraOP.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - the folder `tetraop-macos-vst3/presets` to `~/Library/Application Support/TetraOP/presets`
   - the folder `tetraop-macos-vst3/wavetables` to `~/Library/Application Support/TetraOP/wavetables`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `TetraOP.component` | TetraOP | `61756d75:74346f70:54696c72` | 1.0.4 | By no developer (ad-hoc) |
| `TetraOP.vst3` | TetraOP | `abcdef019182faeb54696c7274346f70` | 1.0.4 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

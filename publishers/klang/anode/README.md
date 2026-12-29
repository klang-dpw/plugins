<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Anode

**A wavetable synth with a modelled tube and tape stage.**

![A dark synth window with orange wavetables drawn in three dimensions, blue LFO waves, envelope and filter graphs, a modulation list and many round knobs.](<2/media/window.webp>)

*The two large orange drawings at the top show each oscillator's wavetable.*

![The same dark synth window with a bass preset loaded; the second wavetable has a flat shape with a deep dip.](<2/media/window-2.webp>)

*The modulation matrix at the right shows what the first LFO moves.*

For basses, leads and pads with some warmth and grit, and for quick stand-ins for real instruments. Two morphing oscillators run through a filter and then a modelled tube and tape stage that you can drive as far as you like.

You can see what is moving: the wavetables are drawn in three dimensions and every modulated knob shows a ring. Drop your own audio file on an oscillator to use it as a wavetable.

Alongside the synth sounds there is a set of playable instruments, from piano and violin to bağlama, ud and ney. They are modelled with wavetables, not sampled, so treat them as characterful stand-ins.

## Hear it

- **Reese bass line**: [listen](<2/media/reese-bass-line.flac>), [the notes](<2/media/reese-bass-line.mid>). The bass notes slide into each other. Set to: Tube Reese Bass.
- **Wide saw pad**: [listen](<2/media/wide-saw-pad.flac>), [the notes](<2/media/wide-saw-pad.mid>). Four long chords, each moving by a step. Set to: Warm Saw Pad.
- **Sync lead melody**: [listen](<2/media/sync-lead-melody.flac>), [the notes](<2/media/sync-lead-melody.mid>). A melody with long held notes. Set to: Sync Lead.

## Good for

- Basses with warmth and grit
- Leads and pads with a driven edge
- Quick stand-ins for real instruments
- Turning your own audio into wavetables

## What it offers

- Two wavetable oscillators with warp and unison, plus sub and noise
- Tube and tape stage with up to 8x oversampling
- Six-slot modulation matrix and two LFOs
- Poly, mono and legato with 12 voices
- Your own wavetables by drag and drop
- 118 presets

## Its main controls

| Control | What it does |
| --- | --- |
| Osc A WT Pos | Moves oscillator A further through its wavetable, changing the tone. |
| Cutoff | Opens the filter and lets more highs through. |
| Resonance | Emphasises the frequencies around the filter cutoff. |
| Thermion Drive | Pushes the tube stage harder for more grit. |
| Thermion Tape | Adds more of the tape stage to the sound. |
| Osc A Detune | Spreads the unison voices further apart in pitch. |
| Glide | Makes pitch slide longer from one note to the next. |

## Facts

|  |  |
| --- | --- |
| Maker | Ozda |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer |
| Licence | [AGPL-3.0](<https://github.com/ozgurdenizakgun/anode/blob/v1.4.0/LICENSE>) |
| Version | 1.4.0, of 2026-12-24 |
| Website | [ozgurdenizakgun.github.io/anode/](<https://ozgurdenizakgun.github.io/anode/>) |
| Source | [github.com/ozgurdenizakgun/anode](<https://github.com/ozgurdenizakgun/anode>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/ozgurdenizakgun/anode](<https://github.com/ozgurdenizakgun/anode>) |
| Looked at for what it does | A reviewer, version 1.4.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 26 MB |
| Package | `klang/anode`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Heavy patches can take about a third of one processor core, even on a recent Apple chip.
- Strong warp settings and the tube stage without oversampling can alias on high notes.
- Its maker says it has not yet been used at length in a DAW.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Anode-v1.4.0-macOS-universal.zip` from [github.com/ozgurdenizakgun/anode/releases/download/v1.4.0/Anode-v1.4.0-macOS-universal.zip](<https://github.com/ozgurdenizakgun/anode/releases/download/v1.4.0/Anode-v1.4.0-macOS-universal.zip>), 15 MB<br>SHA-256 `f56a052508b690585fc8028dcb3bd75d7cfeb7b65e6f7e2bbb2550d7b1481732`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Anode.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Anode.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Anode.component` | Anode | `61756d75:416e6465:4f7a6461` | 1.4.0 | By no developer (ad-hoc) |
| `Anode.vst3` | Anode | `abcdef019182faeb4f7a6461416e6465` | 1.4.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ShortOrder

**Turns a guitar into a one note synth that answers within a few milliseconds.**

![A pale cream window with a large latency dial at upper left and a guitar neck of green and grey dots beside it. Below are buttons for note shape, wave shape, octave and chord.](<2/media/window.webp>)

*Green dots on the neck show which frets are heard at the set latency.*

For playing synth leads and basses straight from a guitar without a special pickup. Each note snaps to the nearest semitone, and you can trade low range for a quicker response.

A large knob sets the delay, and a picture of the neck shows which frets can be heard at that setting. Lower notes come back by dropping the voice by up to three octaves.

There are eight wave shapes, controls for how notes glide and fade, a freeze that holds recent notes into a chord, and harmony in a key you choose.

## Hear it

- **Saw guitar lead**: [without it](<2/media/frozen-chord-before.flac>), [with it](<2/media/saw-guitar-lead.flac>). The guitar line comes out as a synth.
- **Square wave bass**: [without it](<2/media/frozen-chord-before.flac>), [with it](<2/media/square-wave-bass.flac>). The same notes, two octaves down as a synth bass. Set to: Wave Square, Octave −2.
- **Frozen chord**: [without it](<2/media/frozen-chord-before.flac>), [with it](<2/media/frozen-chord.flac>). Recent notes hang on together as a chord. Set to: Chord Freeze, Wave Triangle.

## Good for

- Synth leads played from an ordinary guitar
- Synth basses without a special pickup
- Holding notes as a chord to play over

## What it offers

- Latency you set, shown in milliseconds
- Fretboard view of the playable range
- Eight wave shapes
- Down to three octaves below
- Chord freeze
- Harmony in a chosen key

## Its main controls

| Control | What it does |
| --- | --- |
| Latency | Answers faster, but fewer low notes can be heard. |
| Octave | Sets how far the synth voice drops, up to three octaves. |
| Wave | Steps through eight wave shapes for the synth voice. |
| Sustain | Makes each synth note hold longer. |
| Retune | Sets how quickly the pitch moves to a new note. |
| Chord | Chooses single notes, a frozen chord or harmony in a key. |

## Facts

|  |  |
| --- | --- |
| Maker | Yacht Pockets |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Guitar, Pitch |
| Licence | [MIT](<https://github.com/duncanwold/ShortOrder/blob/v1.1.1/LICENSE>) |
| Copyright | Copyright (c) 2026 Duncan Wold / Yacht Pockets |
| Parts under other terms | JUCE 8: AGPL-3.0; Didact Gothic font: OFL-1.1 |
| Version | 1.1.1, of 2026-11-29 |
| Source | [github.com/duncanwold/ShortOrder](<https://github.com/duncanwold/ShortOrder>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone, AAX |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/duncanwold/ShortOrder](<https://github.com/duncanwold/ShortOrder>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 18 MB |
| Package | `klang/shortorder`, revision 2 |

## Good to know

- Follows one note at a time. Use a clean, dry guitar signal tuned to A440.
- A small buffer in your audio settings matters, or the host’s own delay hides the quick response.
- The sound is mono, sent to both sides.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ShortOrder-1.1.1-macOS.pkg` from [github.com/duncanwold/ShortOrder/releases/download/v1.1.1/ShortOrder-1.1.1-macOS.pkg](<https://github.com/duncanwold/ShortOrder/releases/download/v1.1.1/ShortOrder-1.1.1-macOS.pkg>), 15 MB<br>SHA-256 `63dfaa167e752bfd7aef4298c8bc2a9f6cc516d9ae70bd958ebddf748bbb92dd`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ShortOrder.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ShortOrder.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ShortOrder.component` | ShortOrder | `61756678:53684f72:59706b74` | 1.1.1 | Signed and notarized, team `HK2765M45G` |
| `ShortOrder.vst3` | ShortOrder | `abcdef019182faeb59706b7453684f72` | 1.1.1 | Signed and notarized, team `HK2765M45G` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

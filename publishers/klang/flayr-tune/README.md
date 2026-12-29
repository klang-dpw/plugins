<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Flayr Tune

**Pitch correction with a note-by-note drawing mode.**

![A dark blue window with a melody drawn as green lines over note names, a keyboard with the scale lit in green below it, and a large retune speed knob at the right.](<5/media/window.webp>)

*The thin line is what was sung, the green one what comes out.*

![A dark window with sung notes as thin curves on a wide graph, and one line drawn in turquoise.](<5/media/more-1.webp>)

*In Graph view, you can draw the pitch you want over what was sung.*

For tuning a vocal on the fly, subtly or as a hard effect, and for fixing single notes by hand. Choose the key and how quickly notes are pulled into it.

Humanize and expression controls keep slides and long notes natural. Vibrato can be kept, scaled or added, and formants can be shifted on purpose.

Graph mode records the pitch along your song so you can draw, slide or drag notes. Live mode keeps the delay small enough for singing through it.

## Hear it

- **Stepped voice**: [without it](<5/media/stepped-voice-before.flac>), [with it](<5/media/stepped-voice.flac>). The slides between notes turn into sudden steps. Set to: Retune Speed 0.
- **Reshaped voice**: [without it](<5/media/reshaped-voice-before.flac>), [with it](<5/media/reshaped-voice.flac>). The voice changes character while singing the same notes. Set to: Formant Shift 4.

## Good for

- Keeping a vocal in tune on the fly
- The hard stepped vocal effect
- Fixing single sung notes by hand

## What it offers

- Key learning
- Graph mode editing
- Live mode with low delay
- Formant shift
- Vibrato controls
- MIDI note control

## Its main controls

| Control | What it does |
| --- | --- |
| Key | Chooses the key that notes are pulled toward. |
| Scale | Chooses which notes of the key are allowed. |
| Retune Speed | Higher values pull notes into tune more slowly and gently. |
| Humanize | Lets long notes and slides stay more natural. |
| Formant Shift | Shifts the character of the voice upwards without changing the notes. |
| Vibrato Depth | Adds a deeper vibrato to the voice. |
| Mix | Blends in more of the tuned voice. |

## Facts

|  |  |
| --- | --- |
| Maker | Flayr Labs |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Pitch, Vocals |
| Licence | [AGPL-3.0](<https://github.com/FlayrLabs/flayr-tune/blob/v1.3.1/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0 |
| Version | 1.3.1, of 2026-10-15 |
| Website | [github.com/FlayrLabs/flayr-tune](<https://github.com/FlayrLabs/flayr-tune>) |
| Source | [github.com/FlayrLabs/flayr-tune](<https://github.com/FlayrLabs/flayr-tune>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/FlayrLabs/flayr-tune](<https://github.com/FlayrLabs/flayr-tune>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 17 MB |
| Package | `klang/flayr-tune`, revision 5 |

## Good to know

- It is new, first published in late 2026.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `FlayrTune-1.3.1-macOS.dmg` from [github.com/FlayrLabs/flayr-tune/releases/download/v1.3.1/FlayrTune-1.3.1-macOS.dmg](<https://github.com/FlayrLabs/flayr-tune/releases/download/v1.3.1/FlayrTune-1.3.1-macOS.dmg>), 7 MB<br>SHA-256 `29fe7d224cacaf24436040ab1302b87820ac4ea7235cffe036ffface3c75eeee`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Flayr Tune.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Flayr Tune.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Flayr Tune.component` | Flayr Tune | `61756d66:4654756e:466c7972` | 1.3.1 | Signed and notarized, team `NRNU83UJ68` |
| `Flayr Tune.vst3` | Flayr Tune | `abcdef019182faeb466c79724654756e` | 1.3.1 | Signed and notarized, team `NRNU83UJ68` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# OpenVoxTuner

**Pitch correction with curves you can draw and a helper that finds the key.**

![A dark window with blue accents: a piano keyboard beside a wide pitch graph, and below it panels with Speed and Amount knobs, a key and scale picker and harmony controls.](<4/media/window.webp>)

*Speed and Amount are at the lower left, key and scale in the middle, under the pitch graph.*

![A small dark window titled OpenVoxKey with a short instruction, a Group menu, a Send button and the words No signal in large grey letters.](<4/media/window-2.webp>)

*OpenVoxKey goes on the accompaniment and shows the key it detects.*

![The tuner with a melody drawn in green over a keyboard, two blue lines around it, and harmony settings switched on at the lower right.](<4/media/maker.webp>)

*The green line is the voice after tuning, with harmonies above and below it.*

For vocals that need to land on the note, or to jump there on purpose. Choose a key and a scale, set speed and amount, and watch the voice and its correction as two lines.

The curve editor lets you draw the pitch yourself where the automatic correction isn’t what you want. Humanize and Vibrato keep a singer sounding like one.

It can add up to four harmony voices made from the voice itself, and has a gate, a compressor, formant control and a reverb. OpenVoxKey comes with it: put it on the accompaniment and it tells OpenVoxTuner the key.

## Hear it

- **Snapped voice**: [without it](<4/media/second-voice-before.flac>), [with it](<4/media/snapped-voice.flac>). Every slide becomes a hard step from note to note. Set to: Speed 0, Humanize 0, Vibrato Preserve 0, Scale Minor Pentatonic.
- **Second voice**: [without it](<4/media/second-voice-before.flac>), [with it](<4/media/second-voice.flac>). A second voice sings along below the first. Set to: Harmony Enable On, Harmony Type 3rd Below, Scale Major.

## Good for

- Bringing a vocal onto the note
- A hard, robotic snap on purpose
- Drawing a pitch line by hand
- Adding harmony voices from one singer

## What it offers

- Automatic correction to a key and scale
- Pitch curves drawn by hand
- Up to four harmony voices
- Formant control
- Key detection, also from another track
- Keeps vibrato if you want it

## Its main controls

| Control | What it does |
| --- | --- |
| Group | Picks the group on which OpenVoxKey shares the detected key. |

## Facts

|  |  |
| --- | --- |
| Maker | EiffelBS |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Vocals, Pitch correction |
| Plugins in it | OpenVoxKey, OpenVoxTuner |
| Licence | [AGPL-3.0](<https://github.com/EiffelBS/OpenVoxTuner/blob/v0.1.71/LICENSE>) |
| Version | 0.1.71, of 2026-08-27 |
| Website | [openvoxtuner.eiffelbs.ovh/](<https://openvoxtuner.eiffelbs.ovh/>) |
| Source | [github.com/EiffelBS/OpenVoxTuner](<https://github.com/EiffelBS/OpenVoxTuner>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/EiffelBS/OpenVoxTuner](<https://github.com/EiffelBS/OpenVoxTuner>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 84 MB |
| Package | `klang/openvoxtuner`, revision 4 |

## Good to know

- It is young: this is version 0.1, and its maker releases often.
- It looks for a newer version on GitHub when its window opens.
- Its maker says some of the code was written with AI and reviewed by people.
- Its correction delays the sound by 12 ms at the default settings, which your program makes up for in playback.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `OpenVoxTuner-macOS.pkg` from [github.com/EiffelBS/OpenVoxTuner/releases/download/v0.1.71/OpenVoxTuner-macOS.pkg](<https://github.com/EiffelBS/OpenVoxTuner/releases/download/v0.1.71/OpenVoxTuner-macOS.pkg>), 39 MB<br>SHA-256 `06b3a4456793f3201cff648a020d877e6c7273a8deeed6b3788206c375c1e159`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `OpenVoxKey.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `OpenVoxKey.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `OpenVoxTuner.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `OpenVoxTuner.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `OpenVoxKey.component` | OpenVoxKey | `61756678:4f76744b:45696666` | 0.1.71 | Signed and notarized, team `XXBTBG8N7M` |
| `OpenVoxKey.vst3` | OpenVoxKey | `5653544f76744b6f70656e766f786b65` | 0.1.71 | Signed and notarized, team `XXBTBG8N7M` |
| `OpenVoxTuner.component` | OpenVoxTuner | `61756d66:4f767450:45696666` | 0.1.71 | Signed and notarized, team `XXBTBG8N7M` |
| `OpenVoxTuner.vst3` | OpenVoxTuner | `5653544f7674506f70656e766f787475` | 0.1.71 | Signed and notarized, team `XXBTBG8N7M` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

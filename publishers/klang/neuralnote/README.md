<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# NeuralNote

**Turns a recording of several instruments into MIDI, on your own Mac.**

![A dark window listing four instruments on the left, a grey waveform across the top, and a piano roll of teal, blue, purple and grey notes beside a keyboard.](<4/media/window.webp>)

*Each instrument has its own colour in the piano roll, under the recording's waveform.*

For getting the notes out of a recording. Record or drop in audio, and see them in a piano roll, sorted by instrument. Drag them onto a track, or save them as a MIDI file.

NeuralNote listens to a recording and writes down what is played, also when several instruments play at once. You can hear the result beside the original while it is still being worked out, with a level, mute and solo for each instrument.

The work is done on your own Mac, on its graphics processor where there is one that suits, and the audio never leaves it. How long it takes depends on the size of the model you choose and on the machine.

## Good for

- Working out the notes of a recording
- Getting parts of a band recording as MIDI
- Turning a played idea into editable notes

## What it offers

- Transcribes several instruments at once
- Works on your Mac, not in a cloud
- Built-in synthesizer to check the result
- Drag the notes out as MIDI
- Opens WAV, AIFF, FLAC, MP3 and OGG files

## Its main controls

| Control | What it does |
| --- | --- |
| Mix | Moves playback from the original recording toward the transcribed notes. |
| Master Gain | Raises the playback level. |

## Facts

|  |  |
| --- | --- |
| Maker | Damien Ronssin |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Utility |
| Licence | [Apache-2.0](<https://github.com/DamRsn/NeuralNote/blob/v2.2.1/LICENSE>) |
| Copyright | Copyright 2026 Damien Ronssin |
| Parts under other terms | Transcription models (downloaded separately): CC-BY-NC-4.0 |
| Version | 2.2.1, of 2026-11-29 |
| Website | [neuralnote.co/](<https://neuralnote.co/>) |
| Source | [github.com/DamRsn/NeuralNote](<https://github.com/DamRsn/NeuralNote>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/DamRsn/NeuralNote](<https://github.com/DamRsn/NeuralNote>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 86 MB |
| Package | `klang/neuralnote`, revision 4 |

## Good to know

- It does nothing until you download a transcription model in its window: about 210 MB, 620 MB or 2.7 GB.
- The models are under a licence for non-commercial use only (CC BY-NC 4.0). The plugin itself is free software.
- The two larger models want a fast graphics processor.
- It goes online to download models and to look for updates.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon: `NeuralNote_Installer_Mac_arm64.pkg` from [github.com/DamRsn/NeuralNote/releases/download/v2.2.1/NeuralNote\_Installer\_Mac\_arm64.pkg](<https://github.com/DamRsn/NeuralNote/releases/download/v2.2.1/NeuralNote_Installer_Mac_arm64.pkg>), 66 MB<br>SHA-256 `4cf639dcfcdafb926565d08a549dd349026711554bb7f8ca14b5785dede5eb4a`
   - Intel: `NeuralNote_Installer_Mac_x64.pkg` from [github.com/DamRsn/NeuralNote/releases/download/v2.2.1/NeuralNote\_Installer\_Mac\_x64.pkg](<https://github.com/DamRsn/NeuralNote/releases/download/v2.2.1/NeuralNote_Installer_Mac_x64.pkg>), 70 MB<br>SHA-256 `90b640bb5be9829b3484db3c3d24774a3406e29513e4071bf4cc93e0f64fd340`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `NeuralNote.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `NeuralNote.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `NeuralNote.component` | NeuralNote | `61756678:4e524e54:44724175` | 2.2.1 | Signed and notarized, team `9GJU624H69` |
| `NeuralNote.vst3` | NeuralNote | `abcdef019182faeb447241754e524e54` | 2.2.1 | Signed and notarized, team `9GJU624H69` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Spectral Dédé

**Draw boxes on the spectrum, and give each its own delay.**

![A dark window with a column of numbered coloured regions at the left, a large spectrum split by vertical borders with coloured dots, and pitch, freeze and blur settings for one region below.](<5/media/window.webp>)

*Each coloured region on the spectrum has its own settings, shown below for the chosen one.*

For echoes on just one part of a sound. Draw a box around the highs, the melody or the noise under it, and send just that through delay, dirt and reverb.

Up to eight boxes work at once. How high you draw one matters too: it can keep only the peaks that rise into it, or only what lies beneath them, so a tune and its background can go separate ways.

Inside the loop of a delay each repeat can climb an octave, get dirtier or slide in pitch. A delay can follow your tempo, or be tuned by the notes you play. The dry sound stays whole, and the boxes are added on top of it.

## Hear it

- **Echoed line**: [without it](<5/media/echoed-line-before.flac>), [with it](<5/media/echoed-line.flac>). Echoes answer the line from side to side. Set to: Region 1: 300 Hz to 6 kHz, delay -3 dB, feedback -6 dB.
- **Smeared drums**: [without it](<5/media/smeared-drums-before.flac>), [with it](<5/media/smeared-drums.flac>). The hits blur into a cloud that hangs behind the beat. Set to: Region 1: up to 12 kHz, blur 1.5 s, delay 0 dB, reverb send -3 dB.

## See it

- [Boxes are drawn on the spectrum and given gating, pitch and delay](<https://www.youtube.com/watch?v=oR_kEVNZ6RA>), by Olivier Doaré

## Good for

- Echoes on the highs while the rest stays dry
- Sending a melody and its background separate ways
- Repeats that climb an octave each time
- Freezing or blurring one part of a sound

## What it offers

- Up to eight regions, drawn by hand
- A stereo delay for each
- Gate, compress or limit within a region
- Pitch, freeze and blur
- Dirt before, inside or after the delay
- Presets for the whole and for one region

## Its main controls

| Control | What it does |
| --- | --- |
| R2 Time L | Lengthens the left echo time of region 2. |
| R2 Time R | Lengthens the right echo time of region 2. |
| R2 Pitch | Raises the pitch of what region 2 catches. |
| R2 Transpose Semitones | Sets a higher pitch step for region 2's transposing. |
| R2 Blur Time | Smears region 2 over a longer time. |
| R2 Freeze | Holds what region 2 is hearing. |

## Facts

|  |  |
| --- | --- |
| Maker | FX-Mechanics |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Delay, Spectral, Reverb |
| Licence | [AGPL-3.0-or-later](<https://github.com/odoare/SpectralDede/blob/v0.2.1/LICENSE>) |
| Version | 0.2.1, of 2026-12-19 |
| Manual | [github.com/odoare/SpectralDede/blob/v0.2.1/readme.md](<https://github.com/odoare/SpectralDede/blob/v0.2.1/readme.md>) |
| Source | [github.com/odoare/SpectralDede](<https://github.com/odoare/SpectralDede>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/odoare/SpectralDede](<https://github.com/odoare/SpectralDede>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 53 MB |
| Package | `klang/spectral-dede`, revision 5 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It is young: this is version 0.2.
- At the default settings it works about 43 ms behind, which your program makes up for in playback. Its Live engine avoids that delay, but has no pitch, freeze or blur.
- In your plugin list it is called SpectralDede.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `SpectralDede-macOS-universal.zip` from [github.com/odoare/SpectralDede/releases/download/v0.2.1/SpectralDede-macOS-universal.zip](<https://github.com/odoare/SpectralDede/releases/download/v0.2.1/SpectralDede-macOS-universal.zip>), 36 MB<br>SHA-256 `0260f7db0f1871235e082ee51b31e278e3739f94164ed423de3b0fdf571e8a04`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `SpectralDede.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `SpectralDede.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `SpectralDede.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `SpectralDede.clap` | SpectralDede | `com.fx-mechanics.SpectralDede` | 0.2.1 | By no developer (ad-hoc) |
| `SpectralDede.component` | SpectralDede | `61756678:44454445:46584d45` | 0.2.1 | By no developer (ad-hoc) |
| `SpectralDede.vst3` | SpectralDede | `abcdef019182faeb46584d4544454445` | 0.2.1 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

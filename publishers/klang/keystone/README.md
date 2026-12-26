<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Keystone

**Pitch correction for a voice, fast enough to sing through.**

![A tall black window with blue light rings: key and scale menus at the top, a half-round tuning meter with a red needle, two large knobs and rows of buttons below.](<2/media/window.webp>)

*The half-round meter shows the note being sung and how far off it is.*

For keeping a singer in tune, from a light touch to the hard, stepped effect. Choose the key and the scale, sing, and watch on the meter where each note lands.

Retune decides how quickly a note is pulled into place, and Humanize lets slides and long notes breathe. Consonants and breaths pass almost untouched.

There is a live mode with very little delay and a studio mode that follows moving notes more closely. Two harmony voices, transposing and a control for the size of the throat are in the settings at the side.

## Hear it

- **Hard tuning**: [without it](<2/media/hard-tuning-before.flac>), [with it](<2/media/hard-tuning.flac>). The slides between notes turn into sudden steps. Set to: Retune Speed 0 ms, Humanize 0 %.
- **Octave below**: [without it](<2/media/octave-below-before.flac>), [with it](<2/media/octave-below.flac>). A second voice sings an octave under the lead. Set to: Harmony Voice 1 Octave down, Harmony Level 75 %.

## Good for

- Keeping a singer in tune while they sing
- The hard, stepped voice effect
- Adding harmony voices to a lead

## What it offers

- Live and studio modes
- Keeps the voice’s character when shifted
- Choose your own notes for a scale
- Two harmony voices
- Share key and scale between tracks

## Its main controls

| Control | What it does |
| --- | --- |
| Key | Chooses the key that notes are pulled toward. |
| Scale | Chooses which notes of the key are allowed. |
| Retune Speed | Higher values pull notes into place more slowly. |
| Humanize | Lets slides and long notes breathe more. |
| Harmony Voice 1 | Chooses the interval of the first added harmony voice. |
| Harmony Level | Makes the harmony voices louder. |
| Throat | Changes the apparent size of the singer's throat. |

## Facts

|  |  |
| --- | --- |
| Maker | deadlyAman |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Vocals, Pitch |
| Licence | [AGPL-3.0](<https://github.com/deadlyAman/keystone/blob/v1.1.0/LICENSE>) |
| Parts under other terms | JUCE 9: AGPL-3.0 |
| Version | 1.1.0, of 2026-12-23 |
| Website | [github.com/deadlyAman/keystone](<https://github.com/deadlyAman/keystone>) |
| Source | [github.com/deadlyAman/keystone](<https://github.com/deadlyAman/keystone>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/deadlyAman/keystone](<https://github.com/deadlyAman/keystone>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 62 MB |
| Package | `klang/keystone`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- The maker has not yet tried it in a music program on a real Mac.
- Choosing notes from a keyboard does not work in Logic Pro, only in hosts that load the VST3.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Keystone-1.1.0-macOS.zip` from [github.com/deadlyAman/keystone/releases/download/v1.1.0/Keystone-1.1.0-macOS.zip](<https://github.com/deadlyAman/keystone/releases/download/v1.1.0/Keystone-1.1.0-macOS.zip>), 47 MB<br>SHA-256 `2c090ff20997fc8108fe6385b76468e10811dfe393b1051c2c3339f16dc2d653`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Keystone.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Keystone.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Keystone.component` | Keystone | `61756678:4b797374:446c616d` | 1.1.0 | By no developer (ad-hoc) |
| `Keystone.vst3` | Keystone | `abcdef019182faeb446c616d4b797374` | 1.1.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

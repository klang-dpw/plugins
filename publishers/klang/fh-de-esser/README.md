<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FH De-Esser

**Softens sharp S sounds without making a singer lisp.**

![A dark window with green accents: a moving history of hiss level with green reduction bars and a dashed threshold line, a spectrum with a highlighted range, and knobs below.](<2/media/window.webp>)

*Green bars show how much is turned down; drag the dashed line to set the threshold.*

![A light window with a white level history and dashed green threshold line on top, a green detection curve over grey bars in the middle and green-ringed knobs below.](<2/media/window-2.webp>)

*Drag the HP and LP handles to say which range counts as hiss.*

A de-esser for single voices and for whole mixes. You see the level of the hissing range and how much it is turned down, and drag the threshold right on that picture.

Drag two handles to say which range counts as hiss. It can turn down the whole signal for a moment, or only the upper band.

Vocal mode judges the hiss against the rest of the voice, and the other mode suits groups and mixes. You can listen to what the detector hears and add a short lookahead.

## Hear it

- **Solo voice**: [without it](<2/media/solo-voice-before.flac>), [with it](<2/media/solo-voice.flac>). The sharp S sounds are held back. Set to: Threshold -60 dB, Range 14 dB, High-Pass 4 kHz, Process Split.
- **Studio cymbals**: [without it](<2/media/studio-cymbals-before.flac>), [with it](<2/media/studio-cymbals.flac>). The hiss of the cymbals dips while the drums carry on. Set to: Mode Allround, Process Split, High-Pass 6 kHz, Threshold -45 dB, Range 18 dB.

## Good for

- A lead vocal with piercing esses
- A rap vocal that sits up front
- Cymbals that need smoothing
- A mix with too much hiss in the top

## What it offers

- Vocal and allround modes
- Full band or split processing
- Detection range you drag over the spectrum
- Lookahead up to 10 ms
- Factory presets, A and B, undo

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Turning it up means only stronger hiss gets turned down. |
| Range | Allows the hiss to be turned down further. |
| High-Pass | Raises the lowest frequency that counts as hiss. |
| Low-Pass | Raises the highest frequency that counts as hiss. |
| Process | Chooses whether the whole signal or only the upper band ducks. |
| Listen | Lets you hear what the detector hears. |

## Facts

|  |  |
| --- | --- |
| Maker | Faderhaus |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Dynamics, Vocals, Mastering |
| Licence | [AGPL-3.0](<https://github.com/Faderhaus-vst/fh-de-esser/blob/v0.1.3/LICENSE>) |
| Parts under other terms | Source Sans 3 font: OFL-1.1 |
| Version | 0.1.3, of 2026-12-24 |
| Source | [github.com/Faderhaus-vst/fh-de-esser](<https://github.com/Faderhaus-vst/fh-de-esser>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Faderhaus-vst/fh-de-esser](<https://github.com/Faderhaus-vst/fh-de-esser>) |
| Looked at for what it does | A reviewer, version 0.1.3 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 45 MB |
| Package | `klang/fh-de-esser`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- An early version, numbered below 1.0.
- The maker calls its Mac versions a beta.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `FHDe-Esser-Mac.component.zip` from [github.com/Faderhaus-vst/fh-de-esser/releases/download/v0.1.3/FHDe-Esser-Mac.component.zip](<https://github.com/Faderhaus-vst/fh-de-esser/releases/download/v0.1.3/FHDe-Esser-Mac.component.zip>), 10 MB<br>SHA-256 `27f4aacbf691a0cacba14b6a03f7ae1badb3d0878e65dd1334a9e7c0281228aa`
   - Apple silicon and Intel: `FHDe-Esser-Mac.vst3.zip` from [github.com/Faderhaus-vst/fh-de-esser/releases/download/v0.1.3/FHDe-Esser-Mac.vst3.zip](<https://github.com/Faderhaus-vst/fh-de-esser/releases/download/v0.1.3/FHDe-Esser-Mac.vst3.zip>), 10 MB<br>SHA-256 `365a898735129d6067d5ff7446499925af78813f3679646240c4c8d763be378e`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FH De-Esser.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FH De-Esser.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FH De-Esser.component` | FH De-Esser | `61756678:44657373:50626179` | 0.1.3 | By no developer (ad-hoc) |
| `FH De-Esser.vst3` | FH De-Esser | `abcdef019182faeb5062617944657373` | 0.1.3 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

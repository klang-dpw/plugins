<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FH Sampler

**Slices a song or loop onto pads, finds its key and tempo and splits out stems.**

![A dark sampler window with a coloured waveform cut into sixteen numbered slices, knobs for the chosen pad and two rows of coloured pads.](<2/media/window.webp>)

*A loop sliced across sixteen pads*

For turning a song or loop into something you can play. It finds the key and tempo, cuts the file into 16 or 32 pads for MIDI, and can split it into vocals, melody, bass and drums.

Slices can follow the hits, a grid, distinct sounds or chance, and you can drag every cut by hand. Each pad has its own level, filter, envelope, pitch, tempo and reverse.

The whole kit can be transposed and locked to your project’s tempo. A pad can be dragged out as a WAV file into your project.

## Good for

- A loop chopped up into a new beat
- A song whose vocal you want to play in pieces
- A break retuned to fit your track

## What it offers

- Key and tempo detection you can correct
- Four ways of slicing, 16 or 32 pads
- Time stretch or tape style speed per pad
- Stem buttons for vocals, melody, bass and drums
- Drag a pad out as WAV

## Its main controls

| Control | What it does |
| --- | --- |
| Pads | Cuts the file into 32 slices instead of 16. |
| Key | Transposes the whole kit up by semitones. |
| Detune | Tunes the kit upward in fine steps. |
| Tempo Sync | Switched on, locks the kit to your project's tempo. |
| Play Mode | Chooses whether a slice plays while held, once through, or onward. |

## Facts

|  |  |
| --- | --- |
| Maker | Faderhaus |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Sampler, Drums |
| Licence | [AGPL-3.0](<https://github.com/Faderhaus-vst/fh-sampler/blob/v1.0.0/LICENSE>) |
| Parts under other terms | htdemucs model weights (downloaded, not shipped): NOASSERTION; Source Sans 3 font: OFL-1.1 |
| Version | 1.0.0, of 2026-12-25 |
| Source | [github.com/Faderhaus-vst/fh-sampler](<https://github.com/Faderhaus-vst/fh-sampler>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Faderhaus-vst/fh-sampler](<https://github.com/Faderhaus-vst/fh-sampler>) |
| Looked at for what it does | A reviewer, version 1.0.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 49 MB |
| Package | `klang/fh-sampler`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Needs a separate sound library, 84 MB, which it downloads itself.
- It is silent until you load a sound file.
- The first click on a stem button downloads a model of about 84 MB. A quick separation without it works right away.
- The better separation needs a processor with AVX2, so on Apple silicon expect only the quick one.
- A project remembers where your file is, not the audio itself. Separated stems are kept in a cache of up to 3 GB.
- The maker calls its Mac versions a beta.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `FHSampler-Mac.component.zip` from [github.com/Faderhaus-vst/fh-sampler/releases/download/v1.0.0/FHSampler-Mac.component.zip](<https://github.com/Faderhaus-vst/fh-sampler/releases/download/v1.0.0/FHSampler-Mac.component.zip>), 11 MB<br>SHA-256 `3a7320a853f7337728e526e3189db07fb58d6e3ac27e9d46c99ae06cada85eb5`
   - Apple silicon and Intel: `FHSampler-Mac.vst3.zip` from [github.com/Faderhaus-vst/fh-sampler/releases/download/v1.0.0/FHSampler-Mac.vst3.zip](<https://github.com/Faderhaus-vst/fh-sampler/releases/download/v1.0.0/FHSampler-Mac.vst3.zip>), 11 MB<br>SHA-256 `d1c329ba87cd8397e39e03bc441ee07925a9803f95842ef2cb7bf6170e3315b0`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FH Sampler.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FH Sampler.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FH Sampler.component` | FH Sampler | `61756d75:536d706c:50626179` | 1.0.0 | By no developer (ad-hoc) |
| `FH Sampler.vst3` | FH Sampler | `abcdef019182faeb50626179536d706c` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

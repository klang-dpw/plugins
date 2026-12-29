<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# NAM On Steroids

**A neural amp model player with oversampling and stereo.**

![A dark panel with red accents: six round knobs in a row, switches and a tone stack picker beneath, level meters at both sides and two file rows at the bottom.](<3/media/window.webp>)

*Load a model and a cabinet response in the two rows at the bottom.*

For playing guitar or bass through captured amps and pedals, with more control than a plain player. Load a model and a cabinet response, and run it at a higher rate to reduce harsh artefacts.

Input, gate, three tone controls and output surround the model. The tone section can be one of many circuit styles, placed before or after the model, with low and high cuts to finish.

In stereo you can load a different model and cabinet on each side. Oversampling goes up to 32 times and can use several processor cores. No models or cabinets are included.

## See it

- [The maker goes through every control and plays guitar through it](<https://www.youtube.com/watch?v=-2hG_MEqobk>), by The Tone Scientist

## Good for

- Playing guitar or bass through captured amps
- Running two different amps in stereo
- Taming harsh highs with more oversampling

## What it offers

- Loads neural amp models and cabinet responses
- Oversampling up to 32x
- Two chains for stereo
- Many styles of tone controls, before or after the model
- Tuner and noise gate
- Presets with MIDI control

## Its main controls

| Control | What it does |
| --- | --- |
| Input | Drives the loaded model harder. |
| Threshold | Raises the level a sound needs to open the noise gate. |
| Bass | Adds more low end. |
| Middle | Brings the mids forward. |
| Treble | Adds more top end. |
| Oversampling | Runs the model at a higher rate, using more processor power. |
| Low Cut | Removes more of the low end. |
| Output | Raises the final level. |

## Facts

|  |  |
| --- | --- |
| Maker | The Tone Scientist |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Amp, Guitar, Bass, Distortion |
| Licence | [MIT](<https://github.com/DLC86/NAM-Oversampler/blob/v2.3.6/LICENSE>) |
| Copyright | Copyright (c) 2022 Steven Atkinson |
| Parts under other terms | iPlug2: Zlib; NeuralAmpModelerCore: MIT; Eigen: MPL-2.0 |
| Version | 2.3.6, of 2026-12-16 |
| Source | [github.com/DLC86/NAM-Oversampler](<https://github.com/DLC86/NAM-Oversampler>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/DLC86/NAM-On-Steroids](<https://github.com/DLC86/NAM-On-Steroids>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 11 MB |
| Package | `klang/nam-on-steroids`, revision 3 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It has no amp sound until you load a model, which you have to get yourself.
- High oversampling takes a lot of processor power.
- It asks GitHub for a newer version when its window opens, and there is no switch to turn that off.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `NAM.On.Steroids-v2.3.6-mac.zip` from [github.com/DLC86/NAM-On-Steroids/releases/download/v2.3.6/NAM.On.Steroids-v2.3.6-mac.zip](<https://github.com/DLC86/NAM-On-Steroids/releases/download/v2.3.6/NAM.On.Steroids-v2.3.6-mac.zip>), 11 MB<br>SHA-256 `75c602dadd535c2a3925803d8dcec71b27b272b76ae1db29787768a4690cb990`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `NAM On Steroids.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `NAM On Steroids.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `NAM On Steroids.component` | NAM On Steroids | `61756d66:3159456f:54545363` | 2.3.6 | By no developer (ad-hoc) |
| `NAM On Steroids.vst3` | NAM On Steroids | `f2aee70d00de4f4e545453633159456f` | 2.3.6 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

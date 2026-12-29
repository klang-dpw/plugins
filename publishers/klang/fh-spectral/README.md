<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FH Spectral

**A spectral compressor that tames harsh spots band by band.**

![A dark window with green accents: a spectrum with two dashed thresholds and region edges, green bars for the cut in each band, two small EQ curves and knobs below.](<2/media/window.webp>)

*The green bars under the spectrum show how far each band is turned down.*

![A light window with a green spectrum and two dashed thresholds, gain change bars, a green sidechain EQ and blue output EQ, and ringed knobs below.](<2/media/window-2.webp>)

*The two small EQs set where it listens hardest and how the result is balanced.*

For smoothing a sharp vocal, a ringing snare or a crowded mix without turning the whole thing down. It listens in up to 64 bands and lowers only the ones that poke out.

It can react to level, like a compressor, or to resonances that stand above their neighbours. It can also lift quiet detail from below, and two small EQs set where it listens hardest and how the result is balanced.

You can limit it to one part of the spectrum, let it learn that part by listening, and press Delta to hear only what it takes away.

## Hear it

- **Levelled voice**: [without it](<2/media/levelled-voice-before.flac>), [with it](<2/media/levelled-voice.flac>). Loud tones sink and quiet ones rise until they lie closer together. Set to: Creative - Spectral Flatten, Mix 50 %.
- **Studio drums**: [without it](<2/media/studio-drums-before.flac>), [with it](<2/media/studio-drums.flac>). Quiet detail between the hits is lifted. Set to: Drums - Open Up Drums, Up Ratio 3 :1, Max Boost 18 dB.

## Good for

- A vocal with sharp, piercing moments
- Cymbals or guitars that ring in one spot
- A mix where quiet detail gets buried
- A dull recording with a few loud resonances

## What it offers

- Up to 64 bands, with no phase shift
- Downward and upward compression
- Level or resonance detection
- Sidechain EQ and output EQ
- Stereo, mid and side modes
- Delta, solo and Learn

## Its main controls

| Control | What it does |
| --- | --- |
| Down Threshold | Turning it up means only stronger peaks are lowered. |
| Down Ratio | Lowers the bands that poke out more firmly. |
| Max Cut | Allows each band to be lowered further. |
| Detection | Chooses reacting to level or to resonances above their neighbours. |
| Up Ratio | Lifts quiet detail from below more strongly. |
| Delta | Lets you hear only what is taken away. |
| Mix | Brings in more of the processed sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Faderhaus |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Spectral, Compressor, Dynamics |
| Licence | [AGPL-3.0](<https://github.com/Faderhaus-vst/fh-spectral/blob/v0.1.3/LICENSE>) |
| Parts under other terms | Source Sans 3: OFL-1.1 |
| Version | 0.1.3, of 2026-12-24 |
| Source | [github.com/Faderhaus-vst/fh-spectral](<https://github.com/Faderhaus-vst/fh-spectral>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Faderhaus-vst/fh-spectral](<https://github.com/Faderhaus-vst/fh-spectral>) |
| Looked at for what it does | A reviewer, version 0.1.3 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 45 MB |
| Package | `klang/fh-spectral`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- The Mac version is new. Its maker calls it beta and says it has not yet been tried in a DAW.
- An early version, numbered 0.1.
- It adds about 43 ms of latency at 48 kHz, so it is for mixing and not for playing live.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `FHSpectral-Mac.component.zip` from [github.com/Faderhaus-vst/fh-spectral/releases/download/v0.1.3/FHSpectral-Mac.component.zip](<https://github.com/Faderhaus-vst/fh-spectral/releases/download/v0.1.3/FHSpectral-Mac.component.zip>), 10 MB<br>SHA-256 `67d7b54143d832c67308b62a68f8fbc86ae52c5752607269269cb06049172767`
   - Apple silicon and Intel: `FHSpectral-Mac.vst3.zip` from [github.com/Faderhaus-vst/fh-spectral/releases/download/v0.1.3/FHSpectral-Mac.vst3.zip](<https://github.com/Faderhaus-vst/fh-spectral/releases/download/v0.1.3/FHSpectral-Mac.vst3.zip>), 10 MB<br>SHA-256 `c94bf423023e837db43307648192856e0bc7bd0d950b607de3d8d325384cb235`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FH Spectral.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FH Spectral.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FH Spectral.component` | FH Spectral | `61756678:53706374:50626179` | 0.1.3 | By no developer (ad-hoc) |
| `FH Spectral.vst3` | FH Spectral | `abcdef019182faeb5062617953706374` | 0.1.3 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FH Limiter 2

**A mastering limiter with six styles, true peak limiting and loudness metering.**

![A dark window with red accents: a scrolling level history with red gain reduction, a round loudness meter at the right, a large Gain knob and a row of smaller knobs.](<2/media/window.webp>)

*Red dips in the history show what is turned down; the loudness meter is at the right.*

![A light window with a white level history, a red-ringed loudness meter at the right and red knobs in a row below.](<2/media/window-2.webp>)

*Set a target under the loudness meter and press Learn to find the gain.*

For the last step on a mix, or for catching peaks on drums, bass and voice. You raise the gain, set the ceiling, and watch the loudness meter and a scrolling picture of what is being turned down.

Six styles change how the limiter lets go, from clean to forceful. Before it you can lift quiet passages, bring out drum hits or round off peaks with a soft clipper, and a Learn button listens to the input and sets the gain for a target loudness.

True peak limiting watches the peaks between samples. Oversampling, dither and a listen mode at matched level are there for the final export.

## Hear it

- **Studio drums**: [without it](<2/media/studio-drums-before.flac>), [with it](<2/media/studio-drums.flac>). The peaks are held down, and what lies between them gets louder. Set to: Gain 15 dB, Style Aggressive, Release 80 ms.
- **Solo voice**: [without it](<2/media/solo-voice-before.flac>), [with it](<2/media/solo-voice.flac>). The quiet words come up towards the loud ones. Set to: Gain 18 dB, Upward 10 dB, Style Dynamic.

## Good for

- A master that needs to reach a streaming loudness
- A drum bus with peaks that stick out
- A vocal whose loudest words jump
- A final export that needs dither

## What it offers

- Six limiting styles
- True peak limiting and oversampling up to 8x
- LUFS metering with a target and Learn
- Upward compression, transient boost and soft clip
- Dither with noise shaping
- Unity listen to hear only what limiting changes

## Its main controls

| Control | What it does |
| --- | --- |
| Gain | Drives the sound harder into the limiter, making it louder. |
| Ceiling | Raises the highest level the output may reach. |
| Style | Changes how the limiter lets go, from clean to forceful. |
| Release | Makes the limiter take longer to let go. |
| Upward | Lifts the quiet passages. |
| Transients | Brings out drum hits. |
| Soft Clip | Rounds off peaks before the limiter. |

## Facts

|  |  |
| --- | --- |
| Maker | Faderhaus |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Limiter, Mastering, Dynamics, Metering |
| Licence | [AGPL-3.0](<https://github.com/Faderhaus-vst/fh-limiter-2/blob/v0.1.2/LICENSE>) |
| Parts under other terms | Source Sans 3: OFL-1.1 |
| Version | 0.1.2, of 2026-12-24 |
| Source | [github.com/Faderhaus-vst/fh-limiter-2](<https://github.com/Faderhaus-vst/fh-limiter-2>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Faderhaus-vst/fh-limiter-2](<https://github.com/Faderhaus-vst/fh-limiter-2>) |
| Looked at for what it does | A reviewer, version 0.1.2 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 45 MB |
| Package | `klang/fh-limiter-2`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- The Mac version is new. Its maker calls it beta and says it has not yet been tried in a DAW.
- An early version, numbered 0.1.
- The limiter looks ahead and so adds latency; it is meant for mixing and mastering more than for playing live.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `FHLimiter2-Mac.component.zip` from [github.com/Faderhaus-vst/fh-limiter-2/releases/download/v0.1.2/FHLimiter2-Mac.component.zip](<https://github.com/Faderhaus-vst/fh-limiter-2/releases/download/v0.1.2/FHLimiter2-Mac.component.zip>), 10 MB<br>SHA-256 `d97ca59ceb3ebae182f0318bafff54b298535c4f43d2bca792373bf210f567dc`
   - Apple silicon and Intel: `FHLimiter2-Mac.vst3.zip` from [github.com/Faderhaus-vst/fh-limiter-2/releases/download/v0.1.2/FHLimiter2-Mac.vst3.zip](<https://github.com/Faderhaus-vst/fh-limiter-2/releases/download/v0.1.2/FHLimiter2-Mac.vst3.zip>), 10 MB<br>SHA-256 `e21c38ea811b015ce972bb04893cd8f1c2746e144838733970fd8a663e44e143`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FH Limiter 2.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FH Limiter 2.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FH Limiter 2.component` | FH Limiter 2 | `61756678:4c6d7432:50626179` | 0.1.2 | By no developer (ad-hoc) |
| `FH Limiter 2.vst3` | FH Limiter 2 | `abcdef019182faeb506261794c6d7432` | 0.1.2 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

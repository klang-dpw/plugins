<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# WSTD DLAY

**A rough little delay that can bounce from side to side.**

![A small dark window with a plum title bar. In one row are a green time knob, a sync switch, a blue ringed feedback knob, a red cross knob and an olive mix knob.](<2/media/window.webp>)

*Time, sync, feedback, cross and mix stand in one row.*

For echoes on voices, guitars or synths that are meant to be heard. Set the time by hand or lock it to your song, and cross the sides for a ping-pong.

Time runs from 50 milliseconds to 5 seconds. With sync on, you choose a multiple or a fraction of your DAW’s tempo instead.

Feedback sets how long the echoes last, and Cross moves them from plain stereo toward a full swap between left and right. A mix knob sets the echoes against the dry sound.

## Hear it

- **Bouncing piano**: [without it](<2/media/bouncing-piano-before.flac>), [with it](<2/media/bouncing-piano.flac>). Echoes of the piano cross between the two sides. Set to: Cross 100.000000, Feedback 50.000000, Time 300.000000, Mix 45.000000.
- **Echoing voice**: [without it](<2/media/echoing-voice-before.flac>), [with it](<2/media/echoing-voice.flac>). Short repeats follow each phrase. Set to: Time 219.999985, Feedback 45.000000, Mix 40.000000.

## Good for

- Echoes on a voice meant to be heard
- Ping-pong repeats on guitar or synth
- Delays locked to the song's tempo

## What it offers

- 50 ms to 5 seconds
- Tempo sync
- Feedback
- Cross control for ping-pong
- Dry and wet mix

## Its main controls

| Control | What it does |
| --- | --- |
| Time | Puts more time between the echoes. |
| Sync | Locks the echo time to your song's tempo. |
| Feedback | Makes the echoes last longer. |
| Cross | Swaps more of the echoes between left and right. |
| Mix | Brings up more echo against the dry sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Wasted Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Delay |
| Licence | [GPL-3.0](<https://github.com/wasted-audio/wstd-dlay/blob/v1.1.1/LICENSE>) |
| Parts under other terms | DISTRHO Plugin Framework: ISC; hvcc and heavylib: GPL-3.0 |
| Version | 1.1.1, of 2025-12-09 |
| Website | [wasted.audio/software/wstd\_dlay](<https://wasted.audio/software/wstd_dlay>) |
| Source | [github.com/wasted-audio/wstd-dlay](<https://github.com/wasted-audio/wstd-dlay>) |
| Formats | CLAP, VST3 |
| Its maker also has | VST2, LV2 |
| Oldest macOS | 10.12 |
| Newer versions are looked for at | [github.com/Wasted-Audio/wstd-dlay](<https://github.com/Wasted-Audio/wstd-dlay>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 6 MB |
| Package | `klang/wstd-dlay`, revision 2 |

## Good to know

- No Audio Unit version. On a Mac it comes as VST3, CLAP and VST2.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `wstd-dlay-v1.1.1-macos-universal.pkg` from [github.com/Wasted-Audio/wstd-dlay/releases/download/v1.1.1/wstd-dlay-v1.1.1-macos-universal.pkg](<https://github.com/Wasted-Audio/wstd-dlay/releases/download/v1.1.1/wstd-dlay-v1.1.1-macos-universal.pkg>), 6 MB<br>SHA-256 `ee69f6bec1714ea1768628178f5778c5435507fa0a8e7aebb6cbcbc97cb6e3d2`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `WSTD_DLAY.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `WSTD_DLAY.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `WSTD_DLAY.clap` | WSTD DLAY | `audio.wasted.wstd_dlay` | 1.0 | Signed and notarized, team `M564KTZDUP` |
| `WSTD_DLAY.vst3` | WSTD DLAY | `2046504473616c63fe218fab00000000` | 1.0 | Signed and notarized, team `M564KTZDUP` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

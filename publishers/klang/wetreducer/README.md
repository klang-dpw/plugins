<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# WetReducer

**Rebuilds a sound from a few simple tones for a lo-fi, robotic voice.**

![The WetReducer window: a wide beige rack panel with five coloured band knobs, switches for voices and response, and a note strip with draggable handles.](<1/media/wetreducer.webp>)

For odd, chip like and vocoder like versions of voices, synths and loops. It listens in five bands and replaces what it hears with plain sine or square waves tuned to the nearest note.

Choose how many voices it may use, how quickly it follows, and how loud each band is. Solo a band to hear what it is doing.

Drag the handles on the note strip to move the borders between bands. Simple material such as a single voice gives the clearest result.

## What it offers

- Five bands
- Sine or square tones snapped to notes
- One to eight voices
- Slow or fast tracking
- Solo for each band

## Facts

|  |  |
| --- | --- |
| Maker | Yonie |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Lo-fi, Sound design |
| Licence | [MIT](<https://github.com/yonie/wetreducer/blob/v1.0.1/LICENSE>) |
| Copyright | Copyright (c) 2026 Ronald Klarenbeek (Yonie) |
| Version | 1.0.1, of 2026-11-20 |
| Website | [wetvst.com/wetreducer/](<https://wetvst.com/wetreducer/>) |
| Source | [github.com/yonie/wetreducer](<https://github.com/yonie/wetreducer>) |
| Formats | AU, VST3 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/yonie/WetReducer](<https://github.com/yonie/WetReducer>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 24 MB |
| Package | `klang/wetreducer`, revision 1 |

## Good to know

- It delays the sound by 8192 samples, about 170 ms at 48 kHz, so it is not for live playing.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `WetReducer-v1.0.1.zip` from [github.com/yonie/WetReducer/releases/download/v1.0.1/WetReducer-v1.0.1.zip](<https://github.com/yonie/WetReducer/releases/download/v1.0.1/WetReducer-v1.0.1.zip>), 13 MB<br>SHA-256 `4335b7bae97d16c0dca96670a95fb6d1bde47cf8758b22c555fa639992fdd267`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `WetReducer.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `WetReducer.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `WetReducer.component` | WetReducer | `61756678:57726564:57657456` | 1.0.1 | Signed and notarized, team `SPNA68C4PK` |
| `WetReducer.vst3` | WetReducer | `47fe5f00820f48d9b73918bea26b7c13` | 1.0.1.0 | Signed and notarized, team `SPNA68C4PK` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

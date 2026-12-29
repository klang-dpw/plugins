<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ST DC

**A drum compressor that changes its engine to suit each part of the kit.**

![The ST DC window set to snare, with a level history showing gain reduction, a ring of drum part buttons and a row of knobs.](<2/media/window.webp>)

*The snare engine at work: the purple shows how far each hit is turned down.*

![The drum view listing the bus, kick, snare, tom and overhead tracks, each with its compressor’s knobs and history.](<2/media/window-2.webp>)

*The drum view, with the compressor of every track on one screen.*

Tell it whether the track is a kick, snare, tom, cymbals, room, reverb or the whole drum bus, and it loads a fitting compressor with a starting point. From there you adjust to taste.

The engines cover a clean bus design for the whole kit, a punchy one for kick, fast and aggressive ones for snare, toms and room, a slow optical one for cymbals and a soft tube style one for reverb returns. Any engine can be used on any part.

A saturation stage, parallel mix and sidechain filter are built in, and a drum view shows every track that has ST DC on it.

## Hear it

- **Studio drums**: [without it](<2/media/studio-drums-before.flac>), [with it](<2/media/studio-drums.flac>). The kit's hits are held down and pulled together. Set to: Threshold -32 dB, Ratio 6:1, Attack 20 ms, Release 120 ms, Auto Gain On.
- **Room drums**: [without it](<2/media/room-drums-before.flac>), [with it](<2/media/room-drums.flac>). The quiet sound between hits rises. Set to: Drum Part Room, Threshold -36 dB, Ratio 10:1, Drive 40%, Auto Gain On.

## Good for

- A drum bus that needs glue
- A kick or snare that needs more snap
- A room mic crushed for size
- Overheads that should stay smooth

## What it offers

- Engines for seven parts of the kit
- Tube, tape and transformer drive
- Parallel mix and auto gain
- Sidechain high-pass and external input
- Level, knee and spectrum displays
- A view of all drum tracks together

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Raising it leaves more of the signal uncompressed. |
| Ratio | Holds back peaks above the threshold more firmly. |
| Attack | Lets more of each hit through before compressing. |
| Release | Takes longer to let go after each hit. |
| Drive | Adds more tube, tape or transformer saturation. |
| Mix | Raises the share of compressed signal against the dry one. |
| Side-Chain High-Pass | Makes the detector ignore more of the low end. |

## Facts

|  |  |
| --- | --- |
| Maker | Stokarski Studios |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Compressor, Drums, Dynamics, Saturation |
| Licence | [AGPL-3.0](<https://github.com/davidstokarski/st-dc/blob/v0.3.8/LICENSE>) |
| Parts under other terms | ST Shell: AGPL-3.0; JUCE 9: AGPL-3.0; Inter typeface: OFL-1.1 |
| Version | 0.3.8, of 2026-12-26 |
| Website | [www\.stokarskistudios.com](<https://www.stokarskistudios.com>) |
| Source | [github.com/davidstokarski/st-dc](<https://github.com/davidstokarski/st-dc>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/davidstokarski/st-dc](<https://github.com/davidstokarski/st-dc>) |
| Looked at for what it does | A reviewer, version 0.3.8 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 37 MB |
| Package | `klang/st-dc`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Looks for a new version of itself, each time it opens. You can turn this off in its settings.
- An early version, 0.3.8.
- The drum view works only when the host runs the ST plugins in the same process.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ST-DC-0.3.8-macOS.zip` from [github.com/davidstokarski/st-dc/releases/download/v0.3.8/ST-DC-0.3.8-macOS.zip](<https://github.com/davidstokarski/st-dc/releases/download/v0.3.8/ST-DC-0.3.8-macOS.zip>), 16 MB<br>SHA-256 `95e9c7281b9d2a163d78ab07c3020fa7d703ff3c0fbf15da66fdcb22d7b31960`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ST DC.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ST DC.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ST DC.component` | ST DC | `61756678:53746463:53744175` | 0.3.8 | By no developer (ad-hoc) |
| `ST DC.vst3` | ST DC | `abcdef019182faeb5374417553746463` | 0.3.8 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

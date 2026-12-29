<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# TopModel

**A synthesizer that builds each note from a model of something struck, plucked or bowed.**

![A dark window with a drawn vibrating line across the top, below it panels for exciter, resonator, body, pickup, preamp, modulation and reverb with coloured knobs and graphs, and a keyboard.](<6/media/window.webp>)

*The top drawing shows the vibrating body, with the hammer and pickup marked on it.*

![A dark window with a blue string, a hammer and a pickup, and panels for body, preamp, tape delay and reverb.](<6/media/more-1.webp>)

*A string struck by a hammer, with the body, pickup and effects that follow it.*

For keys, plucked strings, mallets, basses and drones that answer to how hard you play. You choose what excites the sound, what vibrates and what it sits in, and every note is computed as you play it.

Hit, pick, bow or shower a string, tine, bar, skin or plate with grains. Put it in a body, or load a recording of your own as one, and pick how it is picked up. Preamp, modulation and reverb finish it.

Each section draws what it does, and you can drag the drawing to change it. There are 265 presets to start from.

## Hear it

- **Slapped bass**: [listen](<6/media/slapped-bass.flac>), [the notes](<6/media/slapped-bass.mid>). A low plucked line with short, hard notes. Set to: Slap Carbon. Recorded with version 1.1.0.
- **Wooden bars**: [listen](<6/media/wooden-bars.flac>), [the notes](<6/media/wooden-bars.mid>). Struck bars over a marimba resonator, soft and hard. Set to: Exciter Type Strike, Resonator Type Free Bar, Body Type Marimba Resonator, Exciter Hardness 0.55, Decay Time 2, Reverb Mix 0.22. Recorded with version 1.1.0.
- **Bowed string**: [listen](<6/media/bowed-string.flac>), [the notes](<6/media/bowed-string.mid>). A bowed string draws a slow line. Set to: Exciter Type Bow, Resonator Type String, Body Type Violin Body, Pickup Type Microphone, Reverb Mix 0.25. Recorded with version 1.1.0.

## Good for

- Keys and mallets that respond to how hard you play
- Plucked strings and basses with a physical feel
- Bowed drones that change while they ring
- Building instruments that could not exist in real life

## What it offers

- Four exciters and seven kinds of vibrating body
- Morph from one resonator into another while it rings
- Strings that pass vibration to each other
- MPE, tuning files and shared microtuning
- Right-click MIDI learn
- 265 presets

## Its main controls

| Control | What it does |
| --- | --- |
| Exciter Type | Chooses whether the sound is struck, plucked, bowed or showered. |
| Resonator Type | Chooses what vibrates, such as a string or a plate. |
| Exciter Hardness | Makes the exciter harder. |
| Decay Time | Lets each note ring longer. |
| Brightness | Brings out more of the high partials. |
| Body Mix | Lets you hear more of the body around the resonator. |
| Morph | Moves the sound from one resonator towards the second. |
| Reverb Mix | Adds more reverb. |

## Facts

|  |  |
| --- | --- |
| Maker | mtyas |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Physical modelling |
| Licence | [GPL-3.0](<https://github.com/mtyas/TopModel/blob/v1.2.0/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0 |
| Version | 1.2.0, of 2026-12-26 |
| Manual | [github.com/mtyas/TopModel/blob/v1.1.0/docs/MANUAL.md](<https://github.com/mtyas/TopModel/blob/v1.1.0/docs/MANUAL.md>) |
| Source | [github.com/mtyas/TopModel](<https://github.com/mtyas/TopModel>) |
| Formats | CLAP, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 26.0 |
| Newer versions are looked for at | [github.com/mtyas/TopModel](<https://github.com/mtyas/TopModel>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 49 MB |
| Package | `klang/topmodel`, revision 6 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- There is no Audio Unit, only VST3, CLAP and a standalone app, so some hosts will not load it.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `TopModel-macOS.zip` from [github.com/mtyas/TopModel/releases/download/v1.2.0/TopModel-macOS.zip](<https://github.com/mtyas/TopModel/releases/download/v1.2.0/TopModel-macOS.zip>), 27 MB<br>SHA-256 `0302b45e8c37040f5277ebc9cd699e3f0c90bcc0448bed67899ab45127417a34`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `TopModel.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `TopModel.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `TopModel.clap` | TopModel | `com.mtyas.topmodel` | 1.2.0 | By no developer (ad-hoc) |
| `TopModel.vst3` | TopModel | `abcdef019182faeb4d74796154704d64` | 1.2.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# TONE3000

**Play amp and cabinet captures from an online library or from your own files.**

![A black window with a row of empty dashed slots, each with a plus, joined by a white line. Below are knobs for input, gate, bass, middle, treble and output, and a spread button. Level meters run down both sides.](<1/media/window.webp>)

*Each plus adds a capture or cabinet to the signal chain, above the gate and tone knobs.*

For guitar and bass through captured amps, pedals and cabinets. Search the TONE3000 library from inside the plug-in once you have signed in, or drop your own capture and impulse response files onto it without an account.

Stack several captures and cabinet responses into one chain, each with its own EQ, level and mix, and drag them into the order you want. In stereo you can run two chains that split and join again.

A noise gate, a tone stack, a tuner and a pitch shifter for dropped tunings sit around the chain. Presets are plain files, so they are easy to back up or move to another computer.

## Hear it

- **Dropped tuning**: [without it](<1/media/dropped-tuning-before.flac>), [with it](<1/media/dropped-tuning.flac>). The same playing comes out five semitones lower, with no capture loaded. Set to: pitchEnabled On, pitchSemitones -5.
- **Scooped riff**: [without it](<1/media/scooped-riff-before.flac>), [with it](<1/media/scooped-riff.flac>). The middle drops away while the lows and highs grow. Set to: toneBass 8, toneMid 1.5, toneTreble 7.5.

## See it

- [An amp chain is built from nothing and played on guitar](<https://www.youtube.com/watch?v=8WJwUBTOnMA>), by WolfBeyond
- [A walk through signing in, loading captures and building a chain](<https://www.youtube.com/watch?v=phd3HFVuPGQ>), by Music for Miles

## Good for

- Playing guitar or bass through captured amps
- Loading your own capture and cabinet files
- Building a chain of pedals, amp and cabinet
- Playing along in a dropped tuning

## What it offers

- Amp captures and cabinet impulse responses in one chain
- Online library search inside the plug-in, after signing in
- Loads your own .nam and .wav files without an account
- Single or stereo chains with undo and presets
- Noise gate, tone stack, pitch shift and tuner

## Its main controls

| Control | What it does |
| --- | --- |
| inputLevel | Sends a stronger signal into the chain. |
| gateThreshold | Silences more of the quiet noise between notes. |
| toneBass | Adds more low end. |
| toneMid | Brings the middle of the sound forward. |
| toneTreble | Adds more high end. |
| pitchSemitones | Shifts the pitch up in semitones when the pitch shifter is on. |
| outputLevel | Makes the whole output louder. |

## Facts

|  |  |
| --- | --- |
| Maker | TONE3000 |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Guitar, Amp, Bass, Effects |
| Licence | [MIT](<https://github.com/tone-3000/tone3000-plugin/blob/v0.0.14/LICENSE>) |
| Copyright | Copyright (c) 2026 TONE3000 |
| Parts under other terms | JUCE 9: AGPL-3.0; NeuralAmpModelerCore: MIT; nam-a2-engine: MIT |
| Version | 0.0.14, of 2026-12-15 |
| Website | [www\.tone3000.com/plugin](<https://www.tone3000.com/plugin>) |
| Manual | [www\.tone3000.com/guides/tone3000-plugin](<https://www.tone3000.com/guides/tone3000-plugin>) |
| Source | [github.com/tone-3000/tone3000-plugin](<https://github.com/tone-3000/tone3000-plugin>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone, AAX |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/tone-3000/tone3000-plugin](<https://github.com/tone-3000/tone3000-plugin>) |
| Looked at for what it does | A reviewer, version 0.0.14 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 134 MB |
| Package | `klang/tone3000`, revision 1 |

## Before it is installed

- Sends usage reports to TONE3000 (www\.tone3000.com), each time it opens. It can’t be turned off.

## Good to know

- Needs a separate sound library, which you get from its maker.
- Reads numbers that tell your Mac from others.
- Looks for a new version of itself, each time it opens. It can’t be turned off.
- It makes no amp sound until you load a capture or an impulse response. The online library needs a free sign-in with TONE3000 in your browser; your own files work without one.
- Your own capture files must be in the newer A2 form of .nam. Older captures are refused.
- Signed in, your searches, favourites and downloads go to TONE3000. If you use search by sound, the recording you pick is uploaded to TONE3000 as soon as you choose it.
- An early version. There is an open report of heavy distortion with some captures.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `TONE3000-v0.0.14-macos-universal.pkg` from [github.com/tone-3000/tone3000-plugin/releases/download/v0.0.14/TONE3000-v0.0.14-macos-universal.pkg](<https://github.com/tone-3000/tone3000-plugin/releases/download/v0.0.14/TONE3000-v0.0.14-macos-universal.pkg>), 83 MB<br>SHA-256 `803cbf97d9aca03a72e710a9a0836678328a4d048c5acd7d04585ccf1ea22cf0`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `TONE3000.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `TONE3000.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `TONE3000.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `TONE3000.clap` | TONE3000 | `com.tone3000.plugin` | 0.0.14 | Signed and notarized, team `9R6MK6TH25` |
| `TONE3000.component` | TONE3000 | `61756d66:54334b30:54465446` | 0.0.14 | Signed and notarized, team `9R6MK6TH25` |
| `TONE3000.vst3` | TONE3000 | `abcdef019182faeb5446544654334b30` | 0.0.14 | Signed and notarized, team `9R6MK6TH25` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

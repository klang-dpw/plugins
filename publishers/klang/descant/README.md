<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Descant

**A vocoder and vocal harmonizer that sings along to the notes you play.**

![A dark grey window with cream knobs and orange lettering: input and carrier on top, mix at the right, a keyboard with marked notes, orange vocoder band bars, four harmony voices and a double section.](<2/media/window.webp>)

*The keyboard in the middle shows your note and the harmonies, above the vocoder's orange bands.*

![The same dark panel with cream knobs, divided into Input, Carrier, Mix, Notes, Vocoder, Harmony and Double sections, with a preset bar on top.](<2/media/window-2.webp>)

*Each section is boxed and labelled, from input at the top left to double at the bottom right.*

For singers with a keyboard at hand: your words shape a synth, while up to four harmony voices and a double sing with you in your own voice. You can play the notes, or let it follow the note you sing.

Put it on the track your microphone comes in on. The vocoder has its own carrier synth, and can also use another track through the sidechain. The harmony voices can follow the chord you hold, move by steps in a key, or sing exactly the notes you play.

A hold button keeps a chord after you let go, and Freeze holds a vowel so you can play it from the keys. There are 20 presets to start from, and you can save your own.

## Hear it

- **Sung harmonies**: [without it](<2/media/sung-harmonies-before.flac>), [with it](<2/media/sung-harmonies.flac>). Extra voices in the key sing along with the singer. Set to: Harmony Mode SCALE, Key A#, Scale MINOR, Voice 1 Interval UP 2, Voice 1 Level 85%, Voice 2 Level 70%, Vocoder OFF, Dry 0 dB.
- **Voice as synth**: [without it](<2/media/voice-as-synth-before.flac>), [with it](<2/media/voice-as-synth.flac>). The words come out of a synth that follows the voice. Set to: Carrier VOICE, Bands 32, Consonants 65%.
- **Doubled vocal**: [without it](<2/media/doubled-vocal-before.flac>), [with it](<2/media/doubled-vocal.flac>). One voice spreads into several takes, left and right. Set to: Vocoder OFF, Dry 0 dB, Double 100%, Double Loose 60%, Double Width 100%.

## Good for

- A lead vocal that needs backing singers
- Spoken or sung lines turned into synth chords
- Live singing with chords played by one hand
- Drones made from a held vowel

## What it offers

- Vocoder with 8 to 40 bands
- Carrier from keys, your own voice or another track
- Up to four harmony voices and a double
- Chord, scale and exact note harmony
- Vowel freeze and chord hold
- 20 factory presets

## Its main controls

| Control | What it does |
| --- | --- |
| Vocoder | Makes the synth that speaks your words louder. |
| Harmony | Makes the harmony voices louder. |
| Voice 1 Level | Brings the first harmony voice in louder. |
| Carrier | Chooses whether keys, your voice or another track carries the words. |
| Formant | Changes who seems to be singing without changing the notes. |
| Bands | More bands make the vocoded words clearer. |
| Double | Adds two late, slightly detuned copies of your voice. |
| Dry | Brings your own unprocessed voice into the mix. |

## Facts

|  |  |
| --- | --- |
| Maker | Joel Taddei |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Vocals, Pitch |
| Licence | [AGPL-3.0](<https://github.com/taddeimania/descant/blob/v0.1.1/LICENSE>) |
| Version | 0.1.1, of 2026-11-12 |
| Manual | [github.com/taddeimania/descant/blob/v0.1.1/docs/Descant-Getting-Started.pdf](<https://github.com/taddeimania/descant/blob/v0.1.1/docs/Descant-Getting-Started.pdf>) |
| Source | [github.com/taddeimania/descant](<https://github.com/taddeimania/descant>) |
| Formats | VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/taddeimania/descant](<https://github.com/taddeimania/descant>) |
| Looked at for what it does | A reviewer, version 0.1.1 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 9 MB |
| Package | `klang/descant`, revision 2 |

## Good to know

- An early version, 0.1.1.
- It needs a microphone. Route MIDI notes to it too, unless the carrier is your own voice or the sidechain.
- The harmony voices arrive about 10 to 25 ms after you sing.
- Use headphones, or the microphone picks up the vocoder and harmonies from your speakers.
- It comes only as VST3.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Descant-0.1.1-macOS.zip` from [github.com/taddeimania/descant/releases/download/v0.1.1/Descant-0.1.1-macOS.zip](<https://github.com/taddeimania/descant/releases/download/v0.1.1/Descant-0.1.1-macOS.zip>), 4 MB<br>SHA-256 `a5c049a4df9fe81786d5d968320ead70d7f5db9779659d14878a04921b3506ff`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Descant.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Descant.vst3` | Descant | `abcdef019182faeb5461646444736374` | 0.1.1 | Signed and notarized, team `38R2SDRD6J` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

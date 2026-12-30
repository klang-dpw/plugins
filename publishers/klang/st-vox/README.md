<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ST Vox

**A whole vocal chain in one window, from pitch correction to harmonies and echoes.**

![The ST Vox window showing the sung notes on a pitch grid, with cards for tuning, gate, tone shaping, de-esser and EQ below.](<3/media/window.webp>)

*Pitch correction at work on a sung line.*

![The harmonies page with a lead voice in the middle and four pairs of voices spread from left to right.](<3/media/window-2.webp>)

*Placing the harmony voices.*

![The effects page with delay, reverb, modulation and doubler cards side by side.](<3/media/window-3.webp>)

*Delay and reverb behind the voice.*

For getting a voice ready without stacking a row of plugins. Tune it, clean it, shape it, compress it, then add harmony voices that follow the song’s key or a MIDI keyboard.

Correction covers tuning, a gate, an automatic tone EQ, a de-esser, an EQ, a compressor and saturation, in the order you choose with tuning first. Four pairs of harmony voices can follow the key or the notes you play.

Behind them are delay, reverb, modulation and a doubler. A tracking mode lowers the delay while you record, and a short listen can find the key for you.

## Hear it

- **Sung harmonies**: [without it](<3/media/echoing-voice-before.flac>), [with it](<3/media/sung-harmonies.flac>). Two more voices sing a third and a fifth above, in key. Set to: Root A#, Scale Natural Minor, two harmonies on, a 3rd and a 5th up, at −5 dB.
- **Echoing voice**: [without it](<3/media/echoing-voice-before.flac>), [with it](<3/media/echoing-voice.flac>). Echoes and reverb trail behind each phrase. Set to: Delay On, Delay Feedback 40%, Delay Main Vocal Mix 35%, Reverb On, Reverb Decay 2.5 s.

## See it

- [Pitch correction, harmonies and effects are set on a vocal](<https://www.youtube.com/watch?v=_LdMezYESKI>), by Stokarski Studios

## Good for

- A lead vocal that needs one finished chain
- Quick backing harmonies for a demo
- Gentle or hard tuning on a sung take
- Spoken voice that needs cleaning and levelling

## What it offers

- Pitch correction with key detection
- Gate, tone match, de-esser, EQ, compressor and saturation
- Eight harmony voices by key or MIDI
- Delay, reverb, modulation and doubler
- Tracking and mixing latency modes
- A picture for every module that you can work in

## Its main controls

| Control | What it does |
| --- | --- |
| Tune Attack | Corrects the pitch more firmly. |
| Shape Amount | Applies more of the automatic tone shaping. |
| Saturation Drive | Adds more saturation to the voice. |
| Harmonies Level | Makes the harmony voices louder. |
| Delay Feedback | Adds more repeats to the echo. |
| Reverb Decay | Lets the reverb ring for longer. |

## Facts

|  |  |
| --- | --- |
| Maker | Stokarski Studios |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Vocals, Pitch, Effects, Dynamics |
| Plugins in it | ST Vox, ST Vox (MIDI) |
| Licence | [AGPL-3.0](<https://github.com/davidstokarski/st-vox/blob/v0.3.9/LICENSE>) |
| Parts under other terms | ST Shell: AGPL-3.0; JUCE 9: AGPL-3.0; Inter typeface: OFL-1.1 |
| Version | 0.3.9, of 2026-12-26 |
| Website | [www\.stokarskistudios.com](<https://www.stokarskistudios.com>) |
| Source | [github.com/davidstokarski/st-vox](<https://github.com/davidstokarski/st-vox>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/davidstokarski/st-vox](<https://github.com/davidstokarski/st-vox>) |
| Looked at for what it does | A reviewer, version 0.3.9 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 46 MB |
| Package | `klang/st-vox`, revision 3 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Looks for a new version of itself, each time it opens. You can turn this off in its settings.
- An early version, 0.3.9.
- Mixing mode adds about 70 ms of latency at 48 kHz. Switch to Tracking while you record.
- In an Audio Unit host, playing the harmonies from MIDI needs the second entry, ST Vox (MIDI).

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ST-Vox-0.3.9-macOS.zip` from [github.com/davidstokarski/st-vox/releases/download/v0.3.9/ST-Vox-0.3.9-macOS.zip](<https://github.com/davidstokarski/st-vox/releases/download/v0.3.9/ST-Vox-0.3.9-macOS.zip>), 19 MB<br>SHA-256 `5ff1eecebe88d6b3639767becf788d38ce0dd1df78bdb4da46462082999d5896`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ST Vox.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ST Vox.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ST Vox.component` | ST Vox | `61756678:53747678:53744175` | 0.3.9 | By no developer (ad-hoc) |
| `ST Vox.component` | ST Vox (MIDI) | `61756d66:53747678:53744175` | 0.3.9 | By no developer (ad-hoc) |
| `ST Vox.vst3` | ST Vox | `abcdef019182faeb5374417553747678` | 0.3.9 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

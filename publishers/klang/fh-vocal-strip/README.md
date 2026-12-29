<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FH Vocal Strip

**A whole vocal chain in one plugin, from noise removal to limiter.**

![A dark window with a row of eleven module tiles on top and the pitch correction module open below, with a tuning meter, knobs and a small keyboard.](<2/media/window.webp>)

*The chain, with pitch correction open.*

![The FH Vocal Strip window: a row of module tiles above the controls of the selected module.](<2/media/window-2.webp>)

*Its light colours, with the modules in a row*

For getting a voice to sit right without building a chain by hand. Eleven modules run in a fixed order, and presets for rap, pop, rock and speech set all of them at once.

The chain holds denoise, gate, pitch correction, EQ, de-esser, compressor, saturation, ensemble, delay, reverb and limiter. Each is a full plugin of its own: click its tile to open its controls, or switch it off.

A single switch moves between Live, with low latency for singing, and Recording, with better quality for mixing. Your sound stays the same either way.

## Hear it

- **Tuned voice**: [without it](<2/media/tuned-voice-before.flac>), [with it](<2/media/tuned-voice.flac>). Each sung note snaps to the B flat minor scale. Set to: Tune On, Tune Key Bb, Tune Scale Minor, Tune Speed 0 ms.
- **Voice with space**: [without it](<2/media/voice-with-space-before.flac>), [with it](<2/media/voice-with-space.flac>). A plate reverb trails after each phrase. Set to: Reverb 2 On, Reverb 2 Room Type Plate, Reverb 2 Mix 40 %, Reverb 2 Decay 3 s.
- **Many voices**: [without it](<2/media/many-voices-before.flac>), [with it](<2/media/many-voices.flac>). The single singer is spread into several detuned voices. Set to: Ensemble On, Ensemble Voices 8, Ensemble Detune 70 %.

## Good for

- A rap or pop vocal finished in one place
- A podcast voice with room noise and uneven level
- Singing through effects while you record

## What it offers

- Eleven modules in one window
- Includes pitch correction, EQ and reverb
- Presets for rap, pop, rock and speech
- Live and Recording modes
- Total latency shown and reported to the host

## Its main controls

| Control | What it does |
| --- | --- |
| Vocal Denoise Strength | Removes more of the noise behind the voice. |
| Vocal Gate Threshold | Raises the level the voice must reach to open the gate. |
| Tune Speed | Pulls notes into tune more slowly and gently. |
| De-Esser Range | Lets the de-esser turn sharp s sounds down further. |
| Vocal Compressor Ratio | Holds loud notes down harder. |
| Reverb 2 Mix | Adds more reverb around the voice. |
| Vocal Limiter Gain | Pushes the voice harder into the limiter for more level. |

## Facts

|  |  |
| --- | --- |
| Maker | Faderhaus |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Vocals, Effects, Pitch, Dynamics |
| Licence | [AGPL-3.0](<https://github.com/Faderhaus-vst/fh-vocal-strip/blob/v1.0.4/LICENSE>) |
| Parts under other terms | Source Sans 3: OFL-1.1 |
| Version | 1.0.4, of 2026-12-25 |
| Source | [github.com/Faderhaus-vst/fh-vocal-strip](<https://github.com/Faderhaus-vst/fh-vocal-strip>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Faderhaus-vst/fh-vocal-strip](<https://github.com/Faderhaus-vst/fh-vocal-strip>) |
| Looked at for what it does | A reviewer, version 1.0.4 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 50 MB |
| Package | `klang/fh-vocal-strip`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- The Mac version is new. Its maker calls it beta and says it has not yet been tried in a DAW.
- Even in Live mode, pitch correction adds about 20 ms of latency. Switch it off if that bothers you while singing.
- The order of the modules is fixed.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `FHVocalStrip-Mac.component.zip` from [github.com/Faderhaus-vst/fh-vocal-strip/releases/download/v1.0.4/FHVocalStrip-Mac.component.zip](<https://github.com/Faderhaus-vst/fh-vocal-strip/releases/download/v1.0.4/FHVocalStrip-Mac.component.zip>), 11 MB<br>SHA-256 `000705d918acf65af0933dbe4cb375daf40f6c634de567d0259cca1a1fa1ae80`
   - Apple silicon and Intel: `FHVocalStrip-Mac.vst3.zip` from [github.com/Faderhaus-vst/fh-vocal-strip/releases/download/v1.0.4/FHVocalStrip-Mac.vst3.zip](<https://github.com/Faderhaus-vst/fh-vocal-strip/releases/download/v1.0.4/FHVocalStrip-Mac.vst3.zip>), 11 MB<br>SHA-256 `d85d21d9fbed206709070a38d9ad20e73d93758bc48dab87b9f7b6d68e1e3916`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FH Vocal Strip.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FH Vocal Strip.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FH Vocal Strip.component` | FH Vocal Strip | `61756678:56737472:50626179` | 1.0.4 | By no developer (ad-hoc) |
| `FH Vocal Strip.vst3` | FH Vocal Strip | `abcdef019182faeb5062617956737472` | 1.0.4 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

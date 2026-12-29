<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# REEV-R

**Convolution reverb with a drawable envelope on the send and the tail.**

![A black window with blue-violet accents: a small impulse response view at the upper left, two rows of knobs beside it, and a large graph below with a rising white curve over the waveform.](<6/media/window.webp>)

*The large curve is the drawn pattern; the small view at left shows the impulse response.*

For a tail that ducks under the kick, a swell that leads into a vocal, or a gate that keeps time. Load an impulse response of your own, and draw what goes into the reverb and what comes out.

REEV-R loads impulse responses and lets you stretch, trim, reverse and equalize them. What sets it apart is the pattern editor. One envelope controls what reaches the reverb and another controls what comes out.

Draw a ducked tail for a kick, a reverse swell into a vocal or a rhythmic gate. Twelve patterns can be switched by MIDI notes.

## Hear it

- **Room on drums**: [without it](<6/media/stretched-drum-space-before.flac>), [with it](<6/media/room-on-drums.flac>). A room tail follows each drum hit. Set to: DryWet Mix 0.35.
- **Stretched drum space**: [without it](<6/media/stretched-drum-space-before.flac>), [with it](<6/media/stretched-drum-space.flac>). The same impulse stretched, so the space lasts longer. Set to: DryWet Mix 0.4, IR Stretch 0.6.

## See it

- [Envelopes drawn and impulses browsed while the reverb plays](<https://www.youtube.com/watch?v=Fhw7hYklZO8>), by Elektronick Musick
- [A walk through the knobs, the drawn envelopes and the impulse list](<https://www.youtube.com/watch?v=byoNihHKQQI>), by CoinxDaProducer

## Good for

- Ducking a reverb tail under the kick
- Reverse swells leading into a vocal
- Rhythmic gated reverb in time with the song
- Using your own impulse responses

## What it offers

- Convolution with your own impulse responses
- Stretch, trim, reverse, attack and decay
- Equalizer for tone and for decay
- Drawable envelopes before and after the reverb
- Twelve patterns switched by MIDI
- Audio and MIDI triggers

## Its main controls

| Control | What it does |
| --- | --- |
| DryWet Mix | Brings the reverb forward against the dry sound. |
| IR Stretch | Stretches the impulse response longer. |
| Pre-Delay | Leaves a longer gap before the reverb starts. |
| Width | Spreads the reverb wider in stereo. |

## Facts

|  |  |
| --- | --- |
| Maker | tiagolr |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Reverb, Modulation |
| Licence | [GPL-3.0](<https://github.com/tiagolr/reevr/blob/v1.4.0/LICENSE>) |
| Version | 1.4.0, of 2026-01-22 |
| Website | [github.com/tiagolr/reevr](<https://github.com/tiagolr/reevr>) |
| Source | [github.com/tiagolr/reevr](<https://github.com/tiagolr/reevr>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/tiagolr/reevr](<https://github.com/tiagolr/reevr>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 32 MB |
| Package | `klang/reev-r`, revision 6 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- The Audio Unit fails Apple's validation tool on Intel (a parameter does not keep its value), so Logic Pro may refuse it. The VST3 works.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `reevr-macos-v1.4.0.zip` from [github.com/tiagolr/reevr/releases/download/v1.4.0/reevr-macos-v1.4.0.zip](<https://github.com/tiagolr/reevr/releases/download/v1.4.0/reevr-macos-v1.4.0.zip>), 19 MB<br>SHA-256 `92e069e942ac0f286169b32d0fd175483a10e07da6470a3582c93cc8a741c9e3`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `REEV-R.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `REEV-R.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `REEV-R.component` | REEV-R | `61756d66:72656576:54696c72` | 1.4.0 | By no developer (ad-hoc) |
| `REEV-R.vst3` | REEV-R | `abcdef019182faeb54696c7272656576` | 1.4.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

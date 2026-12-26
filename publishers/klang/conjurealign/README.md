<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ConjureAlign

**Lines up two microphones that heard the same thing at different moments.**

![A dark window with a status line and green Capture button, a sand-coloured waveform in the upper graph, a lower graph with one tall peak, and controls along the bottom.](<2/media/window.webp>)

*The single peak in the lower graph marks the time offset that was detected.*

For a close and a room mic on an amp or a drum that sound thin together. Put it on the later track, send it the other one, press Capture while the song plays, and it moves the track into place.

It listens to both for a few seconds, finds the time between them to a fraction of a sample, and flips the polarity if that fits better. It can move a track earlier as well as later.

You see both waveforms overlaid and slide into line, with a graph marking the match it found. A trim control is there if your ears want it a little different.

## Good for

- Close and room mics that sound thin together
- Two drum microphones that fight each other
- An amp recorded from two distances

## What it offers

- Finds the offset by itself
- Fractions of a sample
- Automatic polarity
- Moves a track earlier or later
- Overlaid waveforms and match graph
- Manual trim

## Its main controls

| Control | What it does |
| --- | --- |
| Capture | Switched on, it listens to both tracks and finds the offset. |
| Manual Trim | Nudges the track later, on top of the offset it found. |
| Polarity | Chooses whether polarity is picked automatically, kept normal or flipped. |
| Max Shift | Allows for tracks that lie farther apart in time. |
| Alignment On | Switches the time correction on. |

## Facts

|  |  |
| --- | --- |
| Maker | ConjureDSP |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Utility, Mastering |
| Licence | [GPL-3.0](<https://github.com/michaeljancsy/ConjureAlign/blob/v1.4.2/LICENSE>) |
| Parts under other terms | nih-plug: ISC; vst3-sys: GPL-3.0; clap-wrapper: MIT; Apple AudioUnitSDK: Apache-2.0 |
| Version | 1.4.2, of 2026-11-25 |
| Website | [github.com/michaeljancsy/ConjureAlign](<https://github.com/michaeljancsy/ConjureAlign>) |
| Source | [github.com/michaeljancsy/ConjureAlign](<https://github.com/michaeljancsy/ConjureAlign>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 10.12 |
| Newer versions are looked for at | [github.com/michaeljancsy/ConjureAlign](<https://github.com/michaeljancsy/ConjureAlign>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 46 MB |
| Package | `klang/conjurealign`, revision 2 |

## Good to know

- It delays the sound by up to 200 ms, depending on how far apart the tracks may lie. The host makes up for it.
- Needs the other track sent to its sidechain.
- On first opening it asks whether it may share usage and crash data, and whether it may check for new versions. Both are off unless you say yes, and can be changed under the gear button.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ConjureAlign-1.4.2-macOS.pkg` from [github.com/michaeljancsy/ConjureAlign/releases/download/v1.4.2/ConjureAlign-1.4.2-macOS.pkg](<https://github.com/michaeljancsy/ConjureAlign/releases/download/v1.4.2/ConjureAlign-1.4.2-macOS.pkg>), 21 MB<br>SHA-256 `90904a8e27e9da2a33b4a961de3f02616a485a306e1a2e534f69e0660d988bdf`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ConjureAlign.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `ConjureAlign.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ConjureAlign.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ConjureAlign.clap` | ConjureAlign | `com.michaeljancsy.conjure-align` | 1.4.2 | Signed and notarized, team `A4R63LAVLS` |
| `ConjureAlign.component` | ConjureAlign | `61756678:414c474e:434f4e4a` | 1.4.2 | Signed and notarized, team `A4R63LAVLS` |
| `ConjureAlign.vst3` | ConjureAlign | `4d4a616e637379436f6e6a72416c676e` | 1.4.2 | Signed and notarized, team `A4R63LAVLS` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# CA-72

**A circuit model of a three-oscillator synth from the early 1970s, with a few additions.**

![A wide black synthesizer panel in a wooden frame, with knobs and coloured switches above and a lower strip with voice, stereo and output controls.](<1/media/ca-72-0.webp>)

*The plug-in window with the voice and stereo page*

![The same black panel in its wooden frame, with a playable piano keyboard in the lower half.](<1/media/ca-72-1.webp>)

*The separate app with its keyboard shown*

For fat basses, singing leads and drifting brass with the knobs of an old American monosynth. It plays one note like the original, or chords with a whole instrument behind every key.

The voice was worked out from the circuit drawings of the hardware, so the oscillators, mixer, filter and contours behave as parts of one machine. Turning the output back into the input is as much part of it as the filter.

Around it are things the original did not have: up to ten voices, unison, stereo spread, drive, an arpeggiator, macros, velocity and expressive controllers. A separate app is included, which can also run your own effects after the synth.

## Good for

- Bass lines that need weight
- Lead melodies with glide and vibrato
- Brass and pads played as chords
- Learning how a classic synth is patched

## What it offers

- Three oscillators and a ladder-style filter
- One note, up to ten voices, or unison
- Arpeggiator and macros
- Per-note expression and MIDI Learn
- Three quality levels
- Factory presets and your own

## Facts

|  |  |
| --- | --- |
| Maker | Idle Foundry |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Analog, Bass |
| Licence | [GPL-3.0-or-later](<https://github.com/idlefoundry/ca-72/blob/v0.3.2/LICENSE>) |
| Parts under other terms | URW Gothic (panel lettering): AGPL-3.0 |
| Version | 0.3.2, of 2026-11-05 |
| Manual | [github.com/idlefoundry/ca-72/blob/v0.3.2/docs/quick-start.md](<https://github.com/idlefoundry/ca-72/blob/v0.3.2/docs/quick-start.md>) |
| Source | [github.com/idlefoundry/ca-72](<https://github.com/idlefoundry/ca-72>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/idlefoundry/ca-72](<https://github.com/idlefoundry/ca-72>) |
| Looked at for what it does | A reviewer, version 0.3.2 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 112 MB |
| Package | `klang/ca-72`, revision 1 |

## Good to know

- Looks for a new version of itself, when you ask it to.
- The higher quality levels and many voices are very heavy on the processor. ULTRA does not keep up in real time on most computers.
- An open issue reports that HI and ULTRA with several voices can drop notes even when your host shows no overload.
- The installer places the plug-ins for all users of the computer and also offers a separate app.
- The separate app can let an AI agent control it through a connection on your own computer. This is off until you allow it.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `CA-72-0.3.2-macOS.pkg` from [github.com/idlefoundry/ca-72/releases/download/v0.3.2/CA-72-0.3.2-macOS.pkg](<https://github.com/idlefoundry/ca-72/releases/download/v0.3.2/CA-72-0.3.2-macOS.pkg>), 131 MB<br>SHA-256 `786d1176101bb70741caefeb485f21e51d08f63cb311fd9bcc4067e378ca87ad`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `CA-72.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `CA-72.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `CA-72.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `CA-72.clap` | CA-72 | `com.idlefoundry.ca-72` | 0.3.2 | Signed and notarized, team `3JA8JUZ36W` |
| `CA-72.component` | CA-72 | `61756d75:43413732:49646c46` | 0.3.2 | Signed and notarized, team `3JA8JUZ36W` |
| `CA-72.vst3` | CA-72 | `49646c65466f756e6472794341373221` | 0.3.2 | Signed and notarized, team `3JA8JUZ36W` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

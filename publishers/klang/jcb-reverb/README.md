<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBReverb

**A stereo reverb with its own EQ and compressor for the tail.**

![A wide, low window shading from purple to teal. Reverb knobs sit left, a glowing green waveform in the middle, dimmed EQ knobs right, and level meters at both ends.](<2/media/window.webp>)

*Reverb knobs are on the left, filters on top and the tail's EQ on the right.*

For rooms and long tails on voices, instruments or a mix bus. The echo sound can be shaped with a three-band EQ and a compressor without adding other plugins.

It is a classic digital reverb design with controls for size, early reflections, damping and stereo width. Freeze holds the tail as a pad that goes on.

The EQ and compressor work only on the reverb, and a pump option lets the compressor move it. A display shows the spectrum or waveform, and you can compare two settings.

## Hear it

- **Clear voice**: [without it](<2/media/clear-voice-before.flac>), [with it](<2/media/clear-voice.flac>). A long tail with its lows cut follows the words. Set to: Filters On, HPF 500, Size 3.00, Dry/Wet 45%.
- **Pumping room**: [without it](<2/media/pumping-room-before.flac>), [with it](<2/media/pumping-room.flac>). The room swells and ducks around the hits. Set to: Comp On, Pump On, Threshold -36.0, Ratio 10.0, Size 2.50, Dry/Wet 45%.

## Good for

- Long tails on a voice without mud
- Shaping the reverb without extra plugins
- Rooms that pump with the drums
- Holding a tail as a pad

## What it offers

- Size, reflections and damping
- Three-band EQ on the tail
- Compressor on the tail, with pump
- Freeze
- Factory and user presets
- A/B and undo

## Its main controls

| Control | What it does |
| --- | --- |
| Dry/Wet | Brings in more reverb and less dry sound. |
| Size | Makes the room larger and the tail longer. |
| Damping | Darkens the tail by damping it more. |
| HPF | Removes more low end when the filters are on. |
| Reflections | Sets how much of the early reflections you hear. |
| Ratio | Makes the compressor hold the tail down harder. |
| Freeze | Holds the tail so it goes on as a pad. |

## Facts

|  |  |
| --- | --- |
| Maker | Juan Carlos Blancas |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Reverb |
| Licence | [GPL-3.0](<https://github.com/cjitter/JCBReverb/blob/v1.0.2/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; gen\~ exported code: GPL-3.0; json-parser: BSD-2-Clause |
| Version | 1.0.2, of 2025-12-18 |
| Source | [github.com/cjitter/JCBReverb](<https://github.com/cjitter/JCBReverb>) |
| Formats | AU, VST3 |
| Its maker also has | AAX |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/cjitter/JCBReverb](<https://github.com/cjitter/JCBReverb>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 52 MB |
| Package | `klang/jcb-reverb`, revision 2 |

## Good to know

- The hover help starts in Spanish. A button at the bottom switches it to English.
- Needs macOS 12 or later, though the maker’s page says older.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `JCBReverb-Installer.dmg` from [github.com/cjitter/JCBReverb/releases/download/v1.0.2/JCBReverb-Installer.dmg](<https://github.com/cjitter/JCBReverb/releases/download/v1.0.2/JCBReverb-Installer.dmg>), 35 MB<br>SHA-256 `604d00333d5307a893c5dac4aab139027f62999543bba8765bd7b58b40b744cd`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `JCBReverb.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `JCBReverb.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `JCBReverb.component` | JCBReverb | `61756678:436f4536:436f6556` | 1.0.2 | Signed and notarized, team `R76A24RPN2` |
| `JCBReverb.vst3` | JCBReverb | `abcdef019182faeb436f6556436f4536` | 1.0.2 | Signed and notarized, team `R76A24RPN2` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

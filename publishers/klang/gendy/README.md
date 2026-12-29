<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# GENDY

**A synth whose waveform wanders a little with every cycle.**

![A cream window with rounded panels in blue, pink, green, purple and yellow: a waveform with green points at top left, a field with one orange dot at top right and large knobs below.](<6/media/window.webp>)

*Watch the points of the waveform; the dot in the pink field sets how far they drift.*

![A colourful window with a grid: sources such as LFO, envelope and velocity on the left, targets along the top, dots where they meet.](<6/media/more-1.webp>)

*What moves what: put a dot where a source meets a target.*

![Six small copies of the window in different colours, from sky blue to dark, white, orange and purple.](<6/media/more-2.webp>)

*Six colour themes come with it.*

For drones that breathe, uneasy pads and notes that crumble into noise. You see one cycle of the wave, and its points take a small random step each time round.

Keep the steps tiny and the tone only seems alive; let them grow and it breaks up. You pull a dot across a field to say how far time and height may drift, choose how the randomness behaves, and freeze the wave when you like it.

A second wave can bend the first one. The modulation page moves nearly everything, five effects follow, and a drone can hold while you play over it. It is built on an idea from the early days of computer music.

## Hear it

- **Breathing pad**: [listen](<6/media/breathing-pad.flac>), [the notes](<6/media/breathing-pad.mid>). The tone shifts slightly while each chord is held. Set to: Attack 600 ms, Release 3 s, Evolution 55%. Recorded with version 1.2.2.
- **Breaking apart**: [listen](<6/media/breaking-apart.flac>), [the notes](<6/media/breaking-apart.mid>). A held fifth roughens as the wave wanders further. Set to: Time drift 70%, Amplitude drift 70%, Evolution 80%, Probability Cauchy. Recorded with version 1.2.2.

## See it

- [Presets play while points, walks and barriers are changed](<https://www.youtube.com/watch?v=V3UkVUlkzYE>), by SpaceKidLabs
- [Modulation is patched on its own page, then the sound list opens](<https://www.youtube.com/watch?v=6pOduDPGoPM>), by SpaceKidLabs

## Good for

- Drones that keep changing by themselves
- Uneasy pads for tense scenes
- Notes that crumble into noise
- Exploring chance and chaos as sound

## What it offers

- A waveform that keeps changing
- Several kinds of chance and chaos
- Second oscillator, bending the first in seven ways
- Modulation grid, seven by fourteen
- Drone beside sixteen voices
- Five effects

## Its main controls

| Control | What it does |
| --- | --- |
| Time drift | Lets the wave's points wander further in time each cycle. |
| Amplitude drift | Lets the wave's points wander further in height each cycle. |
| Evolution | Makes the changing of the waveform more pronounced. |
| Breakpoints | Adds more points to the waveform. |
| Roundness | Curves the lines between the points more. |
| Tone | Lets more highs through. |
| Release | Lets notes fade longer after the keys are let go. |

## Facts

|  |  |
| --- | --- |
| Maker | SpaceKidLabs |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Ambient, Sound design |
| Licence | [GPL-3.0-or-later](<https://github.com/SpacekidLabs/gendy/blob/v1.3.0/LICENSE>) |
| Parts under other terms | MTS-ESP client: LicenseRef-MTS-ESP |
| Version | 1.3.0, of 2026-12-26 |
| Website | [spacekidlabs.com/tools/gendy](<https://spacekidlabs.com/tools/gendy>) |
| Manual | [spacekidlabs.com/tools/gendy/manual](<https://spacekidlabs.com/tools/gendy/manual>) |
| Source | [github.com/SpacekidLabs/gendy](<https://github.com/SpacekidLabs/gendy>) |
| Formats | CLAP, VST3 |
| Its maker also has | AU |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/SpacekidLabs/gendy](<https://github.com/SpacekidLabs/gendy>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 20 MB |
| Package | `klang/gendy`, revision 6 |

## Good to know

- When its window opens it asks spacekidlabs.com, at most about once a day, whether a newer version is out, sending the plugin’s name and that it runs on a Mac. To turn it off, click “Stop checking” on the notice that then appears.
- Some music programs wall plugins off, so presets you save there may not show up in other programs.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `GENDY-1.3.0-universal.pkg` from [github.com/SpacekidLabs/gendy/releases/download/v1.3.0/GENDY-1.3.0-universal.pkg](<https://github.com/SpacekidLabs/gendy/releases/download/v1.3.0/GENDY-1.3.0-universal.pkg>), 15 MB<br>SHA-256 `d9e94d4ecf396f2f13c0b190149e594e1b71602f73f571239beec83fd58c3eca`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `GENDY-1.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `GENDY-1.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `GENDY-1.clap` | GENDY | `audio.gendy.gendy-1` | 1.3.0 | Signed and notarized, team `86824VTUD6` |
| `GENDY-1.vst3` | GENDY | `47656e64794c6976696e675761766532` | 1.3.0 | Signed and notarized, team `86824VTUD6` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# cStop

**A tape stop and restart with curves you bend, free or in time with the song.**

![A tall, narrow dark window with Bypass, Stop and Start on top, a square curve and a Length knob each for Slowdown and Speedup, and a filter section with an orange frame below.](<4/media/window.webp>)

*Bend the two curves to shape how the music slows down and winds up again.*

For the end of a verse, or the breath before a drop. Press Stop and the music slows and sinks until it stands still; press Start and it winds up again.

Stopping and starting each have a length, free or in time with your song, and a curve that you bend to taste. A filter can go with it.

It is easiest to use with automation: let automation in your music program switch it at the right moment. With Auto Bypass it steps aside by itself once the move is done.

## Hear it

- **Synth winding up**: [without it](<4/media/synth-winding-up-before.flac>), [with it](<4/media/synth-winding-up.flac>). The line starts from nothing and climbs to its speed. Set to: Mode Start, Sync Off, Speedup Length 4 s. It is not made equally loud.

## Good for

- The end of a verse
- The breath just before a drop
- Automating a tape stop in time with a song

## What it offers

- Stop, start and bypass on three buttons
- A length and a curve for each
- Free or in time with your song
- Low-pass, high-pass or band-pass filter
- Steps aside by itself when done

## Its main controls

| Control | What it does |
| --- | --- |
| Mode | Switches between bypass, stopping the music and starting it again. |
| Slowdown Length | Makes the stop take longer, when Sync is off. |
| Slowdown Curve | Bends how the speed falls on the way down. |
| Speedup Length | Makes the wind-up take longer, when Sync is off. |
| Sync | Times the stop and start to your song. |
| Filter Cutoff | Sets where the filter cuts; higher moves it up. |
| Auto Bypass | Steps aside by itself once the move is done. |

## Facts

|  |  |
| --- | --- |
| Maker | Cal Goheen |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Tape, Modulation |
| Licence | [GPL-3.0](<https://github.com/calgoheen/cStop/blob/2.0.1/LICENSE.md>) |
| Version | 2.0.1, of 2026-07-09 |
| Source | [github.com/calgoheen/cStop](<https://github.com/calgoheen/cStop>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/calgoheen/cStop](<https://github.com/calgoheen/cStop>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 27 MB |
| Package | `klang/cstop`, revision 4 |

## Good to know

- This version cannot open the settings saved in songs made with version 1.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `cStop.v2.0.1.pkg` from [github.com/calgoheen/cStop/releases/download/2.0.1/cStop.v2.0.1.pkg](<https://github.com/calgoheen/cStop/releases/download/2.0.1/cStop.v2.0.1.pkg>), 11 MB<br>SHA-256 `ea1a582b6999943da7a60251c554961e7e18f1a55d1aa3c7baec8d8d49766e57`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `cStop.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `cStop.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `cStop.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `cStop.clap` | cStop | `com.CalGoheen.cStop` | 2.0.1 | Signed and notarized, team `T32QNTXQNC` |
| `cStop.component` | cStop | `61756678:4373746f:43616c67` | 2.0.1 | Signed and notarized, team `T32QNTXQNC` |
| `cStop.vst3` | cStop | `abcdef019182faeb43616c674373746f` | 2.0.1 | Signed and notarized, team `T32QNTXQNC` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Mango

**A step sequencer for effects that you draw in time with the song.**

![A dark window with six coloured lanes of effect blocks labelled Freeze, Gater, Grain, Delay, Dist and Filter, three round knobs at the top right, the chosen lane's settings below them and lane mixers at the bottom.](<4/media/window.webp>)

*Each coloured lane is one effect; its blocks show the steps where it is on.*

For turning a loop or a held chord into something that moves. Draw blocks on up to eight lanes and each one switches an effect on for exactly those steps.

Gates, grains, delays, distortion, filter sweeps, freezes and more each get their own lane, and lanes can run in series or side by side on separate buses.

Random choices follow a seed, so a pattern you like plays the same way every time. You can draw something simple in a minute.

## See it

- [Eight effect lanes are sequenced and switched as the pattern runs](<https://www.youtube.com/watch?v=Jsm9x_oHtCg>), by Olivier Doaré
- [A pattern is built lane by lane from an empty sequencer](<https://www.youtube.com/watch?v=AdjKamlrQMo>), by Elektronick Musick

## Good for

- Turning a loop into a moving pattern
- Stutters and freezes on exact steps
- Filter sweeps drawn in time with the song

## What it offers

- Up to eight effect lanes
- Patterns of 1 to 64 steps
- Parallel and serial bus routing
- Settings can be changed for single blocks
- Repeatable randomness from a seed
- Factory and user presets

## Its main controls

| Control | What it does |
| --- | --- |
| Seed | Picks a different, repeatable set of random choices. |
| L7 Dist Drive | Drives the distortion on lane seven harder. |
| L1 Quantizer Downsample | Makes lane one's quantizer sound rougher. |

## Facts

|  |  |
| --- | --- |
| Maker | FX-Mechanics |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Sequencer, Sound design |
| Licence | [AGPL-3.0](<https://github.com/odoare/Mango/blob/v0.2.3/LICENSE>) |
| Version | 0.2.3, of 2026-12-19 |
| Website | [fx-mechanics.com](<https://fx-mechanics.com>) |
| Source | [github.com/odoare/Mango](<https://github.com/odoare/Mango>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/odoare/Mango](<https://github.com/odoare/Mango>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 53 MB |
| Package | `klang/mango`, revision 4 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Effects only happen on the blocks you draw, in time with your music program’s transport.
- Playing notes into it needs some routing, which differs between music programs.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Mango-macOS-universal.zip` from [github.com/odoare/Mango/releases/download/v0.2.3/Mango-macOS-universal.zip](<https://github.com/odoare/Mango/releases/download/v0.2.3/Mango-macOS-universal.zip>), 36 MB<br>SHA-256 `504b809c53d87a3ee91bcecfe99b26a3e6b386884d2fd36bae68f1023b617a2b`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Mango.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Mango.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Mango.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Mango.clap` | Mango | `com.fx-mechanics.Mango` | 0.2.3 | By no developer (ad-hoc) |
| `Mango.component` | Mango | `61756d66:4d4e474f:46584d45` | 0.2.3 | By no developer (ad-hoc) |
| `Mango.vst3` | Mango | `abcdef019182faeb46584d454d4e474f` | 0.2.3 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

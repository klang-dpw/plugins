<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Open Loudness Meter

**A loudness meter that shows where your mix sits against a target.**

![A dark window with horizontal grey and orange level bars on the left and a history graph with coloured columns and a white line on the right.](<2/media/window.webp>)

*Bars on the left give the readings; the graph shows loudness over time against the integrated level.*

For getting a mix or a podcast to the right level before you send it out. It reads momentary, short term and whole programme loudness, the loudness range and the true peak.

Pick a target for streaming or broadcast, and the readings and history graph are drawn against it.

It can also set an output gain so the programme lands on the target. The sound passes through with no added delay. It keeps measuring while its window is closed, so long programmes are counted whole.

## Good for

- Checking a mix before you send it out
- Getting a podcast to the right level
- Meeting a broadcast or streaming loudness target
- Measuring a long programme from start to end

## What it offers

- Momentary, short term and integrated loudness
- Loudness range and true peak
- History graph up to 5 minutes
- Targets for streaming and broadcast
- Gain to target

## Its main controls

| Control | What it does |
| --- | --- |
| Target | Sets a louder goal for the readings to be drawn against. |
| Output gain | Raises the level of the sound that passes through. |
| Units | Chooses relative loudness units or absolute ones. |
| Scale | Chooses how wide a range the loudness scale covers. |
| Reset on play | Switched on, starts the measurement afresh when playback starts. |

## Facts

|  |  |
| --- | --- |
| Maker | Hamelatoire |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Metering, Mastering, Utility |
| Licence | [GPL-3.0](<https://github.com/hamelatoire-plugins/open-loudness-meter/blob/v0.4.0/COPYING>) |
| Version | 0.4.0, of 2026-12-06 |
| Website | [hamelatoire-plugins.github.io/open-loudness-meter/](<https://hamelatoire-plugins.github.io/open-loudness-meter/>) |
| Source | [github.com/hamelatoire-plugins/open-loudness-meter](<https://github.com/hamelatoire-plugins/open-loudness-meter>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/hamelatoire-plugins/open-loudness-meter](<https://github.com/hamelatoire-plugins/open-loudness-meter>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 41 MB |
| Package | `klang/open-loudness-meter`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It changes the level of the sound when Output or Auto-gain is used. Set Output back to 0 dB before printing if you only wanted to measure.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `open-loudness-meter-plugins-macos-universal.zip` from [github.com/hamelatoire-plugins/open-loudness-meter/releases/download/v0.4.0/open-loudness-meter-plugins-macos-universal.zip](<https://github.com/hamelatoire-plugins/open-loudness-meter/releases/download/v0.4.0/open-loudness-meter-plugins-macos-universal.zip>), 18 MB<br>SHA-256 `d5c216a2f2ed05860bac49e772d47396580bc04474d417def193d5133c095d45`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Open Loudness Meter.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Open Loudness Meter.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Open Loudness Meter.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Open Loudness Meter.clap` | Open Loudness Meter | `com.hamelatoire.loudness` | 1.0.0 | By no developer (ad-hoc) |
| `Open Loudness Meter.component` | Open Loudness Meter | `61756678:4c646e73:486d6c74` | 0.4.0 | By no developer (ad-hoc) |
| `Open Loudness Meter.vst3` | Open Loudness Meter | `48616d656c61746f6972654c6f75646e` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

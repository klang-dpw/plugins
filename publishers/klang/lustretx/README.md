<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Lustre TX

**Quiet saturation for a finished mix: warmth below, air above.**

![A black rack panel in three framed parts: a red input knob on the left, blue, red and cream knobs in the middle, and tall level meters with two more knobs on the right.](<3/media/window.webp>)

*Blue and Red in the middle set the colour; the cream knob is Drive.*

For a mix that is clean but a little thin. Red adds presence to the highs, Blue adds weight to the lows, and what they add stays small enough that you feel it more than you hear it.

The music itself passes nearly untouched. Each colour works on its own part of the sound, and only the harmonics it makes are blended back. Crystal Drive is a gentle soft clip after both.

Auto Gain and Match hold the level still while you turn, so you judge colour and not volume. Tolerance gives left and right the small differences of two real channels.

## Hear it

- **Club mix**: [without it](<3/media/club-mix-before.flac>), [with it](<3/media/club-mix.flac>). A little more edge on top and weight below. Set to: Input Trim +24.0 dB, Blue On On, Red 30, Blue 30, Crystal Drive On, Drive 30.
- **Rock band**: [without it](<3/media/rock-band-before.flac>), [with it](<3/media/rock-band.flac>). The low end gains a little weight. Set to: Input Trim +24.0 dB, Red On Off, Blue On On, Blue 30, Crystal Drive On, Drive 30.

## Good for

- A clean mix that sounds a little thin
- Adding presence to the highs
- Adding weight to the lows
- Comparing colour at a matched level

## What it offers

- Red for the highs, Blue for the lows, or both
- Crystal Drive, a gentle soft clip
- Auto Gain and Match for fair comparison
- 2x, 4x or 8x oversampling
- Dry and wet blend, and a mono check
- Level meters with calibration

## Its main controls

| Control | What it does |
| --- | --- |
| Red | Adds more harmonics to the highs. |
| Blue | Adds more harmonics to the lows, when Blue is on. |
| Drive | Pushes harder into the soft clip, when Crystal Drive is on. |
| Blend | Brings in more of the processed sound against the dry. |
| Input Trim | Raises the level going into the colour. |

## Facts

|  |  |
| --- | --- |
| Maker | Holtackers Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Saturation, Mastering |
| Licence | [AGPL-3.0](<https://github.com/Sengarion/LustreTX/blob/v3.3.0/LICENSE>) |
| Version | 3.3.0, of 2026-12-24 |
| Manual | [github.com/Sengarion/LustreTX/wiki](<https://github.com/Sengarion/LustreTX/wiki>) |
| Source | [github.com/Sengarion/LustreTX](<https://github.com/Sengarion/LustreTX>) |
| Formats | CLAP, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/Sengarion/LustreTX](<https://github.com/Sengarion/LustreTX>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 19 MB |
| Package | `klang/lustretx`, revision 3 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- There is no Audio Unit, so hosts that only load that format cannot use it.
- It delays the sound by 78 milliseconds. The host makes up for it, but it is not for playing live through.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon: `Lustre-TX-3.3.0-macOS-Apple-silicon.zip` from [github.com/Sengarion/LustreTX/releases/download/v3.3.0/Lustre-TX-3.3.0-macOS-Apple-silicon.zip](<https://github.com/Sengarion/LustreTX/releases/download/v3.3.0/Lustre-TX-3.3.0-macOS-Apple-silicon.zip>), 10 MB<br>SHA-256 `887d76679d6d925bcb6a021cb1decab69a15a6a12857c98d882261f1a231fcfa`
   - Intel: `Lustre-TX-3.3.0-macOS-Intel.zip` from [github.com/Sengarion/LustreTX/releases/download/v3.3.0/Lustre-TX-3.3.0-macOS-Intel.zip](<https://github.com/Sengarion/LustreTX/releases/download/v3.3.0/Lustre-TX-3.3.0-macOS-Intel.zip>), 11 MB<br>SHA-256 `f4179382851e7ed6ceadafe6202a493b27b2fd2ed7ae6f4584961cb6182a1ff1`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Lustre TX.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Lustre TX.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Lustre TX.clap` | Lustre TX | `ch.holtackers.lustretx` | 3.3.0 | By no developer (ad-hoc) |
| `Lustre TX.vst3` | Lustre TX | `abcdef019182faeb486c74614c737478` | 3.3.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

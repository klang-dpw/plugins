<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# TinyVU

**A VU meter you can shrink to a corner of the screen.**

![A small grey-blue window with two dark VU dials marked L and R, each with a thin red needle, a red upper range and a red lamp.](<2/media/window.webp>)

*Two needles for left and right, with the reference level in the bar above.*

For keeping an eye on level while the screen is full of other things. It shows one needle on a mono track and two on stereo, and leaves the sound untouched.

Set which digital level should read as zero, then drag the window as small as you like; the needles stay readable. When the window gets taller than wide, the two meters stack.

The needle moves with the slow, even swing of a classic VU meter, and a red lamp remembers peaks until you click it. The dial comes light or dark.

## Good for

- Watching level while other windows fill the screen
- Setting levels by a slow needle
- Keeping a meter on every mono or stereo track

## What it offers

- Resizes down to a very small window
- Mono and stereo, side by side or stacked
- Adjustable reference level
- Peak lamp
- Light and dark dials
- Passes audio through unchanged

## Its main controls

| Control | What it does |
| --- | --- |
| Reference Level | Raising it makes the needles read lower for the same signal. |
| Theme | Switches the dials between dark and light. |

## Facts

|  |  |
| --- | --- |
| Maker | Jun Murakami |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Metering, Utility |
| Licence | [AGPL-3.0](<https://github.com/Jun-Murakami/TinyVU/blob/v1.0.6/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; Jost and Red Hat Mono fonts: OFL-1.1 |
| Version | 1.0.6, of 2026-07-08 |
| Website | [jun-murakami.web.app/#tinyVu](<https://jun-murakami.web.app/#tinyVu>) |
| Source | [github.com/Jun-Murakami/TinyVU](<https://github.com/Jun-Murakami/TinyVU>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone, AAX, LV2 |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/Jun-Murakami/TinyVU](<https://github.com/Jun-Murakami/TinyVU>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 32 MB |
| Package | `klang/tinyvu`, revision 2 |

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `TinyVU_1.0.6_macOS.pkg` from [github.com/Jun-Murakami/TinyVU/releases/download/v1.0.6/TinyVU\_1.0.6\_macOS.pkg](<https://github.com/Jun-Murakami/TinyVU/releases/download/v1.0.6/TinyVU_1.0.6_macOS.pkg>), 25 MB<br>SHA-256 `9be1014ad9b23a5106c4a40324e139f6a65d5bcd1bba51be20099a252d387618`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `TinyVU.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `TinyVU.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `TinyVU.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `TinyVU.clap` | TinyVU | `com.junmurakami.tinyvu` | 1.0.6 | Signed and notarized, team `AQDS3A93CQ` |
| `TinyVU.component` | TinyVU | `61756678:546e5675:4a6d6263` | 1.0.6 | Signed and notarized, team `AQDS3A93CQ` |
| `TinyVU.vst3` | TinyVU | `abcdef019182faeb4a6d6263546e5675` | 1.0.6 | Signed and notarized, team `AQDS3A93CQ` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

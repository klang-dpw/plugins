<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ALIAS FILTER

**A filter that folds the highs back instead of cutting them.**

![A cream window with a wide display of thin bars in grey, red and blue, crossed by upright red and blue lines. Below are a large red knob, four smaller red knobs and a blue Floor button.](<4/media/window.webp>)

*The red and blue bars show what stayed and what was folded; Ceiling is the large knob.*

For drums that turn to metal, voices like a broken toy and sweeps no normal filter makes. Pull the ceiling down, and what was above it comes back below, somewhere else.

A bit crusher does something like it, but leaves a layer of extra sound above. Here nothing extra is left above the ceiling, so the result is odd but clean.

Reso lets the edge ring, Wide gives left and right a ceiling each, and Floor adds a second wall below for the lows to bounce off. The display shows in red what stayed and in blue what was folded. It never goes above full level.

## Hear it

- **Big beat**: [without it](<4/media/big-beat-before.flac>), [with it](<4/media/big-beat.flac>). The break turns metallic as its highs fold back down. Set to: Ceiling 1.5 kHz, Reso 30 %.
- **Toy voice**: [without it](<4/media/toy-voice-before.flac>), [with it](<4/media/toy-voice.flac>). The voice turns strange, with a ringing edge. Set to: Ceiling 2 kHz, Reso 60 %, Floor On.

## See it

- [Presets are stepped through while the ceiling moves over the spectrum](<https://www.youtube.com/watch?v=769PwPPnWOw>), by SpaceKidLabs

## Good for

- Drum breaks that should turn to metal
- Voices that sound like a broken toy
- Sweeps that no normal filter makes

## What it offers

- Ceiling from 100 Hz to 20 kHz
- A ringing edge
- Different ceilings left and right
- A floor that folds the lows up
- Shows what was folded, and from where
- Twelve presets

## Its main controls

| Control | What it does |
| --- | --- |
| Ceiling | Raises the line above which sound is folded back down. |
| Reso | Lets the edge at the ceiling ring more. |
| Wide | Sets the left and right ceilings further apart. |
| Floor | Switching it on adds a wall below that folds lows upward. |
| Mix | Brings in more of the folded sound against the original. |
| Output | Makes the result louder. |

## Facts

|  |  |
| --- | --- |
| Maker | SpaceKidLabs |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Filter, Lo-fi, Sound design |
| Licence | [GPL-3.0-or-later](<https://github.com/SpacekidLabs/alias-filter/blob/v0.1.1/LICENSE>) |
| Version | 0.1.1, of 2026-12-22 |
| Website | [spacekidlabs.com/tools/alias-filter](<https://spacekidlabs.com/tools/alias-filter>) |
| Manual | [spacekidlabs.com/tools/alias-filter/manual](<https://spacekidlabs.com/tools/alias-filter/manual>) |
| Source | [github.com/SpacekidLabs/alias-filter](<https://github.com/SpacekidLabs/alias-filter>) |
| Formats | CLAP, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/SpacekidLabs/alias-filter](<https://github.com/SpacekidLabs/alias-filter>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 16 MB |
| Package | `klang/alias-filter`, revision 4 |

## Good to know

- When its window opens it asks spacekidlabs.com, at most about once a day, whether a newer version is out, sending only the plugin’s name. To turn it off, click “Stop checking” on the notice that then appears.
- Adds about 11 ms of delay. Your host makes up for it.
- An open window keeps drawing even when nothing plays, and costs some processor.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ALIAS-FILTER-0.1.1-universal.pkg` from [github.com/SpacekidLabs/alias-filter/releases/download/v0.1.1/ALIAS-FILTER-0.1.1-universal.pkg](<https://github.com/SpacekidLabs/alias-filter/releases/download/v0.1.1/ALIAS-FILTER-0.1.1-universal.pkg>), 12 MB<br>SHA-256 `1186d50f16b6cda3c60e9cd18b06ecd2cd8dff91c51aeb44389841c8a90f2e79`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ALIAS FILTER.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `ALIAS FILTER.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ALIAS FILTER.clap` | ALIAS FILTER | `com.spacekidlabs.aliasfilter` | 0.1.1 | Signed and notarized, team `86824VTUD6` |
| `ALIAS FILTER.vst3` | ALIAS FILTER | `53704b4c416c69617346696c74657231` | 0.1.1 | Signed and notarized, team `86824VTUD6` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

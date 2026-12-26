<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# SID

**The sound chip of an 80s home computer, played from your keyboard.**

![The SID window: a wide dark panel with three rows of small round knobs, one for each oscillator, a small scope, and filter switches along the bottom.](<1/media/sid.webp>)

For chiptune leads, basses and noisy drum hits with the rough edge of an old home computer. It emulates the computer’s sound chip and puts its controls on one window.

There are three oscillators, each with its own wave, pulse width, envelope and tuning, and they can be synced or ring modulated. A shared filter offers low, band and high-pass with resonance.

On its own it plays one note at a time, as the chip did. Raise the voice count and each note gets a whole chip to itself, up to eight at once. A small scope shows the wave.

## What it offers

- Three oscillators per chip
- Triangle, saw, square and noise
- Sync and ring modulation
- Multimode filter with resonance
- One to eight voices
- MIDI learn

## Facts

|  |  |
| --- | --- |
| Maker | SocaLabs |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, Lo-fi |
| Licence | [GPL-3.0](<https://github.com/figbug/SID/blob/v1.1.10/LICENSE>) |
| Parts under other terms | reSID: GPL-2.0-or-later; JUCE 9: AGPL-3.0 |
| Version | 1.1.10, of 2026-08-17 |
| Website | [socalabs.com/](<https://socalabs.com/>) |
| Source | [github.com/figbug/SID](<https://github.com/figbug/SID>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | VST2, LV2 |
| Oldest macOS | 10.11 |
| Newer versions are looked for at | [github.com/FigBug/SID](<https://github.com/FigBug/SID>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 70 MB |
| Package | `klang/sid`, revision 1 |

## Good to know

- The maker’s presets come only with the maker’s own installer, so they aren’t here: you start from one plain sound.
- When its window opens it asks socalabs.com for updates and news, at most once a day, and sends the plugin version, system, processor type and the name of your host. There is no switch for this.
- The maker’s installer also adds a separate crash reporter, which the plugin starts if it finds it.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `SID.pkg` from [github.com/FigBug/SID/releases/download/v1.1.10/SID.pkg](<https://github.com/FigBug/SID/releases/download/v1.1.10/SID.pkg>), 46 MB<br>SHA-256 `94cc0ca10f89c59db913c0b7a1864a82622c061bc4a940a5e4b6bfb18f92640b`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `SID.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `SID.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `SID.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `SID.clap` | SID | `com.socalabs.SID` | 1.1.10 | Signed and notarized, team `3FS7DJDG38` |
| `SID.component` | SID | `61756d75:53696464:536f6361` | 1.1.10 | Signed and notarized, team `3FS7DJDG38` |
| `SID.vst3` | SID | `56535453696464736964000000000000` | 1.1.10 | Signed and notarized, team `3FS7DJDG38` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# WEIRD FUZZ

**A fuzz that bends each cycle of the sound before it distorts it.**

![A cream window with huge black and pale grey words SPOT, CRUNCH, ×2, 1-BIT, ORDER and MIX, red handles on them, a black top bar and a red wave along the bottom.](<3/media/window.webp>)

*Drag the big words themselves; the red handles show how far each is set.*

For guitars, basses and synths that should tear in an unusual way. The window is six big words, and you drag the words themselves to change the sound.

First each cycle is bent in one of three ways: wound tight around one spot, restarted too early, or played forwards and then back. A light crunch with a choice of diodes comes after.

Then you can run it all twice, reduce it to a single bit, or change the order of its folding and smearing. The loudness stays close to the dry sound whatever you do, so it is easy to try things.

## Hear it

- **Tearing synth**: [without it](<3/media/tearing-synth-before.flac>), [with it](<3/media/tearing-synth.flac>). Each note tears into a buzzing edge. Set to: Crunch 16 dB.
- **Restarted bass**: [without it](<3/media/restarted-bass-before.flac>), [with it](<3/media/restarted-bass.flac>). The bass takes on a new, bent tone. Set to: Mode Restart, Restart Speed 2.4x.
- **One-bit guitar**: [without it](<3/media/one-bit-guitar-before.flac>), [with it](<3/media/one-bit-guitar.flac>). The guitar breaks into hard, square grit. Set to: 1-Bit On, 1-Bit Rate 8 kHz.

## See it

- [Presets change and the wave below follows](<https://www.youtube.com/watch?v=RYH_Si3jPO0>), by SpaceKidLabs

## Good for

- Synth lines that should tear
- Unusual fuzz on a bass
- One-bit grit on a riff
- Trying odd distortion at a steady loudness

## What it offers

- Three ways to bend a cycle
- Light crunch with two diode choices
- A second pass on a click
- One-bit stage with its own rate
- Loudness that stays put
- Twelve presets and a random button

## Its main controls

| Control | What it does |
| --- | --- |
| Mode | Picks how each cycle is bent before distorting. |
| Tight | Winds each cycle tighter around one spot. |
| Crunch | Adds more distortion. |
| Twice | Runs the whole bend and crunch a second time. |
| 1-Bit | Reduces the sound to a single bit. |
| Restart Speed | In Restart mode, restarts each cycle earlier. |
| Order | Changes the order of the folding and smearing. |
| Mix | Brings in more of the fuzz. |

## Facts

|  |  |
| --- | --- |
| Maker | SpaceKidLabs |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Distortion, Sound design, Guitar |
| Licence | [GPL-3.0-or-later](<https://github.com/SpacekidLabs/weird-fuzz/blob/v0.1.0/LICENSE>) |
| Version | 0.1.0, of 2026-12-24 |
| Website | [spacekidlabs.com/tools/weird-fuzz](<https://spacekidlabs.com/tools/weird-fuzz>) |
| Manual | [spacekidlabs.com/tools/weird-fuzz/manual](<https://spacekidlabs.com/tools/weird-fuzz/manual>) |
| Source | [github.com/SpacekidLabs/weird-fuzz](<https://github.com/SpacekidLabs/weird-fuzz>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/SpacekidLabs/weird-fuzz](<https://github.com/SpacekidLabs/weird-fuzz>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 29 MB |
| Package | `klang/weird-fuzz`, revision 3 |

## Good to know

- It delays the sound by about 55 ms, so don’t play through it. The host makes up for it.
- When its window opens it asks spacekidlabs.com, at most about once a day, whether a newer version is out, sending only the plugin’s name. To turn it off, click “Stop checking” on the notice that then appears.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `WEIRD-FUZZ-0.1.0-universal.pkg` from [github.com/SpacekidLabs/weird-fuzz/releases/download/v0.1.0/WEIRD-FUZZ-0.1.0-universal.pkg](<https://github.com/SpacekidLabs/weird-fuzz/releases/download/v0.1.0/WEIRD-FUZZ-0.1.0-universal.pkg>), 14 MB<br>SHA-256 `d736fe292a6033d0d194ffb2870f94aba13f4a1ca832e2b0071b4f1a22713d8f`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `WEIRD FUZZ.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `WEIRD FUZZ.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `WEIRD FUZZ.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `WEIRD FUZZ.clap` | WEIRD FUZZ | `com.spacekidlabs.weirdfuzz` | 0.1.0 | Signed and notarized, team `86824VTUD6` |
| `WEIRD FUZZ.component` | WEIRD FUZZ | `61756678:577a467a:53704b4c` | 0.1.0 | Signed and notarized, team `86824VTUD6` |
| `WEIRD FUZZ.vst3` | WEIRD FUZZ | `53704b4c576569726446757a7a303031` | 0.1.0 | Signed and notarized, team `86824VTUD6` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

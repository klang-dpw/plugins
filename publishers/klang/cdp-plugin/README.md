<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Composer's Desktop Plug-in

**Wire hundreds of strange sound transformations together, and play the result.**

![A bright green desktop with a white menu bar in black pixel letters. Two white windows sit on it, Source at the left and Output at the right with a Run button.](<2/media/window.webp>)

*Load or generate a sound in the Source box, then press Run in the Output box.*

For sounds nobody has a preset for. Load a recording or generate a tone, send it through a chain of small windows, and play what comes out from the keyboard.

It puts a well-known collection of experimental sound programs, decades in the making, into one friendly window. Each program is a box with its own settings; draw a cable from one to the next, press Run, and see and hear the outcome.

It works on sound files rather than live, so there is no hurry: a transformation may take a moment, and the result is then ready under your fingers. Ready-made recipes show where to begin, and every program has its help beside it.

## Good for

- Making sounds that no preset holds
- Twisting a recording into something new
- Sketching textures for film or ambient pieces
- Playing a processed sound from the keyboard

## What it offers

- Hundreds of transformations as boxes you connect
- Your own processors, written in Faust
- Curves drawn over time for most settings
- Results played from the keyboard
- Ready-made recipes and built-in help
- Finished sounds dragged out as files

## Its main controls

| Control | What it does |
| --- | --- |
| Attack | Makes each played note fade in more slowly. |
| Release | Lets a note fade longer after you let go of the key. |
| Decay | Lengthens the fall from the start of a note to its held level. |
| Sustain | Raises the level of a note while the key is held. |
| Gain | Makes the played result louder. |

## Facts

|  |  |
| --- | --- |
| Maker | Oliver Larkin |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Sound design, Sampler |
| Licence | [Apache-2.0](<https://github.com/cdp-wasm-suite/cdp-plugin/blob/v0.3.0/LICENSE>) |
| Copyright | Copyright 2026 Oliver Larkin |
| Parts under other terms | CDP8: LGPL-2.1-or-later; Faust: LGPL-2.1-or-later; Monaco Editor: MIT |
| Version | 0.3.0, of 2026-11-28 |
| Website | [cdp-wasm-suite.github.io/](<https://cdp-wasm-suite.github.io/>) |
| Source | [github.com/cdp-wasm-suite/cdp-plugin](<https://github.com/cdp-wasm-suite/cdp-plugin>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 15.0 |
| Newer versions are looked for at | [github.com/cdp-wasm-suite/cdp-plugin](<https://github.com/cdp-wasm-suite/cdp-plugin>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 78 MB |
| Package | `klang/cdp-plugin`, revision 2 |

## Good to know

- It needs macOS 15 or later.
- It makes no sound when it opens. Load or generate a sound, then press Run.
- It works on recordings, not on the sound passing through a track.
- Your DAW lists it as cdp-plugin.
- Save your patch as a file as well: an earlier version lost it when its window was closed.
- It goes online only if you give it the web address of a sound.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `cdp-plugin-macOS.dmg` from [github.com/cdp-wasm-suite/cdp-plugin/releases/download/v0.3.0/cdp-plugin-macOS.dmg](<https://github.com/cdp-wasm-suite/cdp-plugin/releases/download/v0.3.0/cdp-plugin-macOS.dmg>), 37 MB<br>SHA-256 `c04ba551c33476425f237c86ee33e0a13b9d91078a2e3f99d752d66ab77e626c`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `cdp-plugin.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `cdp-plugin.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `cdp-plugin.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `cdp-plugin.clap` | cdp-plugin | `com.olilarkin.cdp` | 0.3.0 | Signed and notarized, team `28929UGP5Q` |
| `cdp-plugin.component` | cdp-plugin | `61756d75:4344506c:6f6c694c` | 0.3.0 | Signed and notarized, team `28929UGP5Q` |
| `cdp-plugin.vst3` | cdp-plugin | `b0e63c1be33fbe6357aa82cac001dc6f` | 0.3.0 | Signed and notarized, team `28929UGP5Q` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

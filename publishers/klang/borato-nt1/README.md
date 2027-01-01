<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Borato NT-1

**Two tape machines, learned by small neural networks.**

![A brushed metal panel: two amber meters with moving needles, two silver tape reels behind a dark plate, buttons for tape speed and quality, five large black knobs and three small ones below.](<1/media/window.webp>)

For a mix, a bass or a drum bus that wants the colour of tape. Choose the machine and its speed, push the drive, and set how much of the tape you hear beside the original.

One machine was learned from recordings of a real home reel-to-reel recorder, the other from an open-source model of tape. Click the amber display to change between them. On the real one, the speed button changes the tape as well.

Wow and Flutter follow the speed changes that were measured on that recorder: at the centre they move as it did, and fully up eight times as much. HQ works at twice the rate, for cleaner highs. Ten presets go from a light finish to a worn, hissing reel.

## Good for

- Warmth on a bass or a drum bus
- A light tape finish on a mix
- Keys that waver like an old recording
- Worn, hissing lo-fi sounds

## What it offers

- A model of a real reel-to-reel recorder, and a second machine
- Two tape speeds
- Wow and flutter measured on the recorder
- A bias knob, from brighter to darker
- Ten presets, and your own
- Two large meters and turning reels

## Its main controls

| Control | What it does |
| --- | --- |
| DRIVE | Pushes the tape harder, and turns it down again by as much after it. |
| BIAS | Left is brighter, right is darker. |
| MIX | Brings in more of the tape beside the original. |
| WOW | Adds a slow drifting of pitch. |
| FLUTTER | Adds a faster wavering of pitch. |
| HISS | Adds noise, as from a tape. |

## Facts

|  |  |
| --- | --- |
| Maker | Filipe Borato |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Saturation, Tape |
| Licence | [AGPL-3.0-only](<https://github.com/filipeborato/borato-neural-tape/blob/v0.2.0/LICENSE>) |
| Parts under other terms | JUCE: AGPL-3.0; VST3 SDK: MIT; Magnetic Tape Recorder Dataset (Mikkonen, Wright, Moliner, Välimäki), which its models learned from: CC-BY-4.0 |
| Version | 0.2.0, of 2026-12-25 |
| Source | [github.com/filipeborato/borato-neural-tape](<https://github.com/filipeborato/borato-neural-tape>) |
| Formats | VST3 |
| Oldest macOS | 26.5 |
| Newer versions are looked for at | [github.com/filipeborato/borato-neural-tape](<https://github.com/filipeborato/borato-neural-tape>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 46 MB |
| Package | `klang/borato-nt1`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It needs macOS 26.5 or later.
- There is no Audio Unit, only VST3.
- It works at 44.1, 48 and 96 kHz. At any other rate the sound passes through unchanged.
- Wow and Flutter add about 4 ms of delay, which your program doesn’t make up for.
- The GPU button does nothing on a Mac.
- Its first release came out on 24 December 2026, so expect it to change quickly. Its source says that an AI helped to write its code.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Borato-NT1-VST3-macOS-Universal.zip` from [github.com/filipeborato/borato-neural-tape/releases/download/v0.2.0/Borato-NT1-VST3-macOS-Universal.zip](<https://github.com/filipeborato/borato-neural-tape/releases/download/v0.2.0/Borato-NT1-VST3-macOS-Universal.zip>), 29 MB<br>SHA-256 `66f61d9059c6a5050299969225042d647dcba1a1f73127cf292596d97d11b380`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Borato NT-1.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Borato NT-1.vst3` | Borato NT-1 | `abcdef019182faeb426f7261424e7431` | 0.2.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Junkyard

**A lo-fi effect for bad-download damage and worn cassette wear.**

![Dark metal panels with yellow warning stripes: a large bitrate dial beside a green readout, a black display with a blue picture of the sound, a row of tape knobs and width, input, mix and output knobs.](<2/media/window.webp>)

*Codec damage is top left, tape wear below it, and the display shows the sound.*

For the sound of a cheap music file, a call that breaks up, or a tape copied three times. Use a little for age, or everything for a wreck.

The first half squeezes the sound like a music file at a low rate, with swirls, missing treble and glitches. It can behave like an old file, a poor stream or something broken.

The second half is tape: slow and fast wobble, drive, hiss and wear. You choose which comes first, and the low end can be kept clean so the bass survives.

## Hear it

- **Bad download**: [without it](<2/media/bad-download-before.flac>), [with it](<2/media/bad-download.flac>). Treble goes missing and the song starts to swirl. Set to: Bitrate 16 kbps, Swirl 60 %, HF Loss 40 %.
- **Worn tape piano**: [without it](<2/media/worn-tape-piano-before.flac>), [with it](<2/media/worn-tape-piano.flac>). The piano wobbles in pitch over tape hiss. Set to: Codec Off, Tape On, Wow 45 %, Flutter 25 %, Hiss 20 %, Age 60 %.

## Good for

- Making a song sound like a bad download
- Parts that should seem copied onto old tape
- Calls and streams that break up

## What it offers

- Three kinds of digital damage
- Bitrate from good to terrible
- Tape wobble, hiss and wear
- Either order
- Keeps the lows clean if you like
- 18 presets

## Its main controls

| Control | What it does |
| --- | --- |
| Bitrate | Raises the quality; turn it down for more damage. |
| Swirl | Adds more watery swirling to the sound. |
| Glitch | Makes the sound break up more often. |
| Wow | Makes the pitch wobble slowly and more deeply. |
| Drive | Pushes the tape harder into saturation. |
| Hiss | Adds more tape hiss. |
| Age | Makes the tape sound more worn. |
| Mix | Blends in more of the damaged sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Junkyard Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Lo-fi, Tape, Sound design |
| Licence | [AGPL-3.0](<https://github.com/elifresco-ncny/junkyard/blob/v1.0.0/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; Bebas Neue and Share Tech Mono fonts: OFL-1.1 |
| Version | 1.0.0, of 2026-11-12 |
| Website | [elifresco-ncny.github.io/junkyard](<https://elifresco-ncny.github.io/junkyard>) |
| Source | [github.com/elifresco-ncny/junkyard](<https://github.com/elifresco-ncny/junkyard>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/elifresco-ncny/junkyard](<https://github.com/elifresco-ncny/junkyard>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 37 MB |
| Package | `klang/junkyard`, revision 2 |

## Good to know

- Adds a delay of roughly 30 ms, so it is better for mixing than for playing through live.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Junkyard-1.0.0-mac.zip` from [github.com/elifresco-ncny/junkyard/releases/download/v1.0.0/Junkyard-1.0.0-mac.zip](<https://github.com/elifresco-ncny/junkyard/releases/download/v1.0.0/Junkyard-1.0.0-mac.zip>), 14 MB<br>SHA-256 `390a392acac95986d913bf7dbeeb71def17eb48e97c17200bb1bea710c9ff194`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Junkyard.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Junkyard.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Junkyard.component` | Junkyard | `61756678:4a6b7931:4a6e6b79` | 1.0.0 | Signed and notarized, team `RZC93WHBJ3` |
| `Junkyard.vst3` | Junkyard | `abcdef019182faeb4a6e6b794a6b7931` | 1.0.0 | Signed and notarized, team `RZC93WHBJ3` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

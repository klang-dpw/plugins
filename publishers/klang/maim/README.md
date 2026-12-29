<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Maim

**Ruins sound the way a bad MP3 does, and then much further.**

![A grey window in the style of an old computer, with a blue and orange name plate, a large white bitrate dial, a grid of blue squares, a spectrum display, two small square pads and a column of knobs at right.](<5/media/window.webp>)

*The big dial in the middle sets the bitrate; the frequency grid sits at lower left.*

For a voice from an old phone, drums under water or a loop falling apart. Turn the bitrate down for the sound of an early download, or bend the encoder until it breaks.

There are real encoders inside: two that make MP3s, each with a character of its own, and a newer one. They run live, so every knob can be turned and automated while the music plays.

The rest of its panel does what no encoder was meant to do. Send frequencies to the wrong places, feed the spectrum back into itself, or drag two strange little squares and listen to what happens.

## Hear it

- **Low bitrate voice**: [without it](<5/media/low-bitrate-voice-before.flac>), [with it](<5/media/low-bitrate-voice.flac>). The voice turns watery and thin. Set to: Bitrate 16.
- **Broken drums**: [without it](<5/media/broken-drums-before.flac>), [with it](<5/media/broken-drums.flac>). The drums smear and ring back into themselves. Set to: Bitrate 24, MDCT feedback 0.5.

## See it

- [The controls moved one by one, filling the screen](<https://www.youtube.com/watch?v=ALmvEnr0XPo>), by DATABROTH

## Good for

- A voice through an old phone
- Drums that seem to be under water
- A loop that falls apart over time
- The sound of an early music download

## What it offers

- Two MP3 encoders and Opus
- Bitrate from fine to hopeless
- A grid that sends frequencies elsewhere
- Spectral shift and feedback
- Two little squares to drag for wild damage
- High cut, low cut and mix

## Its main controls

| Control | What it does |
| --- | --- |
| Bitrate | Higher settings keep more of the sound intact. |
| Encoder | Switches between two MP3 encoders and Opus. |
| MDCT feedback | Feeds more of the spectrum back into itself. |
| drive | Pushes the signal harder into the encoder. |
| High cut | Raising it lets more of the highs through. |
| Low cut | Removes more of the low end. |
| Mix | Blends in more of the damaged sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Wildergarden |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Distortion, Lo-fi, Spectral |
| Licence | [GPL-3.0](<https://github.com/ArdenButterfield/Maim/blob/v1.1.1/LICENSE>) |
| Parts under other terms | LAME: LGPL-2.0-or-later; BladeEnc: LGPL-2.1-or-later; Opus: BSD-3-Clause |
| Version | 1.1.1, of 2025-03-20 |
| Manual | [github.com/ArdenButterfield/Maim/blob/v1.1.1/Docs/Manual.md](<https://github.com/ArdenButterfield/Maim/blob/v1.1.1/Docs/Manual.md>) |
| Source | [github.com/ArdenButterfield/Maim](<https://github.com/ArdenButterfield/Maim>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/ArdenButterfield/Maim](<https://github.com/ArdenButterfield/Maim>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 34 MB |
| Package | `klang/maim`, revision 5 |

## Good to know

- Some settings get extremely loud. Put a limiter after it, and turn down before you explore.
- It adds a delay of 60 milliseconds, which your DAW makes up for. That is too much to play through live.
- A project saved with version 1.0.0 may not find this version.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Maim-1.1.1-macOS.dmg` from [github.com/ArdenButterfield/Maim/releases/download/v1.1.1/Maim-1.1.1-macOS.dmg](<https://github.com/ArdenButterfield/Maim/releases/download/v1.1.1/Maim-1.1.1-macOS.dmg>), 18 MB<br>SHA-256 `6527b266948277b9bcc281a35d9a4bb6a70bd5667baf98664a6579b793919ee4`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Maim.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Maim.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Maim.component` | Maim | `61756d66:4d413031:41776262` | 1.1.1 | Signed and notarized, team `YJ3K5FGWCU` |
| `Maim.vst3` | Maim | `abcdef019182faeb417762624d413031` | 1.1.1 | Signed and notarized, team `YJ3K5FGWCU` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

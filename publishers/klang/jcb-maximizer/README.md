<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBMaximizer

**Makes a track louder and keeps its peaks under a hard ceiling.**

![A wide purple and blue window with Gain and Ceiling knobs on the left, a graph with a green diagonal line over a blue waveform in the middle, four round timing controls on the right and meters at both ends.](<5/media/window.webp>)

*The middle graph shows the limiting; Gain and Ceiling are at its left.*

For the end of a mix or a loud bus, where you want more level and no peaks over a set ceiling. Raise the input gain and set the ceiling.

It follows either peaks or average level, with attack, a release you can set or leave automatic, and up to 5 ms of lookahead, a delay that your music program makes up for.

Delta lets you hear what is being limited. A low cut removes rumble and offset, and a dither switch is there for a final 16-bit bounce.

## Hear it

- **Louder drums**: [without it](<5/media/louder-drums-before.flac>), [with it](<5/media/louder-drums.flac>). The same hits come out louder under the ceiling. Set to: Gain 9. It is not made equally loud.
- **Club mix**: [without it](<5/media/club-mix-before.flac>), [with it](<5/media/club-mix.flac>). The sharpest hits are held down and the body moves forward. Set to: Gain 22, Attack 1 ms, Release 50 ms, Detection Peak.

## Good for

- Making a finished track louder
- Keeping peaks under a set ceiling
- Hearing exactly what a limiter takes away

## What it offers

- Ceiling from −60 to 0 dB
- Peak or RMS detection
- Automatic release
- Lookahead up to 5 ms
- Delta listening
- 16-bit dither

## Its main controls

| Control | What it does |
| --- | --- |
| Gain | Pushes the sound louder into the ceiling. |
| Ceiling | Raises the highest level the peaks may reach. |
| Attack | Makes the limiting take hold more slowly. |
| Release | Makes the limiting let go more slowly. |
| DELTA | Switching it on plays only what is being limited. |

## Facts

|  |  |
| --- | --- |
| Maker | Juan Carlos Blancas |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Limiter, Mastering, Dynamics |
| Licence | [GPL-3.0](<https://github.com/cjitter/JCBMaximizer/blob/v1.0.1/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; gen\~ exported code: GPL-3.0; json-parser: BSD-2-Clause |
| Version | 1.0.1, of 2025-11-22 |
| Source | [github.com/cjitter/JCBMaximizer](<https://github.com/cjitter/JCBMaximizer>) |
| Formats | AU, VST3 |
| Its maker also has | AAX |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/cjitter/JCBMaximizer](<https://github.com/cjitter/JCBMaximizer>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 44 MB |
| Package | `klang/jcb-maximizer`, revision 5 |

## Good to know

- The hover help starts in Spanish. A button at the bottom switches it to English.
- It needs macOS 12 or later, although the maker’s page says an older version will do.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `JCBMaximizer-Installer.dmg` from [github.com/cjitter/JCBMaximizer/releases/download/v1.0.1/JCBMaximizer-Installer.dmg](<https://github.com/cjitter/JCBMaximizer/releases/download/v1.0.1/JCBMaximizer-Installer.dmg>), 31 MB<br>SHA-256 `c0d2ce489d628660f6678df404d2f7f1b56e38798c3b6068cc1d61d20184602f`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `JCBMaximizer.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `JCBMaximizer.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `JCBMaximizer.component` | JCBMaximizer | `61756678:436f4534:436f6556` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |
| `JCBMaximizer.vst3` | JCBMaximizer | `abcdef019182faeb436f6556436f4534` | 1.0.1 | Signed and notarized, team `R76A24RPN2` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

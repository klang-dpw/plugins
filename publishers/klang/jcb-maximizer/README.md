<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# JCBMaximizer

**Makes a track louder and keeps its peaks under a hard ceiling.**

![The JCBMaximizer window: a wide panel with gain and ceiling knobs on the left, a limiting curve over a waveform in the middle and timing knobs on the right.](<2/media/jcbmaximizer.webp>)

For the end of a mix or a loud bus, where you want more level and no peaks over a set ceiling. Raise the input gain and set the ceiling.

It follows either peaks or average level, with attack, a release you can set or leave automatic, and up to 5 ms of lookahead that the host compensates.

Delta lets you hear what is being limited. A low cut removes rumble and offset, and a dither switch is there for a final 16-bit bounce.

## What it offers

- Ceiling from −60 to 0 dB
- Peak or RMS detection
- Automatic release
- Lookahead up to 5 ms
- Delta listening
- 16-bit dither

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
| Package | `klang/jcb-maximizer`, revision 2 |

## Good to know

- The hover help starts in Spanish. A button at the bottom switches it to English.
- Needs macOS 12 or later, though the maker’s page says older.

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

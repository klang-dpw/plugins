<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZeroLimit

**A limiter that adds no delay, for streaming, live work and masters.**

![A small dark window with a blue Threshold fader at the left, an Output fader at the right, tall blue input and output meters around a reduction meter, and multiband settings below.](<4/media/window.webp>)

*Threshold on the left, output on the right, and the reduction meter between the level meters.*

For holding a mix or a voice under a ceiling when any delay would be heard, as in a live stream or monitoring. You mostly set the threshold and the output.

It can work on the whole sound or split it into three, four or five bands, with the crossovers already chosen. The release can set itself, and lowering the threshold raises the level to match.

Meters show what goes in, what comes out and how much is held back, in peak, average or loudness. A scrolling waveform view shows the same over time.

## Hear it

- **Limited drums**: [without it](<4/media/limited-drums-before.flac>), [with it](<4/media/limited-drums.flac>). The body of the kit comes up while peaks are held. Set to: Threshold -15.
- **Levelled orchestra**: [without it](<4/media/levelled-orchestra-before.flac>), [with it](<4/media/levelled-orchestra.flac>). The quiet strings come up close to the loud ones. Set to: Threshold -28, Mode Single.

## Good for

- Live streams that must not clip
- Limiting while monitoring without delay
- Raising the loudness of a master

## What it offers

- No added latency
- Single band or 3, 4 or 5 bands
- Automatic release
- Automatic makeup gain
- Peak, RMS and loudness meters
- Waveform view

## Its main controls

| Control | What it does |
| --- | --- |
| Threshold | Turning it down limits more and raises the level to match. |
| Output Gain | Sets the output higher or lower, up to zero. |
| Mode | Limits the whole sound at once or in separate bands. |
| Band Count | Splits the sound into three, four or five bands. |
| Auto Release | Lets the limiter set its own recovery time. |

## Facts

|  |  |
| --- | --- |
| Maker | Jun Murakami |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Limiter, Mastering, Dynamics |
| Licence | [AGPL-3.0](<https://github.com/Jun-Murakami/ZeroLimit/blob/v1.1.7/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0; Jost and Red Hat Mono fonts: OFL-1.1 |
| Version | 1.1.7, of 2026-07-08 |
| Website | [jun-murakami.web.app/apps/zerolimit](<https://jun-murakami.web.app/apps/zerolimit>) |
| Source | [github.com/Jun-Murakami/ZeroLimit](<https://github.com/Jun-Murakami/ZeroLimit>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone, AAX, LV2 |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/Jun-Murakami/ZeroLimit](<https://github.com/Jun-Murakami/ZeroLimit>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 34 MB |
| Package | `klang/zerolimit`, revision 4 |

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ZeroLimit_1.1.7_macOS.pkg` from [github.com/Jun-Murakami/ZeroLimit/releases/download/v1.1.7/ZeroLimit\_1.1.7\_macOS.pkg](<https://github.com/Jun-Murakami/ZeroLimit/releases/download/v1.1.7/ZeroLimit_1.1.7_macOS.pkg>), 27 MB<br>SHA-256 `761e6be37071b931c08374325a569287d1e231a622361bffc0ab77e9fd27defc`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZeroLimit.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `ZeroLimit.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZeroLimit.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZeroLimit.clap` | ZeroLimit | `com.junmurakami.zerolimit` | 1.1.7 | Signed and notarized, team `AQDS3A93CQ` |
| `ZeroLimit.component` | ZeroLimit | `61756678:5a724c6d:4a6d6263` | 1.1.7 | Signed and notarized, team `AQDS3A93CQ` |
| `ZeroLimit.vst3` | ZeroLimit | `abcdef019182faeb4a6d62635a724c6d` | 1.1.7 | Signed and notarized, team `AQDS3A93CQ` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

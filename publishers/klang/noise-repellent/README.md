<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Noise Repellent

**Learns a noise and takes it out, with hum and hiss treated apart.**

![A grey-blue window at work: a grey sound, an orange noise line and a green curve with five points across a large graph, sliders at both sides, and advanced sliders below.](<6/media/maker.webp>)

*Once it has learned the noise, the green curve sets how much goes at each pitch.*

![The window with two reduction faders, Broadband and Tonal, beside a graph of the sound, the orange noise profile and the blue result.](<6/media/tonal.webp>)

*Unlinked, hiss and hum each get a fader of their own.*

For recordings with hiss, hum or a fan behind them. Play it a moment with only the noise, let it learn that, and turn the noise down.

You see what comes in, the noise it has learned and what is left over, all in one graph. If there is no moment with only noise, it can follow the noise as it changes instead.

You can listen to what it takes away, so you hear at once when it starts eating into the voice. A curve lets you clean one part of the spectrum harder than another, and hum can be treated apart from hiss.

## Hear it

- **Voice in hiss**: [without it](<6/media/voice-in-hiss-before.flac>), [with it](<6/media/voice-in-hiss.flac>). The hiss behind the voice sinks away. Set to: Adaptive Noise On, Master Reduction 25.

## Good for

- Hiss behind a spoken recording
- Hum or a fan under a vocal
- Cleaning a take that has a quiet gap

## What it offers

- Learns the noise from a quiet moment
- Follows a noise that changes
- Hum and hiss set apart
- Listen to what is removed
- A curve for how much, and where
- A mode with little delay for playing live

## Its main controls

| Control | What it does |
| --- | --- |
| Learn Noise | Listens to a stretch of noise alone and remembers it. |
| Master Reduction | Turns the noise down further. |
| Adaptive Noise | Follows a noise that changes as it goes. |
| Residual Listen | Plays only what is being taken away. |
| Transient Protection | Guards sudden attacks from being softened. |
| Low Latency | Shortens the delay, for playing live. |

## Facts

|  |  |
| --- | --- |
| Maker | Luciano Dato |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Noise reduction, Utility |
| Licence | [GPL-3.0-or-later](<https://github.com/lucianodato/noise-repellent/blob/v0.5.0/LICENSE>) |
| Copyright | Copyright 2026 Luciano Dato |
| Version | 0.5.0, of 2026-12-13 |
| Manual | [github.com/lucianodato/noise-repellent/blob/v0.5.0/README.md](<https://github.com/lucianodato/noise-repellent/blob/v0.5.0/README.md>) |
| Source | [github.com/lucianodato/noise-repellent](<https://github.com/lucianodato/noise-repellent>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 26.0 |
| Newer versions are looked for at | [github.com/lucianodato/noise-repellent](<https://github.com/lucianodato/noise-repellent>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 32 MB |
| Package | `klang/noise-repellent`, revision 6 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It needs macOS 26. Its maker aims to support older versions too, but this version was built for 26 alone.
- At the default settings it works about 92 ms behind, which your program makes up for in playback. Its low-latency mode is about 11 ms behind.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `noise-repellent-macOS-Universal-0.5.0.zip` from [github.com/lucianodato/noise-repellent/releases/download/v0.5.0/noise-repellent-macOS-Universal-0.5.0.zip](<https://github.com/lucianodato/noise-repellent/releases/download/v0.5.0/noise-repellent-macOS-Universal-0.5.0.zip>), 18 MB<br>SHA-256 `5a0c7b6ed92d9244bfd7fb6d7b960f923a4001b154e65601d7891af26a987f95`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Noise Repellent.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Noise Repellent.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Noise Repellent.component` | Noise Repellent | `61756678:4e726570:4c644e52` | 0.5.0 | By no developer (ad-hoc) |
| `Noise Repellent.vst3` | Noise Repellent | `abcdef019182faeb4c644e524e726570` | 0.5.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

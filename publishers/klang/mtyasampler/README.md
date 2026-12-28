<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# mtyaSampler

**A sampler that turns your own recordings into an instrument you can shape.**

![The main page with an orange waveform and a grain region, knobs for playback and filter, envelope and LFO pictures, an effect chain and a keyboard.](<1/media/mtyasampler-0.webp>)

*A sample played as grains, with filter, envelope, LFO and effects around it.*

![A grid of coloured zones over a keyboard, with a layer list below and mapping settings on the right.](<1/media/mtyasampler-1.webp>)

*Samples laid out across keys and velocities.*

![The main page with loop points marked on the waveform and a small box for finding start and end.](<1/media/mtyasampler-2.webp>)

*Finding the start, end and loop of a sample.*

![A dialog listing modulation sources, their targets and an amount slider for each.](<1/media/mtyasampler-3.webp>)

*The modulation matrix.*

For building playable instruments from your own sounds, or for bending a recording into pads and textures. It maps samples across the keys, plays them five ways and can record a whole instrument for you, take by take.

Drop in files or folders and they are laid out by key and velocity. Play them straight, looped, sliced or as a cloud of grains, then move things with envelopes, LFOs and four macros.

The Create page tells you which note comes next, counts you in, records, trims and maps each take. It can also play a hardware synth over MIDI and sample it on its own, while you do something else.

## Good for

- Turning a real instrument into one you can play from a keyboard
- Sampling a hardware synth without doing it by hand
- Making pads and textures out of a short recording
- Cutting a drum loop into slices across the keys

## What it offers

- One-shot, loop, ping-pong, slice and granular playback
- Layers across keys and velocities, with round robin
- A recording assistant, with automatic sampling over MIDI
- Filters that can ring on their own, three envelopes and four LFOs
- Six effects in any order
- Imports SFZ files and other common sampler formats

## Facts

|  |  |
| --- | --- |
| Maker | mtyas |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Sampler, Sound design |
| Licence | [GPL-3.0](<https://github.com/mtyas/mtyaSampler/blob/v0.3.0/LICENSE>) |
| Parts under other terms | Barlow: OFL-1.1; JetBrains Mono: OFL-1.1 |
| Version | 0.3.0, of 2026-12-26 |
| Website | [mtyas.com](<https://mtyas.com>) |
| Manual | [github.com/mtyas/mtyaSampler/blob/v0.3.0/docs/MANUAL.md](<https://github.com/mtyas/mtyaSampler/blob/v0.3.0/docs/MANUAL.md>) |
| Source | [github.com/mtyas/mtyaSampler](<https://github.com/mtyas/mtyaSampler>) |
| Formats | CLAP, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/mtyas/mtyaSampler](<https://github.com/mtyas/mtyaSampler>) |
| Looked at for what it does | A reviewer, version 0.3.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 30 MB |
| Package | `klang/mtyasampler`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It comes without sounds: a new instance is empty until you load or record samples.
- An early version (0.3). Its maker’s own notes say parts of it have not yet been tried in a DAW.
- No Audio Unit, so hosts that only load Audio Units cannot use it.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `mtyaSampler-macOS.zip` from [github.com/mtyas/mtyaSampler/releases/download/v0.3.0/mtyaSampler-macOS.zip](<https://github.com/mtyas/mtyaSampler/releases/download/v0.3.0/mtyaSampler-macOS.zip>), 17 MB<br>SHA-256 `ab63ef14efb10d81f6b0b6775cb85ecd606e4c99d0c0f167f9d94dc16d5cb93a`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `mtyaSampler.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `mtyaSampler.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `mtyaSampler.clap` | mtyaSampler | `com.mtya.mtyasampler` | 0.3.0 | By no developer (ad-hoc) |
| `mtyaSampler.vst3` | mtyaSampler | `abcdef019182faeb4d7479614d74536d` | 0.3.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

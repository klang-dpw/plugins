<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Ami Sampler

**An 8-bit sampler with the gritty voice of a late 80s home computer.**

![A blue and white retro computer window with a large white waveform, a list of twelve sample slots at the right, sliders and filter boxes below, and a keyboard along the bottom.](<1/media/window.webp>)

*The loaded sample fills the top, the twelve slots are listed at right, and the sliders sit below.*

For drums, stabs, basses and chords with the grain of old tracker music. Load up to twelve samples, play them from MIDI or the computer keyboard, and they come out in 8 bits, with the old output filters if you like.

Each of the twelve slots has its own volume, pan, envelope, loop points, tuning and MIDI range, and can play one note, four or eight at once. A sample and hold control lowers the rate for more crunch, and a note can glide.

One switch throws the notes of a chord hard left and right in turn, as the old sound chip did. It reads WAV, AIFF and several vintage sample formats, and can save your samples back out. It comes with no sounds, so bring your own.

## See it

- [Samples are loaded, looped and played on the sampler's keyboard](<https://www.youtube.com/watch?v=RB2A7nS6nuY>), by Elektronick Musick

## Good for

- Drum hits with old tracker grain
- Gritty stabs and basses from samples
- Chords thrown wide, left and right

## What it offers

- Twelve sample slots with envelope, loop and pan
- 8-bit playback with a sample and hold control
- Two switchable output filters of the old machine
- Alternating hard left and right for wide chords
- Loads WAV, AIFF, IFF, raw, BIN and BRR files
- Computer keyboard playing in tracker layout

## Its main controls

| Control | What it does |
| --- | --- |
| Samp n Hold0 | Toward -1, holds the first slot's samples less, for less crunch. |
| Attack0 | Makes notes of the first slot fade in more slowly. |
| Release0 | Lets notes of the first slot ring longer after release. |
| Channel Gliss0 | Makes the first slot glide longer between notes when it plays mono. |
| LED Filter | Switches on one of the old machine's output filters. |
| Vibrato Intensity | Deepens the wobble in pitch. |

## Facts

|  |  |
| --- | --- |
| Maker | \_astriid\_ |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Sampler, Lo-fi |
| Licence | [GPL-3.0](<https://github.com/astriiddev/Ami-Sampler-VST/blob/v0.7.2/LICENSE.txt>) |
| Version | 0.7.2, of 2024-05-01 |
| Source | [github.com/astriiddev/Ami-Sampler-VST](<https://github.com/astriiddev/Ami-Sampler-VST>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone, LV2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/astriiddev/Ami-Sampler-VST](<https://github.com/astriiddev/Ami-Sampler-VST>) |
| Looked at for what it does | A reviewer, version 0.7.2 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 20 MB |
| Package | `klang/ami-sampler`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Needs a separate sound library, which you get from its maker.
- An early version (0.7.2), with no new release since May 2024.
- Silent until you load a sample. It ships with none.
- Samples cannot be loaded with the load button while the host is playing.
- People report that it fails to load in Reaper, and that some hosts block sample loading.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `AmiSampler_macOS.pkg` from [github.com/astriiddev/Ami-Sampler-VST/releases/download/v0.7.2/AmiSampler\_macOS.pkg](<https://github.com/astriiddev/Ami-Sampler-VST/releases/download/v0.7.2/AmiSampler_macOS.pkg>), 11 MB<br>SHA-256 `64a8c4aa425784a7f346ed0e1ec789503676869ea7de7c359884181234f14454`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Ami Sampler.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Ami Sampler.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Ami Sampler.component` | Ami Sampler | `61756d75:5877716c:4d616e75` | 1.0.0 | By no developer (ad-hoc) |
| `Ami Sampler.vst3` | Ami Sampler | `abcdef019182faeb4d616e755877716c` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

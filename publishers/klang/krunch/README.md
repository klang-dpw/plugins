<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Krunch

**A low-pass filter that adds grit as you turn it up.**

![A small dark panel with a large arc knob labelled Krunch, coloured pink to orange, two short blue sliders for mix and output above it and two small buttons inside it.](<2/media/window.webp>)

*The big arc is the one main control, with mix and output above it.*

For roughing up drums, loops or a synth that sounds too clean. One large knob does the work, and a little of it is often enough.

The filter underneath changes how much it filters as the signal moves, and that movement adds harmonics of its own. Turning Krunch higher filters more, but some crunch is there even at low settings.

It works well with part of the dry sound mixed back in, to keep the top end. The output slider makes up any level lost, and oversampling can be switched on for a cleaner result.

## Hear it

- **Studio drums**: [without it](<2/media/studio-drums-before.flac>), [with it](<2/media/studio-drums.flac>). The kit turns darker and grittier. Set to: Krunch 80 %.
- **Synth bass**: [without it](<2/media/synth-bass-before.flac>), [with it](<2/media/synth-bass.flac>). Grit on the bass, with dry top mixed back. Set to: Krunch 90 %, Mix 70 %.

## Good for

- Roughing up a clean drum loop
- Adding grit to a polite synth
- Darkening a part while keeping some bite

## What it offers

- One main knob
- Dry and wet mix
- Output level
- Oversampling on or off
- Bypass for comparing

## Its main controls

| Control | What it does |
| --- | --- |
| Krunch | Filters more of the top away and adds grit. |
| Mix | Lets more of the filtered sound through, less of the dry. |
| Output | Makes up for level lost in the filter. |
| Oversample | Gives a cleaner result, and can change the tone. |

## Facts

|  |  |
| --- | --- |
| Maker | Matthijs Hollemans |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Filter, Saturation, Distortion |
| Licence | [GPL-3.0](<https://github.com/hollance/krunch/blob/v1.0.1/LICENSE.txt>) |
| Version | 1.0.1, of 2026-07-04 |
| Website | [audiodev.blog/krunch/](<https://audiodev.blog/krunch/>) |
| Source | [github.com/hollance/krunch](<https://github.com/hollance/krunch>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/hollance/krunch](<https://github.com/hollance/krunch>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 14 MB |
| Package | `klang/krunch`, revision 2 |

## Good to know

- Turning oversampling on can change the tone, not only how clean it is.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Krunch-v1.0.1.zip` from [github.com/hollance/krunch/releases/download/v1.0.1/Krunch-v1.0.1.zip](<https://github.com/hollance/krunch/releases/download/v1.0.1/Krunch-v1.0.1.zip>), 15 MB<br>SHA-256 `d7fb0976ae2025b3a9303e54efeb735dc1457ff177a8fd6f304a7a46e97ee4c1`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Krunch.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Krunch.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Krunch.component` | Krunch | `61756678:4b726e63:4476626c` | 1.0.1 | Signed and notarized, team `MGCEKGP4Y4` |
| `Krunch.vst3` | Krunch | `abcdef019182faeb4476626c4b726e63` | 1.0.1 | Signed and notarized, team `MGCEKGP4Y4` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

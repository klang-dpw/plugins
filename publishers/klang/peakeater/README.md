<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# PeakEater

**A clipper that shows you exactly how much of each peak it takes off.**

![A dark window filled by a blue waveform with red tips above a white horizontal line. A readout box sits top left, and a panel with six round knobs and a link button lies across the lower part.](<1/media/window.webp>)

*Red shows what is cut above the white ceiling line; the box counts the decibels removed.*

For making drums, a bus or a whole mix louder by shaving its peaks. Set the ceiling, pick how hard the edge is and watch what gets cut scroll past.

The waveform behind the controls shows what went in, with the removed part in another colour, and a readout tells you how many decibels were eaten. That makes it easy to stop before the damage is audible.

Six clipping shapes go from a hard edge to softer curves. Input and output can be linked, so driving it harder does not simply get louder. A dry/wet control mixes the clipped signal back with the original, and oversampling goes up to 32x.

## Hear it

- **Studio drums**: [without it](<1/media/studio-drums-before.flac>), [with it](<1/media/studio-drums.flac>). The sharp tops of the hits are flattened and the rest comes forward. Set to: CEILING -24, OVERSAMPLE x4.
- **Club mix**: [without it](<1/media/club-mix-before.flac>), [with it](<1/media/club-mix.flac>). The peaks of the kick are rounded off and the mix sits closer together. Set to: INPUT 6, CEILING -16, ALGORITHM TANGENT, OVERSAMPLE x4.

## See it

- [Peaks are clipped while the ceiling and curve type change](<https://www.youtube.com/watch?v=QEikAfiVDOs>), by FREE PLUGINS FREE
- [Trying the clipper on a track, knob by knob](<https://www.youtube.com/watch?v=kgwgiIgtA94>), by Benedict Roff-Marsh

## Good for

- Drum hits that poke far above the rest
- A bus that needs to get louder
- A whole mix with stray sharp peaks
- Seeing how much you are cutting off

## What it offers

- Six clipping shapes from hard to soft
- Ceiling control with a scrolling picture of what is cut
- Linked input and output gain
- Dry/wet mix
- Oversampling up to 32x
- Resizable window

## Its main controls

| Control | What it does |
| --- | --- |
| CEILING | Raises the level above which peaks are cut off. |
| INPUT | Drives the signal harder into the ceiling. |
| ALGORITHM | Chooses the clipping shape, from a hard edge to softer curves. |
| DRYWET | Mixes in more of the clipped signal and less of the original. |
| OUTPUT | Makes the result louder after clipping. |
| OVERSAMPLE | Raises the internal sample rate used for clipping, up to 32 times. |

## Facts

|  |  |
| --- | --- |
| Maker | T-Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Saturation, Dynamics, Mastering |
| Licence | [GPL-3.0](<https://github.com/vvvar/PeakEater/blob/v0.8.2/LICENSE.md>) |
| Version | 0.8.2, of 2023-08-20 |
| Source | [github.com/vvvar/PeakEater](<https://github.com/vvvar/PeakEater>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 12.6 |
| Newer versions are looked for at | [github.com/vvvar/PeakEater](<https://github.com/vvvar/PeakEater>) |
| Looked at for what it does | A reviewer, version 0.8.2 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 21 MB |
| Package | `klang/peakeater`, revision 1 |

## Good to know

- With oversampling on, peaks can end up above the ceiling, so don’t rely on it as a final limiter.
- There are open reports that it does not load on older versions of macOS, up to Catalina.
- The latest release is from 2023 and its number is below 1.0.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `peakeater-v0.8.2-macOS-universal.dmg` from [github.com/vvvar/PeakEater/releases/download/v0.8.2/peakeater-v0.8.2-macOS-universal.dmg](<https://github.com/vvvar/PeakEater/releases/download/v0.8.2/peakeater-v0.8.2-macOS-universal.dmg>), 10 MB<br>SHA-256 `0df88ee26481843d0cc7762377bfefbb489a147a96fe6a9f2b9962834b92ba06`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `peakeater.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `peakeater.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `peakeater.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `peakeater.clap` | peakeater | `com.T-Audio.peakeater` | 0.8.2 | Signed and notarized, team `WPRRN2T732` |
| `peakeater.component` | peakeater | `61756678:54617065:5461646f` | 0.8.2 | Signed and notarized, team `WPRRN2T732` |
| `peakeater.vst3` | peakeater | `abcdef019182faeb5461646f54617065` | 0.8.2 | Signed and notarized, team `WPRRN2T732` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

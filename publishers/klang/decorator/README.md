<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Decorator

**A tape saturation pedal for guitar with two knobs and a footswitch.**

![A tall brushed metal pedal with a large Saturation knob, a smaller Volume knob, the name Decorator, a red light and a round footswitch.](<4/media/window.webp>)

*Two knobs and a footswitch: that is all of it.*

![Five of the metal pedals in a row, with the Saturation and Volume knobs turned to different places; the first has its light off.](<4/media/settings.webp>)

*Two knobs are all there is; a red light says that it is on.*

For giving a guitar the thickness of driven tape, from almost clean to heavy and squashed. It is modelled from ten neural captures of one digital stompbox, so there is nothing to load.

Saturation moves smoothly between the captured settings, and Volume follows the loudness curve measured on the pedal. A third setting at the bottom tells it how hot your audio interface is, so that the drive behaves as the pedal would.

It is a mono effect: a stereo input is summed and the same result comes out on both sides. Only the saturation half of the pedal is modelled, without its echo or hiss.

## Hear it

- **Thick guitar**: [without it](<4/media/thick-guitar-before.flac>), [with it](<4/media/thick-guitar.flac>). The clean strum turns dense and squashed. Set to: Saturation 4:00.
- **Warm bass line**: [without it](<4/media/warm-bass-line-before.flac>), [with it](<4/media/warm-bass-line.flac>). The bass notes grow thicker with tape drive. Set to: Saturation 2:00.

## Good for

- Thickening a clean guitar with driven tape
- Squashing a part until it sounds heavy
- A touch of warmth before an amp

## What it offers

- Saturation and Volume, as on the pedal
- Ten built-in captures blended as you turn
- Interface level setting for calibration
- Footswitch bypass without clicks
- Resizable window

## Its main controls

| Control | What it does |
| --- | --- |
| Saturation | Drives the tape harder, from almost clean to heavy and squashed. |
| Volume | Raises the output level of the pedal. |

## Facts

|  |  |
| --- | --- |
| Maker | Alex Zarco |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Saturation, Guitar, Tape |
| Licence | [GPL-3.0](<https://github.com/alejandrozarco/decorator/blob/v0.1.0/LICENSE>) |
| Parts under other terms | Neural Amp Modeler core: MIT; iPlug2: Zlib; Eigen: MPL-2.0; Montserrat, Archivo Black and Michroma fonts: OFL-1.1 |
| Version | 0.1.0, of 2026-11-27 |
| Website | [alejandrozarco.github.io/decorator/](<https://alejandrozarco.github.io/decorator/>) |
| Source | [github.com/alejandrozarco/decorator](<https://github.com/alejandrozarco/decorator>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/alejandrozarco/decorator](<https://github.com/alejandrozarco/decorator>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 63 MB |
| Package | `klang/decorator`, revision 4 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- A stereo signal is summed to mono.
- Set the interface level to your own input’s rating, or it will drive too much or too little.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `Decorator-AU-macOS.zip` from [github.com/alejandrozarco/decorator/releases/download/v0.1.0/Decorator-AU-macOS.zip](<https://github.com/alejandrozarco/decorator/releases/download/v0.1.0/Decorator-AU-macOS.zip>), 18 MB<br>SHA-256 `59bec3eda0fcea4dcc5fe90d74009ae16e735b76a56b0b906e78becd4d6c3c10`
   - Apple silicon and Intel: `Decorator-VST3-macOS.zip` from [github.com/alejandrozarco/decorator/releases/download/v0.1.0/Decorator-VST3-macOS.zip](<https://github.com/alejandrozarco/decorator/releases/download/v0.1.0/Decorator-VST3-macOS.zip>), 19 MB<br>SHA-256 `4df03684cead3856d76c4d0fcb8c9f3b65cd23434e5ea6992e53921b9beb04cd`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Decorator.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Decorator.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Decorator.component` | Decorator | `61756678:44637274:44637270` | 0.1.0 | By no developer (ad-hoc) |
| `Decorator.vst3` | Decorator | `f2aee70d00de4f4e4463727044637274` | 0.1.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

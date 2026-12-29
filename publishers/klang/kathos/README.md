<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Kathos

**Spectrum, spectrogram, stereo scope, loudness meter, tuner and note wheel for the Mac.**

![Kathos Suite in amber with a spectrogram and a spectrum curve on top, a vectorscope and level meter at the right, and a tuner with its history and a note wheel below.](<2/media/window.webp>)

*All panels of the suite together*

![Kathos Suite in green with a spectrogram above spectrum bars, and a vectorscope above peak and loudness meters.](<2/media/window-2.webp>)

*The suite in green, with four of its panels*

![Kathos Analyzer with a blue spectrum curve, a faint peak hold line and a readout giving frequency, note and level under the mouse.](<2/media/window-3.webp>)

*The analyzer on its own, with its readout*

![Kathos Spectrogram showing music as bright lines over time on a dark background, with a frequency scale and colour bar at the right.](<2/media/window-4.webp>)

*The spectrogram on its own*

A set of seven analysers for watching a mix, a master or an instrument. Use them together in one window you can arrange, or open only the one you need. The sound passes through untouched.

The installer holds Kathos Suite, which puts the panels in one window, and Kathos Analyzer, Vectorscope, Spectrogram, Meter, Tuner and Compass on their own. The meter shows peaks, true peaks and loudness, or analog style needles. The tuner draws your pitch over time, and Compass names the chord it hears on a wheel of twelve notes.

Panels can be moved, resized and hidden, and there are colour themes and presets, down to a thin strip for the top of the screen.

## Good for

- A mix bus where loudness and peaks need watching
- Finding muddy or harsh areas in a track
- Checking stereo width and phase before release
- Tuning a bass or guitar and seeing how notes settle

## What it offers

- Kathos Suite: all the panels in one window
- Analyzer and Spectrogram for the frequency content
- Vectorscope with correlation for stereo width
- Meter with true peak and loudness, or VU needles
- Tuner with pitch history, and Compass for notes and chords
- Zero latency, sound left untouched

## Its main controls

| Control | What it does |
| --- | --- |
| Freeze | Switched on, holds the display still so you can read it. |

## Facts

|  |  |
| --- | --- |
| Maker | Scannou |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Metering, Utility, Mastering, Stereo |
| Plugins in it | Kathos Analyzer, Kathos Compass, Kathos Meter, Kathos Spectrogram, Kathos Suite, Kathos Tuner, Kathos Vectorscope |
| Licence | [MIT](<https://github.com/Scannou/kathos/blob/v0.3.3/LICENSE>) |
| Copyright | Copyright (c) 2026 Scannou |
| Parts under other terms | fb2k-components-mac-suite (code ported from it): MIT |
| Version | 0.3.3, of 2026-12-27 |
| Website | [scannou.github.io/kathos/](<https://scannou.github.io/kathos/>) |
| Source | [github.com/Scannou/kathos](<https://github.com/Scannou/kathos>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/Scannou/kathos](<https://github.com/Scannou/kathos>) |
| Looked at for what it does | A reviewer, version 0.3.3 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 74 MB |
| Package | `klang/kathos`, revision 2 |

## Good to know

- An early version, 0.3.3.
- It needs macOS 12 or later.
- The standalone apps can listen to everything the Mac plays, from macOS 14.2; macOS asks for your permission first.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Kathos-Plugins-0.3.3.pkg` from [github.com/Scannou/kathos/releases/download/v0.3.3/Kathos-Plugins-0.3.3.pkg](<https://github.com/Scannou/kathos/releases/download/v0.3.3/Kathos-Plugins-0.3.3.pkg>), 31 MB<br>SHA-256 `17fb4628a783394a03448a6ce96b9487dcd3fa4d9d1fbbe5c006619e84b187da`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Kathos Analyzer.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kathos Analyzer.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kathos Analyzer.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `Kathos Compass.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kathos Compass.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kathos Compass.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `Kathos Meter.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kathos Meter.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kathos Meter.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `Kathos Spectrogram.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kathos Spectrogram.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kathos Spectrogram.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `Kathos Suite.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kathos Suite.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kathos Suite.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `Kathos Tuner.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kathos Tuner.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kathos Tuner.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `Kathos Vectorscope.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Kathos Vectorscope.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Kathos Vectorscope.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Kathos Analyzer.clap` | Kathos Analyzer | `com.scannou.kathos.analyzer` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Analyzer.component` | Kathos Analyzer | `61756678:4b746841:53636e75` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Analyzer.vst3` | Kathos Analyzer | `853e2361e9c25aba83340e0af1b72346` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Compass.clap` | Kathos Compass | `com.scannou.kathos.compass` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Compass.component` | Kathos Compass | `61756678:4b746843:53636e75` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Compass.vst3` | Kathos Compass | `a1c6fa6c460652fa88741f861cf2402e` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Meter.clap` | Kathos Meter | `com.scannou.kathos.meter` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Meter.component` | Kathos Meter | `61756678:4b74684d:53636e75` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Meter.vst3` | Kathos Meter | `57e56b77d3ed50bb9b6a2241d6981d8c` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Spectrogram.clap` | Kathos Spectrogram | `com.scannou.kathos.spectrogram` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Spectrogram.component` | Kathos Spectrogram | `61756678:4b746847:53636e75` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Spectrogram.vst3` | Kathos Spectrogram | `30ab731b2f0553ee8e9fded4499ae483` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Suite.clap` | Kathos Suite | `com.scannou.kathos.suite` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Suite.component` | Kathos Suite | `61756678:4b746855:53636e75` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Suite.vst3` | Kathos Suite | `b21eaed8155a5a3d906f86206458dfad` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Tuner.clap` | Kathos Tuner | `com.scannou.kathos.tuner` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Tuner.component` | Kathos Tuner | `61756678:4b746854:53636e75` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Tuner.vst3` | Kathos Tuner | `20ed64fcfeaf562c84b30c6c15e0631b` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Vectorscope.clap` | Kathos Vectorscope | `com.scannou.kathos.vectorscope` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Vectorscope.component` | Kathos Vectorscope | `61756678:4b746856:53636e75` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |
| `Kathos Vectorscope.vst3` | Kathos Vectorscope | `a7bedb7cf754553baea8564218f1c5f5` | 0.3.3 | Signed and notarized, team `LXFU9AF94D` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

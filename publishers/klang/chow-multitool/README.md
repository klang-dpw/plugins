<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ChowMultiTool

**Equalizers, a waveshaper and test tones, behind one menu.**

![A grey toolbar over a black grid. A white curve rises and falls between eight coloured round points, and a row of coloured band buttons runs along the bottom.](<7/media/window.webp>)

*The white curve shows the equalizer; each coloured point is a band you can drag.*

![A grey window with a red curve that swings up and down, and a typed formula across the middle.](<7/media/more-1.webp>)

*The waveshaper can take its curve from a formula you type.*

![A dark graph with crossing blue curves and two orange bars at the split points.](<7/media/more-2.webp>)

*The band splitter shows where three bands meet, and how steeply.*

For the small jobs that rarely get a plugin of their own. Pick a tool from the menu: an equalizer, a waveshaper you draw, a band splitter, a signal generator or a precise filter.

ChowMultiTool collects the small things that rarely justify their own plugin. Select a tool from the menu and the window becomes an equalizer, a drawable waveshaper, a test-tone generator or a band splitter.

It opens on its title page with no tool selected, so it does nothing until you ask. Presets are stored per tool.

## Hear it

- **Dry groove**: [without it](<7/media/dry-groove-before.flac>), [with it](<7/media/dry-groove.flac>). The equalizer lifts the kick and opens the hats. Set to: Tool EQ, EQ Band 2 On/Off On, EQ Band 2 Gain 12 dB, EQ Band 6 On/Off On, EQ Band 6 Type High-Shelf, EQ Band 6 Gain 12 dB.
- **Folded bass**: [without it](<7/media/folded-bass-before.flac>), [with it](<7/media/folded-bass.flac>). The waveshaper gives the bass a rough, buzzing edge. Set to: Tool Waveshaper, Waveshaper Shape Fold Fuzz, Waveshaper Gain 6 dB.
- **Filtered synth**: [without it](<7/media/filtered-synth-before.flac>), [with it](<7/media/filtered-synth.flac>). The highs close off and the cutoff rings. Set to: Tool SVF, SVF Cutoff 700 Hz, SVF Q 4.

## See it

- [A curve is drawn by hand and the equalizer bands fit themselves to it](<https://www.youtube.com/watch?v=QqK7k7NHpsw>), by Chowdhury DSP
- [A silent tour of the equalizers, the waveshaper and the band splitter](<https://www.youtube.com/watch?v=42MhWM9lICQ>), by FREE PLUGINS FREE

## Good for

- Quick tone shaping on a track
- Drawing your own distortion curve
- A test tone for checking your signal
- Splitting a sound into separate bands

## What it offers

- Digital and analog-style equalizers
- Drawable waveshaper
- Signal generator
- Band splitter
- Brick-wall and state-variable filters

## Its main controls

| Control | What it does |
| --- | --- |
| Tool | Chooses which tool the window becomes. |
| Waveshaper Shape | Chooses the curve that bends the sound. |
| Waveshaper Gain | Pushes the sound harder into the waveshaper. |
| SVF Cutoff | Moves the filter's cutoff higher up the spectrum. |
| SVF Q | Sharpens the filter's resonance around its cutoff. |
| Analog EQ Bass Boost | Adds more low end in the analog-style equalizer. |
| Analog EQ Treble Boost | Adds more highs in the analog-style equalizer. |

## Facts

|  |  |
| --- | --- |
| Maker | chowdsp |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Utility, EQ, Filter |
| Licence | [GPL-3.0](<https://github.com/Chowdhury-DSP/ChowMultiTool/blob/v1.1.0/LICENSE>) |
| Version | 1.1.0, of 2024-02-13 |
| Website | [chowdsp.com/products.html](<https://chowdsp.com/products.html>) |
| Source | [github.com/Chowdhury-DSP/ChowMultiTool](<https://github.com/Chowdhury-DSP/ChowMultiTool>) |
| Formats | AU, VST3 |
| Its maker also has | CLAP, AAX |
| Oldest macOS | 10.12 |
| Newer versions are looked for at | [github.com/Chowdhury-DSP/ChowMultiTool](<https://github.com/Chowdhury-DSP/ChowMultiTool>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 72 MB |
| Package | `klang/chow-multitool`, revision 7 |

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `ChowMultiTool-Mac-1.1.0.dmg` from [github.com/Chowdhury-DSP/ChowMultiTool/releases/download/v1.1.0/ChowMultiTool-Mac-1.1.0.dmg](<https://github.com/Chowdhury-DSP/ChowMultiTool/releases/download/v1.1.0/ChowMultiTool-Mac-1.1.0.dmg>), 31 MB<br>SHA-256 `d56bd047d8d833306890ebc05102f1d4da31045d1986982caf571c98cdf3f747`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ChowMultiTool.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ChowMultiTool.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ChowMultiTool.component` | ChowMultiTool | `61756d66:4d6c7434:43686f77` | 1.1.0 | Signed and notarized, team `46MK76T24B` |
| `ChowMultiTool.vst3` | ChowMultiTool | `abcdef019182faeb43686f774d6c7434` | 1.1.0 | Signed and notarized, team `46MK76T24B` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

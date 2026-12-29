<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FILT-R

**A filter with patterns you draw for cutoff and resonance.**

![A black window with blue controls: a row of twelve pattern numbers, knobs for cutoff, resonance and envelope, and a large grid where a white zigzag line is drawn over a blue waveform.](<6/media/window.webp>)

*The white line on the grid is the drawn pattern, over the incoming sound in blue.*

For turning a held chord or a flat loop into rhythm. Draw how the filter moves over the bar, draw the resonance too if you like, and let it follow the song or the playing.

FILT-R turns a static sound into a rhythm. Draw the cutoff movement on a grid, choose a filter type and let it run in sync with the host, or retrigger it from audio or MIDI.

Resonance has its own pattern, so peaks can land where you want them. A sequencer and a randomizer help when the grid is empty.

## Hear it

- **Sweeping arpeggio**: [without it](<6/media/sweeping-arpeggio-before.flac>), [with it](<6/media/sweeping-arpeggio.flac>). A resonant filter opens and closes over the line. Set to: Waves 1, Filter Type Analog 24, Sync Rate Hz, Rate Hz 0.52, Resonance 0.5, Cutoff Offset -0.12.
- **Pulsing drums**: [without it](<6/media/pulsing-drums-before.flac>), [with it](<6/media/pulsing-drums.flac>). A band-pass sweep moves through the kit on each beat. Set to: Filter Mode Band Pass, Sync Rate Hz, Rate Hz 1.77, Resonance 0.4.

## See it

- [Patterns picked and redrawn while the filter runs on a track](<https://www.youtube.com/watch?v=tUARh3lLYLA>), by Free VST Plugins

## Good for

- Turning held chords into rhythmic movement
- Drawn filter sweeps in time with the song
- Filter moves triggered by audio or MIDI

## What it offers

- Many filter types and slopes
- Separate patterns for cutoff and resonance
- Twelve patterns switched by MIDI
- Paint mode with your own shapes
- Envelope followers
- Sequencer and randomizer

## Its main controls

| Control | What it does |
| --- | --- |
| Filter Type | Picks the character and slope of the filter. |
| Filter Mode | Chooses low, band, high, stop or peak filtering. |
| Sync | Sets how long one pass of the pattern lasts. |
| Resonance | Sharpens the peak at the cutoff point. |
| Filter Drive | Pushes the filter harder for more grit. |
| Mix | Blends in more of the filtered sound. |

## Facts

|  |  |
| --- | --- |
| Maker | tiagolr |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Filter, Modulation |
| Licence | [AGPL-3.0](<https://github.com/tiagolr/filtr/blob/v1.3.0/LICENSE>) |
| Version | 1.3.0, of 2026-07-06 |
| Website | [github.com/tiagolr/filtr](<https://github.com/tiagolr/filtr>) |
| Source | [github.com/tiagolr/filtr](<https://github.com/tiagolr/filtr>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 10.13 |
| Newer versions are looked for at | [github.com/tiagolr/filtr](<https://github.com/tiagolr/filtr>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 24 MB |
| Package | `klang/filt-r`, revision 6 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `filtr-macos-v1.3.0.zip` from [github.com/tiagolr/filtr/releases/download/v1.3.0/filtr-macos-v1.3.0.zip](<https://github.com/tiagolr/filtr/releases/download/v1.3.0/filtr-macos-v1.3.0.zip>), 13 MB<br>SHA-256 `4a3c2f6128dd6c9b883857ac1bf37d8265dd3e44c9fe77a03f8c61d2834f43f1`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FILT-R.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FILT-R.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FILT-R.component` | FILT-R | `61756d66:666c7472:54696c72` | 1.3.0 | By no developer (ad-hoc) |
| `FILT-R.vst3` | FILT-R | `abcdef019182faeb54696c72666c7472` | 1.3.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Chord Analyzer

**Shows the name of the chord you are playing, and what might come next.**

![The Chord Analyzer window: a large chord name at the top, a strip of recent chords, key and mode menus, a panel of suggestions, and buttons to record, clear and drag the MIDI out.](<1/media/chord-analyzer.webp>)

For writing and practising with a keyboard or a MIDI part. It names the chord as you play, shows its place in the key and suggests chords that could follow.

The MIDI passes straight through, so you can put it in front of any instrument. Recent chords stay on screen, inversions and slash chords are spelled out, and suggestions come in three levels of adventure.

You can record a progression and drag it into your song as MIDI.

## What it offers

- Chord names with inversions and slash chords
- Roman numerals for the key you choose
- Suggestions for the next chord at three levels
- Record a progression and drag it out as MIDI
- Follows the sustain pedal if you like

## Facts

|  |  |
| --- | --- |
| Maker | Dusk Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | MIDI: Utility |
| Plugins in it | Chord Analyzer MIDI, Chord Analyzer |
| Licence | [GPL-3.0](<https://github.com/dusk-audio/dusk-audio-plugins/blob/chord-analyzer-v1.3.0/LICENSE>) |
| Parts under other terms | JUCE 8: AGPL-3.0 |
| Version | 1.3.0, of 2026-09-21 |
| Website | [dusk-audio.github.io/](<https://dusk-audio.github.io/>) |
| Manual | [github.com/dusk-audio/dusk-audio-plugins/blob/chord-analyzer-v1.3.0/manuals/chord-analyzer.md](<https://github.com/dusk-audio/dusk-audio-plugins/blob/chord-analyzer-v1.3.0/manuals/chord-analyzer.md>) |
| Source | [github.com/dusk-audio/dusk-audio-plugins](<https://github.com/dusk-audio/dusk-audio-plugins>) |
| Formats | AU, VST3, CLAP |
| Its maker also has | LV2 |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/dusk-audio/dusk-audio-plugins](<https://github.com/dusk-audio/dusk-audio-plugins>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 83 MB |
| Package | `klang/chord-analyzer`, revision 1 |

## Good to know

- It needs at least three notes to name a chord.
- It comes in two forms, a MIDI effect and an instrument, because music programs differ in which they accept.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `chord-analyzer-macos.zip` from [github.com/dusk-audio/dusk-audio-plugins/releases/download/chord-analyzer-v1.3.0/chord-analyzer-macos.zip](<https://github.com/dusk-audio/dusk-audio-plugins/releases/download/chord-analyzer-v1.3.0/chord-analyzer-macos.zip>), 30 MB<br>SHA-256 `b3c6d062d1a89883b2e1454577c0e3bedad0cb9db0094d2e3fd4bb200463ac2e`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Chord Analyzer MIDI.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Chord Analyzer MIDI.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
   - `Chord Analyzer.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Chord Analyzer.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Chord Analyzer.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Chord Analyzer MIDI.component` | Chord Analyzer MIDI | `61756d69:43684d69:4475736b` | 1.3.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `Chord Analyzer MIDI.vst3` | Chord Analyzer MIDI | `56535443684d6963686f726420616e61` | 1.3.0 | By no developer (ad-hoc) |
| `Chord Analyzer.clap` | Chord Analyzer | `com.dusk-audio.chord-analyzer` | 1.3.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `Chord Analyzer.component` | Chord Analyzer | `61756d75:4368416e:4475736b` | 1.3.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `Chord Analyzer.vst3` | Chord Analyzer | `5653544368416e63686f726420616e61` | 1.3.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

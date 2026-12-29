<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# master\_me

**Automatic mastering for streams, podcasts and broadcasts.**

![A dark grey window on its expert page: small panels for gate, EQ, leveler, compressors and limiter joined by arrows, between tall green and purple level meters.](<5/media/maker.webp>)

*Expert mode opens every stage, from the gate to the final limiter.*

![The easy page: a welcome text above an empty loudness graph, a target slider at the left, and five preset buttons along the bottom.](<5/media/window.webp>)

*Easy mode: pick one of the presets along the bottom, and set the loudness target at the left.*

For a stream, a podcast or a rough mix that should stay at a steady loudness. Set a target, pick a preset for speech or music, and it looks after the rest. Expert mode opens every stage.

master\_me was made by a mastering engineer who wanted live streams to sound better. Choose a preset such as speech or music, set the loudness target, and it looks after the rest continuously: levelling, equalization, compression and limiting.

Expert mode opens each stage. Use it on a stream output, a podcast, or a rough mix that needs to stand next to finished records.

## Hear it

- **Finished drum loop**: [without it](<5/media/finished-drum-loop-before.flac>), [with it](<5/media/finished-drum-loop.flac>). The hits come out denser and more even. Set to: Target -14, kneecomp strength 70, low strength 40, high strength 40, limiter strength 100.
- **Levelled piano**: [without it](<5/media/levelled-piano-before.flac>), [with it](<5/media/levelled-piano.flac>). The quiet notes come up until all sit close together. Set to: Target -14, leveler speed 100, leveler max + 40, kneecomp strength 100, kneecomp tar-thresh -12, low strength 60, high strength 60, limiter strength 100.

## Good for

- Keeping a live stream at steady loudness
- Finishing a podcast without much setup
- Bringing a rough mix up beside finished records

## What it offers

- Automatic levelling to a loudness target
- Easy and expert modes
- Gate, equalizer, levelling and compression stages
- Multiband mid/side compressor
- Limiter and brick wall
- Presets for speech and music platforms

## Its main controls

| Control | What it does |
| --- | --- |
| Target | Aims for a louder finished level. |
| leveler speed | Makes the automatic levelling react faster. |
| kneecomp strength | Makes the compression stage press harder. |
| eq tilt gain | Tilts the tonal balance toward the highs. |
| limiter strength | Makes the limiter hold peaks more firmly. |

## Facts

|  |  |
| --- | --- |
| Maker | Klaus Scheuermann |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Mastering, Loudness |
| Licence | [GPL-3.0](<https://github.com/trummerschlunk/master_me/blob/1.3.1/LICENSE>) |
| Version | 1.3.1, of 2025-07-02 |
| Website | [master-me.com/](<https://master-me.com/>) |
| Source | [github.com/trummerschlunk/master\_me](<https://github.com/trummerschlunk/master_me>) |
| Formats | AU, VST3 |
| Its maker also has | CLAP, LV2, VST2, Standalone |
| Oldest macOS | 10.12 |
| Newer versions are looked for at | [github.com/trummerschlunk/master\_me](<https://github.com/trummerschlunk/master_me>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 8 MB |
| Package | `klang/master-me`, revision 5 |

## Before it is installed

- Not signed, and not checked by Apple.

## Good to know

- Its files call themselves 1.0.0, though this is release 1.3.1.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `master_me-1.3.1-macos-universal.dmg` from [github.com/trummerschlunk/master\_me/releases/download/1.3.1/master\_me-1.3.1-macos-universal.dmg](<https://github.com/trummerschlunk/master_me/releases/download/1.3.1/master_me-1.3.1-macos-universal.dmg>), 13 MB<br>SHA-256 `8c092dce8afcb462e573c88fcda184797967fa82ecd839372509d2916da014b5`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `master_me.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `master_me.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `master_me.component` | master\_me | `61756678:536e6447:4b6c5363` | 1.0.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `master_me.vst3` | master\_me | `2046504473616c6347646e5300000000` | 1.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

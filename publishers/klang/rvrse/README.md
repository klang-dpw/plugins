<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# RVRSE

**Turns one hit sample into a reversed reverb riser that lands on the beat.**

![A dark window with a yellow RVRSE title, a Load Sample button, a wide empty waveform area, riser knobs in a panel below left, hit volume in a panel at right and a volume slider at the bottom.](<1/media/window.webp>)

*Load a sample at the top; riser knobs sit on the left, the hit's on the right.*

For transitions built from your own sounds: load a drum hit, a stab or a short word and get a swell that leads into it. The riser is timed to the song’s tempo, and the original hit follows on the beat.

The riser is your sample put through reverb, turned around and stretched to the length you choose, from a quarter of a beat to sixteen beats. So the build up always shares the colour of the hit it leads to.

Trim the sample by its ends, set how long the riser rings on under the hit, and add a stutter you can ride with the mod wheel. Play it from a MIDI note, or export the whole move as a WAV file and drop it on a track.

## See it

- [A sample is loaded and shaped into a riser, control by control](<https://www.youtube.com/watch?v=FOL9EDiLp4k>), by CoinxDaProducer

## Good for

- Build-ups made from your own drum hit
- A swell that leads into a chorus
- Turning a short word into a transition

## What it offers

- Builds a riser from any WAV or AIFF hit
- Lengths from a quarter beat to sixteen beats, following the tempo
- Trim the hit and let the riser ring on beneath it
- Stutter gate on the mod wheel and expression
- Exports the riser and hit as a 24-bit WAV

## Its main controls

| Control | What it does |
| --- | --- |
| Riser Length | Makes the riser last more beats before the hit. |
| Fade In | Makes the riser fade in over more of its length. |
| Riser Volume | Makes the reversed swell louder. |
| Hit Volume | Makes the hit on the beat louder. |
| Riser Release | Lets the riser ring on longer under the hit. |
| Stutter Rate | Chops the riser faster with the stutter gate. |
| Stutter Depth | Makes the stutter gaps cut deeper. |

## Facts

|  |  |
| --- | --- |
| Maker | SamuFL |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Sampler, Sound design, Reverb |
| Licence | [MIT](<https://github.com/SamuFL/rverse/blob/v1.1.0/LICENSE>) |
| Copyright | Copyright (c) 2026 Samuel Ferraz-Leite |
| Parts under other terms | Airwindows MatrixVerb: MIT |
| Version | 1.1.0, of 2026-08-02 |
| Website | [samufl.com](<https://samufl.com>) |
| Manual | [github.com/SamuFL/rverse/blob/v1.1.0/RVRSE/manual/RVRSE%20manual.txt](<https://github.com/SamuFL/rverse/blob/v1.1.0/RVRSE/manual/RVRSE%20manual.txt>) |
| Source | [github.com/SamuFL/rverse](<https://github.com/SamuFL/rverse>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 10.15 |
| Newer versions are looked for at | [github.com/SamuFL/rverse](<https://github.com/SamuFL/rverse>) |
| Looked at for what it does | A reviewer, version 1.1.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 11 MB |
| Package | `klang/rvrse`, revision 1 |

## Good to know

- Needs a separate sound library, which you get from its maker.
- Silent until you load a sample of your own. The Store installs the plugin alone, without samples.
- It is an instrument played by MIDI notes, not an effect on an audio track.
- A project remembers where the sample file is, not the sound, so keep the file in place.
- The stutter is not included in exported files, and very short trimmed hits can leave the riser tail too long.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `RVRSE-1.1.0-macOS.pkg` from [github.com/SamuFL/rverse/releases/download/v1.1.0/RVRSE-1.1.0-macOS.pkg](<https://github.com/SamuFL/rverse/releases/download/v1.1.0/RVRSE-1.1.0-macOS.pkg>), 8 MB<br>SHA-256 `d6071e3e9509383cb8e132526f3925db31bab3c20bb859de016d5aa03ab7ef76`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `RVRSE.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `RVRSE.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `RVRSE.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `RVRSE.clap` | RVRSE | `com.SamuFL.RVRSE` | 1.1.0 | Signed and notarized, team `W48TYUTFTV` |
| `RVRSE.component` | RVRSE | `61756d75:35537049:536d464c` | 1.1.0 | Signed and notarized, team `W48TYUTFTV` |
| `RVRSE.vst3` | RVRSE | `f2aee70d00de4f4e536d464c35537049` | 1.1.0 | Signed and notarized, team `W48TYUTFTV` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

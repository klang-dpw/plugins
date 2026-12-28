<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# SnapTune

**Pitch correction for vocals, from gentle to hard tune.**

![A dark green window with key and scale choices on top, a tuner gauge and retune speed knob at left, a graph of sung and corrected notes at right and a row of knobs below.](<1/media/snaptune-0.webp>)

*Sung notes and corrected notes on the pitch graph*

![The SnapTune window: a dark green panel with key and scale buttons on top, a tuner gauge and retune speed knob at left, a pitch graph at right and a row of knobs below.](<1/media/snaptune.webp>)

For a voice that needs to sit in key, either without anyone noticing or with the robotic snap as an effect. Pick the key and how fast it pulls notes in.

A tuner gauge and a moving graph show what was sung and what comes out. It can suggest the key after hearing you sing, or follow notes you play over MIDI.

Studio mode keeps the voice’s character for mixing. Live mode answers much faster for monitoring while you record.

## Good for

- A lead vocal that drifts off key
- The stepped robot effect on a hook
- Hearing yourself in tune while recording

## What it offers

- 13 scales and custom notes
- Key detection
- Formant shift
- Studio and Live modes
- MIDI target notes
- Keep or add vibrato

## Facts

|  |  |
| --- | --- |
| Maker | Nico Fernandez |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Pitch, Vocals |
| Licence | [AGPL-3.0](<https://github.com/NicoFerni/snaptune/blob/v2.6.1/LICENSE>) |
| Parts under other terms | JUCE 9: AGPL-3.0; Literata and Rokkitt fonts: OFL-1.1 |
| Version | 2.6.1, of 2026-12-20 |
| Website | [getsnaptune.com](<https://getsnaptune.com>) |
| Manual | [github.com/NicoFerni/snaptune/blob/v2.6.1/README.md](<https://github.com/NicoFerni/snaptune/blob/v2.6.1/README.md>) |
| Source | [github.com/NicoFerni/snaptune](<https://github.com/NicoFerni/snaptune>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone, LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/NicoFerni/snaptune](<https://github.com/NicoFerni/snaptune>) |
| Looked at for what it does | A reviewer, version 2.6.1 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 28 MB |
| Package | `klang/snaptune`, revision 1 |

## Before it is installed

- Sends anonymous usage reports to its maker, each time it opens. Only a hidden file turns this off, not its settings.
- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Looks for a new version of itself, once a day. Only a hidden file turns this off, not its settings.
- To stop it, make an empty file named no-telemetry in the folder Library/Application Support/SnapTune. This also stops the version check.
- Its maker can show a short notice with a link to their website in the plugin window.
- Studio mode delays the voice by about 62 ms, which your host makes up for. Use Live mode while you record.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `SnapTune-2.6.1-macOS.zip` from [github.com/NicoFerni/snaptune/releases/download/v2.6.1/SnapTune-2.6.1-macOS.zip](<https://github.com/NicoFerni/snaptune/releases/download/v2.6.1/SnapTune-2.6.1-macOS.zip>), 18 MB<br>SHA-256 `628552f795f1c6e4c53c861da8828f5812db219f1ddc1360e6837eda70926425`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `SnapTune.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `SnapTune.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `SnapTune.component` | SnapTune | `61756d66:536e7074:4e63667a` | 2.6.1 | By no developer (ad-hoc) |
| `SnapTune.vst3` | SnapTune | `abcdef019182faeb4e63667a536e7074` | 2.6.1 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

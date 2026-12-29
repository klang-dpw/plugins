<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Chorale

**Sing one line and get up to eight harmony voices around it.**

![A black window with a preset menu and key settings on top, the settings of one voice on the left, and round voice markers placed around a white Lead circle on a ringed stage.](<1/media/window.webp>)

*Each circle is a voice placed on the stage around the lead; the selected voice's settings are at left.*

![A black mixer with eight voice strips, each with two menus, detune and pan knobs and a level fader; the last two strips are greyed out.](<1/media/window-2.webp>)

*Each strip sets one voice's mode, interval, detune, pan and level.*

A vocal harmonizer for one singer at a time. Choose how each of the eight voices follows you, by scale step, a held note or chords from a keyboard, and it builds the backing stack while you sing.

Use it for duets, pop stacks, drones or whole choirs. It can find the key by itself or use the one you set, and the lead can be left alone, gently corrected or snapped to the scale.

Place voices on a stage view or mix them as channel strips. An effects canvas lets you wire EQ, compression, saturation, echo and reverb to any voice. Separate modes favour quick response for singing live or steadier changes for mixing.

## Hear it

- **Vocal duet**: [without it](<1/media/vocal-duet-before.flac>), [with it](<1/media/vocal-duet.flac>). One harmony voice follows the singer a third above. Set to: Voice 2 Mode Off, Mix 0.6.
- **Stacked voices**: [without it](<1/media/stacked-voices-before.flac>), [with it](<1/media/stacked-voices.flac>). Harmonies above and an octave below turn one singer into a group. Set to: Voice 3 Mode Scale, Voice 3 Interval Oct Down, Voice 4 Mode Scale, Voice 4 Interval Oct Up, Mix 0.6.

## Good for

- Turning one sung line into a duet
- Stacking backing vocals without more singers
- Live singing that needs harmonies
- Choir textures under a lead voice

## What it offers

- Eight harmony voices by scale, fixed note or MIDI
- Finds the key or follows the one you choose
- Optional gentle or hard pitch correction on the lead
- Patchable effects for each voice and the master
- 33 starting presets, your own presets and A/B
- Optional separate output for every voice

## Its main controls

| Control | What it does |
| --- | --- |
| Voice 1 Interval | Moves the first harmony voice to a higher step from your note. |
| Mix | Brings the harmony voices forward against the dry signal. |
| Correct | Past Off, pulls the lead towards the scale, gently or hard. |
| Humanize | Lets the harmony voices drift more in pitch and level. |
| Width | Spreads the harmony sound wider across the stereo field. |
| Tone | Lets more high frequencies through on the harmony sound. |

## Facts

|  |  |
| --- | --- |
| Maker | Rithul Kamesh |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Vocals, Pitch |
| Licence | [AGPL-3.0](<https://github.com/rithulkamesh/chorale/blob/v1.3.0/LICENSE>) |
| Parts under other terms | JUCE: AGPL-3.0; IBM Plex fonts: OFL-1.1 |
| Version | 1.3.0, of 2026-10-09 |
| Website | [github.com/rithulkamesh/chorale](<https://github.com/rithulkamesh/chorale>) |
| Source | [github.com/rithulkamesh/chorale](<https://github.com/rithulkamesh/chorale>) |
| Formats | AU, VST3 |
| Its maker also has | Standalone |
| Oldest macOS | 26.0 |
| Newer versions are looked for at | [github.com/rithulkamesh/chorale](<https://github.com/rithulkamesh/chorale>) |
| Looked at for what it does | A reviewer, version 1.3.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 20 MB |
| Package | `klang/chorale`, revision 1 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Downloads an installer, when you ask it to.
- Looks for a new version of itself, each time it opens. It can’t be turned off.
- Made for a single voice in mono. It is not for chords or a full mix.
- It adds delay, from about 23 ms in the live mode to about 400 ms with lookahead. The host compensates for it on playback.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Chorale-macOS.zip` from [github.com/rithulkamesh/chorale/releases/download/v1.3.0/Chorale-macOS.zip](<https://github.com/rithulkamesh/chorale/releases/download/v1.3.0/Chorale-macOS.zip>), 13 MB<br>SHA-256 `2f0b4ae2986bea217d93ce5c5b329550aa2ca1745c1ae4dc036f5ac27d569924`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Chorale.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Chorale.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Chorale.component` | Chorale | `61756d66:43686f72:4368726c` | 1.3.0 | By no developer (ad-hoc) |
| `Chorale.vst3` | Chorale | `abcdef019182faeb4368726c43686f72` | 1.3.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

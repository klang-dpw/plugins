<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FAX

**A lo-fi effect that sends your sound down a fax line.**

![A cream window with two large panels of black and white dots marked left line and right line. Below are round white knobs grouped as scanner, line and out, with a preset name and a Fax or Phone switch on top.](<3/media/window.webp>)

*The two printed strips show each side; the scanner, line and output knobs sit below.*

For drums, voices and synths that should come out as grainy, scratchy little ghosts of themselves. The sound becomes a black and white picture, travels a bad phone line, and is read back.

Every few milliseconds turn into one printed line, and you watch the paper come out, one strip for each side. Dither goes from hard fuzz to fine grain, and Resolution lowers the number of dots.

Then the line can go wrong: noise flips dots, dropouts make the receiver lose its place, skew shifts the lines, and a slipping motor repeats or skips them. You never hear the fax tones themselves.

## Hear it

- **Faxed beat**: [without it](<3/media/faxed-beat-before.flac>), [with it](<3/media/faxed-beat.flac>). The beat comes back as a grainy, scratchy copy. Set to: Dither 30.0  %, Resolution 60.0  %.
- **Phone voice**: [without it](<3/media/phone-voice-before.flac>), [with it](<3/media/phone-voice.flac>). The voice narrows to a telephone line with noise. Set to: Line Phone, Line noise 20.0  %.
- **Broken transmission**: [without it](<3/media/broken-transmission-before.flac>), [with it](<3/media/broken-transmission.flac>). Lines drop out, skew and repeat as the paper slips. Set to: Dropouts 45.0  %, Skew 30.0  %, Paper feed 40.0  %.

## Good for

- Drum loops that should turn grainy and scratchy
- Voices squeezed down a narrow phone line
- Synth parts that need glitches and dropouts

## What it offers

- The sound is printed as you listen
- Fax or narrow telephone sound
- Noise, dropouts, skew and paper slips
- Each side has its own line
- Level kept close to what went in
- 14 presets and a random button

## Its main controls

| Control | What it does |
| --- | --- |
| Line | Switches between the fax sound and a narrow telephone sound. |
| Dither | Moves the grit from hard fuzz towards fine grain. |
| Resolution | Raises the number of dots; turn it down for a rougher copy. |
| Line noise | Flips more dots, adding noise to the line. |
| Dropouts | Makes the receiver lose its place more often. |
| Paper feed | Makes the motor slip, repeating or skipping lines. |
| Mix | Blends in more of the faxed sound. |

## Facts

|  |  |
| --- | --- |
| Maker | SpaceKidLabs |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Effects, Lo-fi, Distortion, Sound design |
| Licence | [GPL-3.0-or-later](<https://github.com/SpacekidLabs/fax/blob/v0.2.3/LICENSE>) |
| Version | 0.2.3, of 2026-12-23 |
| Website | [spacekidlabs.com/tools/fax](<https://spacekidlabs.com/tools/fax>) |
| Manual | [spacekidlabs.com/tools/fax/manual](<https://spacekidlabs.com/tools/fax/manual>) |
| Source | [github.com/SpacekidLabs/fax](<https://github.com/SpacekidLabs/fax>) |
| Formats | CLAP, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/SpacekidLabs/fax](<https://github.com/SpacekidLabs/fax>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 18 MB |
| Package | `klang/fax`, revision 3 |

## Good to know

- When its window opens it asks spacekidlabs.com, at most about once a day, whether a newer version is out, sending the plugin’s name and that it runs on a Mac. To turn it off, click “Stop checking” on the notice that then appears.
- Adds about 8 ms of delay. Your host makes up for it.
- An open window keeps drawing even when nothing plays, and costs some processor.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `FAX-0.2.3-universal.pkg` from [github.com/SpacekidLabs/fax/releases/download/v0.2.3/FAX-0.2.3-universal.pkg](<https://github.com/SpacekidLabs/fax/releases/download/v0.2.3/FAX-0.2.3-universal.pkg>), 13 MB<br>SHA-256 `da1eb9248ee1d1d26d2d2edbf81866f9ed6251c271ed961cecbf8557f270cf7e`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FAX.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `FAX.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FAX.clap` | FAX | `com.spacekidlabs.fax` | 0.2.3 | Signed and notarized, team `86824VTUD6` |
| `FAX.vst3` | FAX | `53704b4c4661784d616368696e652121` | 0.2.3 | Signed and notarized, team `86824VTUD6` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

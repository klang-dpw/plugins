<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# FAX

**Sends your sound down a phone line as a fax and plays what prints.**

![The FAX window: two strips of printed fax paper full of black and white dots, one for each side, above round white knobs for the scanner, the line and the output.](<1/media/fax.webp>)

For drums, voices and synths that should come out as grainy, scratchy little ghosts of themselves. The sound becomes a black and white picture, travels a bad phone line, and is read back.

Every few milliseconds turn into one printed line, and you watch the paper come out, one strip for each side. Dither goes from hard fuzz to fine grain, and Resolution lowers the number of dots.

Then the line can go wrong: noise flips dots, dropouts make the receiver lose its place, skew shifts the lines, and a slipping motor repeats or skips them. You never hear the fax tones themselves.

## What it offers

- The sound is printed as you listen
- Fax or narrow telephone sound
- Noise, dropouts, skew and paper slips
- Each side has its own line
- Level kept close to what went in
- 14 presets and a random button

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
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/SpacekidLabs/fax](<https://github.com/SpacekidLabs/fax>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 27 MB |
| Package | `klang/fax`, revision 1 |

## Good to know

- When its window opens it asks spacekidlabs.com, at most about once a day, whether a newer version is out, sending the plugin’s name and that it runs on a Mac. To turn it off, click “Stop checking” on the notice that then appears.
- Adds about 8 ms of delay. Your host makes up for it.
- An open window keeps drawing even when nothing plays, and costs some processor.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `FAX-0.2.3-universal.pkg` from [github.com/SpacekidLabs/fax/releases/download/v0.2.3/FAX-0.2.3-universal.pkg](<https://github.com/SpacekidLabs/fax/releases/download/v0.2.3/FAX-0.2.3-universal.pkg>), 13 MB<br>SHA-256 `da1eb9248ee1d1d26d2d2edbf81866f9ed6251c271ed961cecbf8557f270cf7e`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `FAX.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `FAX.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `FAX.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `FAX.clap` | FAX | `com.spacekidlabs.fax` | 0.2.3 | Signed and notarized, team `86824VTUD6` |
| `FAX.component` | FAX | `61756678:46617878:53704b4c` | 0.2.3 | Signed and notarized, team `86824VTUD6` |
| `FAX.vst3` | FAX | `53704b4c4661784d616368696e652121` | 0.2.3 | Signed and notarized, team `86824VTUD6` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

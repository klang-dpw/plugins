<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# BitDOS

**An 8-bit distortion where you flip or silence each bit by hand.**

![A beige computer case front with a floppy drive, a coloured badge, a power switch and a display of eight digits in green, amber and red.](<2/media/window.webp>)

*Each digit is one bit; its colour tells whether it is normal, inverted or held at zero.*

![The same computer case with the display showing three pairs of white characters, labelled pre gain, post gain and blend.](<2/media/window-2.webp>)

*A click on the badge turns the display into gain before, gain after and blend.*

![The front of a beige computer case with a floppy drive, a badge, a power switch and a row of eight glowing green digits.](<2/media/window-3.webp>)

*All eight digits in green: no bit is changed yet.*

For harsh, loud digital damage on drums, synths or anything else. Your sound is cut to eight bits, and each bit can be left alone, turned upside down or held at zero.

Click a digit on the display to invert that bit, click again to hold it at zero, and once more to set it right. The digits to the left do far more damage than those to the right, and they are very loud.

Click the badge for gain before and after and a blend with the clean signal. The floppy drive swaps between unsigned and signed numbers, which changes how the same bits break the sound.

## Hear it

- **Dry drums**: [without it](<2/media/dry-drums-before.flac>), [with it](<2/media/dry-drums.flac>). One inverted bit covers every hit in harsh digital noise. Set to: Bit 6 inverted, Post gain 0.5.
- **Synth bass**: [without it](<2/media/synth-bass-before.flac>), [with it](<2/media/synth-bass.flac>). Four bits held at zero leave the bass in coarse steps. Set to: Bits 1 to 4 held at zero, Post gain 0.7.
- **Piano**: [without it](<2/media/piano-before.flac>), [with it](<2/media/piano.flac>). Digital grit follows the piano, with half of the clean signal kept. Set to: Bit 5 inverted, Blend 0.5, Post gain 0.7.

## Good for

- Wrecking a drum loop on purpose
- Giving a synth bass coarse digital steps
- Mixing digital grit under a clean part

## What it offers

- Eight bits, each normal, inverted or held at zero
- Unsigned and signed modes
- Gain before and after, shown in hex
- Blend between clean and broken
- A front panel drawn as an old computer case

## Its main controls

| Control | What it does |
| --- | --- |
| PreGain | Drives the sound harder into the eight bits. |
| Bit8 | Leaves the leftmost digit alone, inverts it or holds it at zero. |
| Bit1 | Does the same for the rightmost digit, where the damage is smallest. |
| Blend | Moves from the clean signal towards the broken one. |
| PostGain | Raises the level after the damage is done. |

## Facts

|  |  |
| --- | --- |
| Maker | \_astriid\_ |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Distortion, Lo-fi, Sound design |
| Licence | [AGPL-3.0](<https://github.com/astriiddev/BitDOS-VST/blob/1.2/LICENSE.txt>) |
| Parts under other terms | JUCE: AGPL-3.0; Segment7 font: OFL-1.1 |
| Version | 1.2, of 2024-07-21 |
| Source | [github.com/astriiddev/BitDOS-VST](<https://github.com/astriiddev/BitDOS-VST>) |
| Formats | AU, VST3 |
| Its maker also has | LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/astriiddev/BitDOS-VST](<https://github.com/astriiddev/BitDOS-VST>) |
| Looked at for what it does | A reviewer, version 1.2 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 26 MB |
| Package | `klang/bitdos`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- It can be extremely loud. Turn your monitors down and lower the post gain before you flip the left-hand bits.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon: `BitDOS_macOS.pkg` from [github.com/astriiddev/BitDOS-VST/releases/download/1.2/BitDOS\_macOS.pkg](<https://github.com/astriiddev/BitDOS-VST/releases/download/1.2/BitDOS_macOS.pkg>), 21 MB<br>SHA-256 `9c7f9c38645505aedb0ffe65a5869d34f59ded8f7965f46317602ea85afb4983`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `BitDOS.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `BitDOS.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `BitDOS.component` | BitDOS | `61756678:56656f72:4d616e75` | 1.0.0 | By no developer (ad-hoc) |
| `BitDOS.vst3` | BitDOS | `abcdef019182faeb4d616e7556656f72` | 1.0.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

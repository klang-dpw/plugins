<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# asd.4op

**A four-operator FM synth that shows you how its sound is put together.**

![A black window with four round operators wired together at the left, a lime green envelope curve at the top right and two rows of knobs.](<2/media/window.webp>)

*The diagram at the left shows how the four operators are wired together.*

![The same black window showing a tall repeating green wave, with knobs for glide, time, volume, tone and spread below.](<2/media/window-2.webp>)

*The green line draws the wave of the whole sound.*

![The black window's filter page with a green envelope curve, filter type boxes and knobs for frequency, resonance, drive and envelope.](<2/media/window-3.webp>)

*The curve shows how the filter envelope rises and falls over each note.*

For basses, bells, pads and plucks made by letting four oscillators shape each other. The screen always shows how they are wired and which are sounding, so FM is easier to follow and to learn.

Choose one of eleven ways to connect the operators, give each a wave or draw up to 64 harmonics, and drag the curves of its envelope. Envelopes and the LFO can run in time with the song.

Each voice has a filter with drive, and a matrix lets velocity, aftertouch and the wheels move the sound. Unison makes it wide, a shaper makes it rough, and 63 presets give you places to start.

## Hear it

- **FM bells**: [listen](<2/media/fm-bells.flac>), [the notes](<2/media/fm-bells.mid>). Each high note rings and fades on its own. Set to: B Coarse x7, B Level -8 dB, A Sustain 0 %, A Decay 3 s, A Release 2 s, B Decay 1.5 s.
- **Growling FM bass**: [listen](<2/media/growling-fm-bass.flac>), [the notes](<2/media/growling-fm-bass.mid>). Short hard notes with a rough edge. Set to: B Coarse x1, B Level -3 dB, B Feedback 45 %, B Sustain 60 %, A Decay 300 ms.
- **Slow FM pad**: [listen](<2/media/slow-fm-pad.flac>), [the notes](<2/media/slow-fm-pad.mid>). The tone brightens slowly inside each chord. Set to: A Attack 400 ms, A Sustain 80 %, A Release 1.5 s, B Attack 2 s, B Sustain 70 %.

## Good for

- Learning how FM synthesis fits together
- Bells and plucks with clear attacks
- Basses with a rough edge
- Pads that shift while they hold

## What it offers

- Four operators in eleven algorithms
- Drawn harmonics and band-limited waves
- Envelopes with curves and tempo loops
- Filter per voice, LFO with drawn steps, pitch envelope
- Unison, shaper, spread
- 63 presets, each saved as a small file

## Its main controls

| Control | What it does |
| --- | --- |
| Algorithm | Steps through the eleven ways of wiring the four operators. |
| B Level | Raises operator B, which brightens the tone when B modulates. |
| B Coarse | Moves operator B to a higher multiple of the note. |
| B Feedback | Feeds more of operator B back into itself. |
| A Attack | Makes operator A take longer to reach full level. |
| A Release | Lets operator A ring longer after you let go. |
| Filter Frequency | Raises the point where the voice filter acts. |

## Facts

|  |  |
| --- | --- |
| Maker | ASD.303 |
| Offered by | Klang, which has other people’s plugins |
| Type | Instrument: Synthesizer, FM |
| Licence | [GPL-3.0](<https://github.com/asd-303/asd.4op/blob/v0.1.0/LICENSE>) |
| Parts under other terms | DM Sans: OFL-1.1; Fira Sans: OFL-1.1 |
| Version | 0.1.0, of 2026-12-23 |
| Website | [asd303.dev](<https://asd303.dev>) |
| Manual | [github.com/asd-303/asd.4op/blob/v0.1.0/docs/features.md](<https://github.com/asd-303/asd.4op/blob/v0.1.0/docs/features.md>) |
| Source | [github.com/asd-303/asd.4op](<https://github.com/asd-303/asd.4op>) |
| Formats | CLAP, AU, VST3 |
| Oldest macOS | 14.0 |
| Newer versions are looked for at | [github.com/asd-303/asd.4op](<https://github.com/asd-303/asd.4op>) |
| Looked at for what it does | A reviewer, version 0.1.0 |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 27 MB |
| Package | `klang/asd-4op`, revision 2 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- This is a beta, so expect some bugs.
- On a Mac it needs macOS 14 or newer.
- The maker says the VST3 has not yet been tried by hand in a DAW.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Apple silicon and Intel: `asd.4op-macOS-AU.zip` from [github.com/asd-303/asd.4op/releases/download/v0.1.0/asd.4op-macOS-AU.zip](<https://github.com/asd-303/asd.4op/releases/download/v0.1.0/asd.4op-macOS-AU.zip>), 4 MB<br>SHA-256 `986cdd8df7733cd6c49cb6ee19bf2a721a351ff8e8f849d79fd3dd395ebab397`
   - Apple silicon and Intel: `asd.4op-macOS-CLAP.zip` from [github.com/asd-303/asd.4op/releases/download/v0.1.0/asd.4op-macOS-CLAP.zip](<https://github.com/asd-303/asd.4op/releases/download/v0.1.0/asd.4op-macOS-CLAP.zip>), 3 MB<br>SHA-256 `d79b8917879d67c6e836f8e94c0996a24038d332884ca4b063ceccd5a3144cc0`
   - Apple silicon and Intel: `asd.4op-macOS-VST3.zip` from [github.com/asd-303/asd.4op/releases/download/v0.1.0/asd.4op-macOS-VST3.zip](<https://github.com/asd-303/asd.4op/releases/download/v0.1.0/asd.4op-macOS-VST3.zip>), 4 MB<br>SHA-256 `9fcea822d817bcd592ba9aa48a8f1f19cc5e31543645e60100148192a28d1e89`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `asd.4op.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `asd.4op.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `asd.4op.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `asd.4op.clap` | asd.4op | `dev.asd303.4op` | 0.1.0 | By no developer (ad-hoc) |
| `asd.4op.component` | asd.4op | `61756d75:41346f70:41736433` | 0.1.0 | By no developer (ad-hoc) |
| `asd.4op.vst3` | asd.4op | `83db10f63b975a92863c08aae6d60678` | 0.1.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

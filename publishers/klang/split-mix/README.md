<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Split Mix

**Plays one synth three ways at once: clean, through an amp and in a room.**

![A dark window with amp, room send and room controls at the left, a waveform scope on top, three tall bars in green, orange and blue and level meters at both sides.](<4/media/window.webp>)

*The three bars in the middle blend clean, amp and room; amp and room settings sit left.*

![The window in white: amp, room send and room at the left, coloured waves on top, and three bars in green, orange and blue in the middle.](<4/media/light.webp>)

*It comes in white, too.*

For a synth or a drum machine that sounds too clean and too near. Three big bars blend the plain sound with a guitar amp and a real room, so it gains dirt and air without losing its shape.

Six amps, three cabinets and six rooms are built in, and all three layers are kept in step so nothing thins out. The room can be stretched, and level matching keeps you from being fooled by loudness.

Instead of the built-in ones you can load your own amp captures, room recordings or even other plugins. Two versions can be faded into each other, and every side has its own undo.

## Hear it

- **Synth through amp**: [without it](<4/media/synth-through-amp-before.flac>), [with it](<4/media/synth-through-amp.flac>). The line gains dirt and some air around it. Set to: Built-in amp British crunch, Amp drive +12 dB, Amp level 80%, Room level 45%.
- **Drums in a garage**: [without it](<4/media/drums-in-a-garage-before.flac>), [with it](<4/media/drums-in-a-garage.flac>). The dry beat now stands in a hard, boxy room. Set to: Built-in room Garage, Room send clean 100%, Room level 100%, Clean level 40%, Room size 80%, Amp mute On.

## Good for

- Roughing up a synth that is too clean
- Putting a drum machine in a real room
- Adding amp dirt while keeping the shape
- Comparing two blends by morphing between them

## What it offers

- Three mix bars: clean, amp and room
- Six amps, three cabinets, six rooms
- Room size, distance and stretch
- Loads your own plugins and captures
- Fade between A and B
- Matched level

## Its main controls

| Control | What it does |
| --- | --- |
| Amp level | Adds more of the amp. |
| Room level | Adds more of the room. |
| Clean level | Adds more of the plain sound. |
| Amp drive | Pushes the amp harder. |
| Built-in amp | Picks one of the built-in amps. |
| Built-in room | Picks one of the built-in rooms. |
| Room distance | Places the sound farther away in the room. |
| A/B morph | Fades from version A towards version B. |

## Facts

|  |  |
| --- | --- |
| Maker | Noise Meld |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Amp, Reverb, Saturation, Sound design |
| Licence | [AGPL-3.0](<https://github.com/NoiseMeldOrg/split-mix/blob/v1.0.0/LICENSE>) |
| Parts under other terms | Room recordings, Ruhr University Bochum: CC-BY-SA-4.0; Amp models and cabinets, ToneTinkerer: MIT; 4x12 cabinet, Jester Dyne Productions: CC0-1.0; Outfit and Unbounded fonts: OFL-1.1 |
| Version | 1.0.0, of 2026-12-07 |
| Website | [noisemeld.gumroad.com/l/split-mix](<https://noisemeld.gumroad.com/l/split-mix>) |
| Manual | [github.com/NoiseMeldOrg/split-mix/blob/v1.0.0/docs/user-guide.md](<https://github.com/NoiseMeldOrg/split-mix/blob/v1.0.0/docs/user-guide.md>) |
| Source | [github.com/NoiseMeldOrg/split-mix](<https://github.com/NoiseMeldOrg/split-mix>) |
| Formats | CLAP, AU, VST3 |
| Its maker also has | Standalone, LV2 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/NoiseMeldOrg/split-mix](<https://github.com/NoiseMeldOrg/split-mix>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 120 MB |
| Package | `klang/split-mix`, revision 4 |

## Good to know

- If you load your own plugins into it, it first checks the ones on your Mac in a small helper program.
- It can be controlled by scripts or an AI assistant on the same computer. That is off until you turn it on.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Split-Mix-1.0.0-macOS.pkg` from [github.com/NoiseMeldOrg/split-mix/releases/download/v1.0.0/Split-Mix-1.0.0-macOS.pkg](<https://github.com/NoiseMeldOrg/split-mix/releases/download/v1.0.0/Split-Mix-1.0.0-macOS.pkg>), 64 MB<br>SHA-256 `4956e6f0de8456dce8613b8dbdaadc32618a8dde883515fdb7214ea44a93b681`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Split Mix.clap` to `~/Library/Audio/Plug-Ins/CLAP/`
   - `Split Mix.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Split Mix.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Split Mix.clap` | Split Mix | `com.noisemeld.splitmix` | 1.0.0 | Signed and notarized, team `P8PLTH44DF` |
| `Split Mix.component` | Split Mix | `61756d66:53706d78:4e6d6c64` | 1.0.0 | Signed and notarized, team `P8PLTH44DF` |
| `Split Mix.vst3` | Split Mix | `abcdef019182faeb4e6d6c6453706d78` | 1.0.0 | Signed and notarized, team `P8PLTH44DF` |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

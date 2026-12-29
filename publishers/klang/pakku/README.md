<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# Pakku

**Adds snap or body to drums, on the whole sound or in three bands.**

![A dark teal window with eight snare hits in white over a dashed threshold line, a spectrum in three bands below, faders at both sides and a row of knobs.](<5/media/maker.webp>)

*At work on a snare: the hits on top, and the bands they are split into below.*

![A dark window with a white waveform and a dashed threshold line in the middle, meters and tall faders on both sides, and blue-ringed knobs and two switches along the bottom.](<5/media/window.webp>)

*The Transients and Length faders flank the waveform; the dashed line is the threshold.*

For making drums hit harder, or softening them and bringing out their tail. Turn the attack and length up or down, on the whole sound or on three bands separately.

A threshold decides what gets shaped, and parallel mixing, presence and air help the result sit in a mix.

A limiter or soft clipper at the end keeps peaks in check, with latency reported so your tracks stay in time. The factory presets cover drums and lows.

## Hear it

- **Dry groove**: [without it](<5/media/dry-groove-before.flac>), [with it](<5/media/dry-groove.flac>). Each hit strikes harder and stops sooner. Set to: Threshold -30 dB, Transient SB 0.75, Tail SB -0.6.
- **Tabla loop**: [without it](<5/media/tabla-loop-before.flac>), [with it](<5/media/tabla-loop.flac>). The strikes soften and their ring comes forward. Set to: Threshold -30 dB, Transient SB -0.65, Tail SB 0.75.

## Good for

- Drums that need to hit harder
- Softening sharp hits on percussion
- Bringing out the tail of a kit
- Shaping lows without touching the highs

## What it offers

- Attack and length controls
- Three bands or the whole range
- Threshold and parallel mix
- Limiter or soft clipper with four times oversampling
- 31 factory presets
- Three window sizes

## Its main controls

| Control | What it does |
| --- | --- |
| Transient SB | Makes each hit's attack stronger. |
| Tail SB | Makes each hit ring longer. |
| Threshold | Raises the level that decides what gets shaped. |
| Single/Multi | Chooses between shaping the whole sound or three bands. |
| NYC | Blends in more parallel processing. |
| Presence | Brings the drums further forward. |
| Air | Adds more air at the top. |
| Mix | Brings in more of the shaped sound over the original. |

## Facts

|  |  |
| --- | --- |
| Maker | Kyantech Labs |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Dynamics, Effects, Limiter |
| Licence | [AGPL-3.0](<https://github.com/danielalves96/pakku-vst/blob/v1.0.0/LICENSE>) |
| Parts under other terms | Michroma font: OFL-1.1; Phosphor Icons: MIT |
| Version | 1.0.0, of 2026-09-04 |
| Website | [danielalves96.github.io/pakku-vst](<https://danielalves96.github.io/pakku-vst>) |
| Manual | [github.com/danielalves96/pakku-vst/blob/v1.0.0/docs/Pakku-Manual.pdf](<https://github.com/danielalves96/pakku-vst/blob/v1.0.0/docs/Pakku-Manual.pdf>) |
| Source | [github.com/danielalves96/pakku-vst](<https://github.com/danielalves96/pakku-vst>) |
| Formats | AU, VST3 |
| Oldest macOS | 11.0 |
| Newer versions are looked for at | [github.com/danielalves96/pakku-vst](<https://github.com/danielalves96/pakku-vst>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 21 MB |
| Package | `klang/pakku`, revision 5 |

## Before it is installed

- Not signed, and not checked by Apple.

## Good to know

- The limiter adds 5 ms of delay, which is reported to your music program.

## Without an installer

1. Download the file, and compare the digest:
   - Apple silicon and Intel: `Pakku-1.0.0-macOS.zip` from [github.com/danielalves96/pakku-vst/releases/download/v1.0.0/Pakku-1.0.0-macOS.zip](<https://github.com/danielalves96/pakku-vst/releases/download/v1.0.0/Pakku-1.0.0-macOS.zip>), 9 MB<br>SHA-256 `2c20de771bbe4120e60b41498eb147253b966125865a6011eaa688806d5d939a`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `Pakku.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `Pakku.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `Pakku.component` | Pakku | `61756678:506b6b75:4b79746c` | 1.0.0 | Apple silicon: By no developer (ad-hoc), its code alone<br>Intel: Not signed |
| `Pakku.vst3` | Pakku | `abcdef019182faeb4b79746c506b6b75` | 1.0.0 | By no developer (ad-hoc), its code alone |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

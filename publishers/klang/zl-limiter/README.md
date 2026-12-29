<!-- Made by “klang-feed pages” from the manifests. Change those, never this. -->

# ZL Limiter

**A true-peak limiter with a clear view of every peak.**

![A dark display with a grey wave under a red line, with loudness numbers at the right.](<5/media/more-1.webp>)

*Red shows what the limiter catches; true peak and loudness stand at the right.*

![A nearly black window with a toolbar for ceiling and oversampling, a large empty display with level lines, and a small panel of five round knobs at the lower left.](<5/media/window.webp>)

*Ceiling is set at the top; lookahead, recovery, attack and release sit at the lower left.*

For raising a master without letting a peak through. Set the ceiling, push the input, and see on a scrolling display which peaks it catches.

ZL Limiter aims to change the sound as little as possible. Set the ceiling, raise the input and watch the waveform display to see which peaks it catches. Attack, release and recovery can be tuned when the defaults are audible.

The project is young and still changing, so treat it as a promising preview and bounce important masters with a fixed version.

## Hear it

- **Studio drums**: [without it](<5/media/studio-drums-before.flac>), [with it](<5/media/studio-drums.flac>). Peaks are held while the quieter sounds come up. Set to: Input Gain 20.
- **Levelled orchestra**: [without it](<5/media/levelled-orchestra-before.flac>), [with it](<5/media/levelled-orchestra.flac>). The quiet strings come up close to the loud ones. Set to: Input Gain 24, Release 30, Recovery 20.

## See it

- [The level display scrolls under captions naming what the limiter does](<https://www.youtube.com/watch?v=Lego37TvBmA>), by Luyu Liu

## Good for

- Raising a master without peaks going over
- Catching stray drum peaks
- Seeing which peaks get limited

## What it offers

- True-peak limiting
- Oversampling up to 32x
- Adjustable lookahead and adaptive recovery
- Channel link control to preserve width
- Scrolling waveform and loudness metering

## Its main controls

| Control | What it does |
| --- | --- |
| Input Gain | Pushes the sound harder into the limiter. |
| Output Ceiling | Lets the output peaks reach a higher level. |
| Attack | Makes the limiter's attack stage take longer. |
| Release | Makes the limiter take longer to let go. |
| Lookahead | Lets the limiter see peaks further ahead. |

## Facts

|  |  |
| --- | --- |
| Maker | ZL Audio |
| Offered by | Klang, which has other people’s plugins |
| Type | Effect: Limiter, Mastering |
| Licence | [AGPL-3.0](<https://github.com/ZL-Audio/ZLLimiter/blob/0.1.0/LICENSE.md>) |
| Version | 0.1.0, of 2026-11-21 |
| Website | [zl-audio.github.io/plugins/zllimiter/](<https://zl-audio.github.io/plugins/zllimiter/>) |
| Manual | [zl-audio.github.io/plugins/zllimiter/manual/](<https://zl-audio.github.io/plugins/zllimiter/manual/>) |
| Source | [github.com/ZL-Audio/ZLLimiter](<https://github.com/ZL-Audio/ZLLimiter>) |
| Formats | AU, VST3 |
| Oldest macOS | 12.0 |
| Newer versions are looked for at | [github.com/ZL-Audio/ZLLimiter](<https://github.com/ZL-Audio/ZLLimiter>) |
| Who wrote this page | An AI, and a person who answers for it |
| Size on disk | 14 MB |
| Package | `klang/zl-limiter`, revision 5 |

## Before it is installed

- Not signed by anyone Apple knows, and not checked by Apple.

## Good to know

- Apple silicon and Intel have separate downloads.
- The project calls this plugin a work in progress.

## Without an installer

1. Download the files for your Mac, and compare the digest:
   - Intel: `ZL.Limiter-0.1.0-macOS-x86-64.dmg` from [github.com/ZL-Audio/ZLLimiter/releases/download/0.1.0/ZL.Limiter-0.1.0-macOS-x86-64.dmg](<https://github.com/ZL-Audio/ZLLimiter/releases/download/0.1.0/ZL.Limiter-0.1.0-macOS-x86-64.dmg>), 6 MB<br>SHA-256 `f861b93a71076fa2ed58c3a076d5efff27cc570eaea954d2be5a1c74b97d1c9a`
   - Apple silicon: `ZL.Limiter-0.1.0-macOS-arm64.dmg` from [github.com/ZL-Audio/ZLLimiter/releases/download/0.1.0/ZL.Limiter-0.1.0-macOS-arm64.dmg](<https://github.com/ZL-Audio/ZLLimiter/releases/download/0.1.0/ZL.Limiter-0.1.0-macOS-arm64.dmg>), 5 MB<br>SHA-256 `0cb4530042b91ca90ebe8d8a0c07e8890e7cba0fc75f3ee5e5ef328782a8753f`
2. Open it. Where it holds an installer package, that installs for every user of the Mac and asks for a password. Otherwise copy:
   - `ZL Limiter.component` to `~/Library/Audio/Plug-Ins/Components/`
   - `ZL Limiter.vst3` to `~/Library/Audio/Plug-Ins/VST3/`
3. Start your DAW again.

## What is placed

| Bundle | Plug-in | Native ID | Says it is | Signed |
| --- | --- | --- | --- | --- |
| `ZL Limiter.component` | ZL Limiter | `61756678:4c696d31:5a6c6975` | 0.1.0 | By no developer (ad-hoc) |
| `ZL Limiter.vst3` | ZL Limiter | `abcdef019182faeb5a6c69754c696d31` | 0.1.0 | By no developer (ad-hoc) |

**[It does harm](<https://github.com/klang-dpw/plugins/security/advisories/new>)** · [Something is wrong with it, or you made it](<https://github.com/klang-dpw/plugins/issues/new/choose>)

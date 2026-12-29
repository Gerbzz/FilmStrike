<p align="center">
  <a href="https://gerbzz.github.io/FilmStrike/"><strong>FilmStrike website</strong></a>
  &nbsp; · &nbsp; <a href="https://github.com/Gerbzz/FilmStrike/releases/latest">Windows download</a>
  &nbsp; · &nbsp; <a href="https://gerbzz.github.io/FilmStrike/#ch-timeline">Gallery</a>
</p>

<p align="center">
  <a href="https://gerbzz.github.io/FilmStrike/"><img src="docs/assets/FilmStrike-readme.webp" alt="FilmStrike v2 clapperboard icon" width="128" height="128" /></a>
</p>

<h1 align="center">FilmStrike</h1>

<p align="center">
  <strong>Your footage. Your timeline. Native Rust desktop video editing and headless CLI automation for Windows.</strong>
</p>

<p align="center">
  Native Rust &amp; wgpu &nbsp; · &nbsp; Windows x64 &nbsp; · &nbsp; <a href="ATTRIBUTION.md">Donor MIT / Apache-2.0</a> &nbsp; · &nbsp; <a href="https://github.com/Gerbzz/FilmStrike/actions/workflows/release-windows.yml">Windows builds</a> &nbsp; · &nbsp; <a href="SOURCE_SCOPE.md">Source scope</a>
</p>

<p align="center">
  <a href="https://gerbzz.github.io/FilmStrike/#ch-timeline"><img src="docs/assets/filmstrike-assembly.png" width="100%" alt="FilmStrike Assembly workspace showing Source and Program monitors, project media bin, multi-track timeline, and LUFS loudness meters" /></a>
</p>

<p align="center">
  <img src="docs/assets/filmstrike-overview.svg" alt="Edit on a multi-track timeline, grade with live scopes and LUTs, or automate assembly and YouTube exports via filmcraft-cli." width="100%" />
</p>

FilmStrike (formerly ClipStrike) is a native Rust desktop video editor (`filmstrike.exe`) and headless automation CLI (`filmcraft-cli.exe`) built over upstream FilmCraft (`storytold/filmcraft@f34bf13`, v0.21.1). Organize media, cut multi-track timelines with frame holds and keyframed effects, grade with live scopes and 3D LUTs, apply `.fcgt` vector templates, automate 16:9 / 9:16 YouTube assembly via `filmcraft-cli`, and import legacy `.cstrike` capture handoffs without modifying the originals.

## Quick start

1. Download the [latest Windows portable ZIP](https://github.com/Gerbzz/FilmStrike/releases/latest) (`FilmStrike-windows-x64.zip`), verify its SHA-256 digest against `SHA256SUMS.txt` or `build-manifest.json`, and extract it.
2. Open `filmstrike.exe` to start editing, pass a `.fcproj` or `.cstrike` file as a positional argument, or run `filmstrike.exe --demo` to open the built-in procedural timeline.
3. Use `filmcraft-cli.exe` alongside the bundled `templates/daily-cs-nades/*.fcgt` templates for headless JSONL assembly (`run`), project inspection (`inspect`), and H.264 / ProRes / DNxHR / NVENC export (`export`).
4. Settings, auto-saves, recovery journals, and logs stay isolated in `%APPDATA%\FilmStrike` with upstream update prompts permanently disabled.

## Workspace gallery

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/assets/filmstrike-color-scopes.png"><img src="docs/assets/filmstrike-color-scopes.png" width="100%" alt="Color workspace pairing live Waveform and Vectorscope scopes with Program monitor grading and multi-track timeline" /></a>
      <br/><strong>Color grading &amp; live scopes</strong><br/>
      Basic Correction, Curves, 3-way Color Wheels, HSL Secondary, <code>.cube</code>/<code>.3dl</code> 3D LUTs, and real-time Waveform, Parade, Histogram, and Vectorscope scopes. See also the <a href="docs/assets/filmstrike-color-panel.png">Color Grading panel close-up</a>.
    </td>
    <td width="50%" valign="top">
      <a href="docs/assets/filmstrike-keyframes.png"><img src="docs/assets/filmstrike-keyframes.png" width="100%" alt="Editing workspace showing Effect Controls keyframe Bezier value and velocity graphs with Transform properties" /></a>
      <br/><strong>Keyframes, motion &amp; templates</strong><br/>
      Media-time keyframes with Bézier value/velocity curves, Transform and Crop inspectors, Bézier masks, and reusable <code>.fcgt</code> vector graphics templates.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="assets/screenshots/clipstrike-editor-current.png"><img src="docs/assets/filmstrike-editor-demo.png" width="100%" alt="ClipStrike editor showing a procedural sunset preview, media bins, and video and audio tracks" /></a>
      <br/><strong>Built-in procedural demo (historical image)</strong><br/>
      This historical image shows the editor before the FilmStrike display rename and was captured from the public source using the app's own window screenshot command. Its built-in demo uses procedural media; no personal footage or match recording is included. See <a href="docs/SCREENSHOT_PROVENANCE.md">screenshot provenance</a>.
    </td>
    <td width="50%" valign="top">
      <a href="docs/assets/filmstrike-export.png"><img src="docs/assets/filmstrike-export.png" width="100%" alt="Export workspace showing Media File and YouTube presets and H.264 MP4 encoding controls" /></a>
      <br/><strong>Export &amp; headless CLI</strong><br/>
      Clean-room pure-Rust H.264, ProRes, DNxHR, APV, WAV, AAC, and MP3 encoders plus Windows Media Foundation decode and NVIDIA NVENC H.264 / HEVC / AV1 hardware encode.
    </td>
  </tr>
</table>

[Explore all 6 interactive captures and the 18-module architecture index on the FilmStrike website](https://gerbzz.github.io/FilmStrike/#ch-timeline)

## Development

<details>
<summary><strong>Workspace guide</strong> · Layered pure-Rust engine, desktop app, CLI, and templates</summary>

| Component | What it does |
| --- | --- |
| [apps/filmcraft](apps/filmcraft) | Native desktop editor (`filmstrike.exe`): `eframe`/`wgpu` window, `cpal` audio, isolated `%APPDATA%\FilmStrike` data dir, disabled upstream updater, authenticated loopback control, and conservative `.cstrike` importer (`legacy.rs`). |
| [apps/filmcraft-cli](apps/filmcraft-cli) | Headless CLI (`filmcraft-cli.exe`): `exec`, JSONL `run`, `inspect`, `probe`, `render`, `export`, and stdio `mcp` automation server. |
| [crates/engine](crates/engine) &amp; [crates/edit](crates/edit) | Engine-first `Session::execute()` command dispatcher, copy-on-write `Arc<Project>` undo snapshots, and exact 64-bit integer-tick edit algebra (`254,016,000,000` ticks/sec). |
| [crates/render](crates/render), [crates/gpu](crates/gpu) &amp; [crates/scopes](crates/scopes) | CPU reference compositor, WGSL `wgpu` fast path, video effects, transitions, 3D LUTs, and live Waveform / Parade / Histogram / Vectorscope math. |
| [crates/codecs](crates/codecs), [crates/export](crates/export) &amp; [crates/platform](crates/platform) | Pure-Rust container/codec hub (`craft-media`, `craft-video`, `craft-audio`, `dng`), export pipeline, and isolated OS FFI for Windows Media Foundation decode &amp; NVENC encode. |
| [crates/interchange](crates/interchange) &amp; [crates/captions](crates/captions) | EDL (CMX 3600), FCP7 XML, FCPXML, OTIO, AAF, OMF 2.0, `.prproj` import, `.prfpset` presets, plus SRT / WebVTT / SCC / MCC / EBU STL / TTML captions. |
| [crates/audio-dsp](crates/audio-dsp) &amp; [crates/ui-egui](crates/ui-egui) | Zero-dependency BS.1770 / R128 loudness metering, 5.1 panning, mixer strips, and native `egui 0.37` docking workspace with bundled OFL fonts. |
| [assets/templates/daily-cs-nades](assets/templates/daily-cs-nades) | Four validated `.fcgt` vector templates (16:9 lower-third, 9:16 Shorts title, guide intro, guide outro) using built-in Inter typography. |

</details>

<details>
<summary><strong>Build, test, and verify on Windows</strong></summary>

Install Rust 1.95 or newer. From the repository root in PowerShell:

```powershell
node scripts/validate_dcn_templates.mjs
python scripts/check_branding.py
python scripts/check_brand_rename.py

$env:FILMCRAFT_REQUIRE_WINRES = '1'
$env:RUST_MIN_STACK = '8388608'
cargo build --locked -p filmcraft -p filmcraft-cli
cargo test --locked -p filmcraft -p filmcraft-cli -p filmcraft-format -p filmcraft-export
```

Run the editor with the built-in procedural demo:

```powershell
cargo run --locked -p filmcraft -- --demo
```

Whisper speech-to-text is off by default for faster, smaller builds; enable it with `--features whisper`.

Verify a downloaded release ZIP against `SHA256SUMS.txt`:

```powershell
Get-FileHash .\FilmStrike-windows-x64.zip -Algorithm SHA256
```

</details>

## Branding and compatibility

See [docs/FILMSTRIKE_RENAME.md](docs/FILMSTRIKE_RENAME.md) for FilmStrike runtime identity, `%APPDATA%\FilmStrike` isolation, and legacy `.cstrike` compatibility rules. Official Windows portable builds are packaged on GitHub Actions via [release-windows.yml](.github/workflows/release-windows.yml) with `build-manifest.json`, `SHA256SUMS.txt`, and optional Azure Artifact Signing.

## Source history and licensing

FilmStrike retains upstream FilmCraft's donor crates under their original `MIT OR Apache-2.0` terms (`LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE`). First-party FilmStrike changes and brand assets have no selected blanket license grant. See [SOURCE_SCOPE.md](SOURCE_SCOPE.md) and [ATTRIBUTION.md](ATTRIBUTION.md) for the exact pinned upstream revisions and attribution boundary.

## PWDS brand artwork

<p align="center">
  <a href="https://prowebdevsolutions.com"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/PWDS-logo-orange.svg">
    <img src="assets/branding/PWDS-logo.png" alt="PWDS company logo" width="120">
  </picture></a>
</p>

The company mark in this repository is the existing [official PWDS logo](https://github.com/Gerbzz/PWDS-Website/blob/main/public/prowebdevsolutions-logo.png), with the [official orange display asset](https://prowebdevsolutions.com/images/prowebdevsolutions-logo-orange.svg) for dark backgrounds. Any app logo above it remains the original Strike suite artwork.

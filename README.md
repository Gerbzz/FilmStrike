<p align="center">
  <img src="docs/assets/FilmStrike-readme.webp" alt="FilmStrike kingfisher icon" width="160" height="160">
</p>

<h1 align="center">FilmStrike</h1>

<p align="center">
  <a href="https://prowebdevsolutions.com"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/PWDS-logo-orange.svg">
    <img src="assets/branding/PWDS-logo.png" alt="PWDS company logo" width="120">
  </picture></a>
</p>

**Your footage. Your timeline.**

FilmStrike (formerly ClipStrike) is a native Rust desktop video editor and headless CLI built over upstream FilmCraft (`storytold/filmcraft@f34bf13`, v0.21.1). Organize media, review clips, build multi-track edits with frame holds and graphics templates, automate assembly via `filmcraft-cli`, and import legacy `.cstrike` capture handoffs without modifying the originals.

## Highlights

- Arrange video, audio, frame holds, graphics, and captions on a multi-track timeline.
- Headless JSONL project assembly and YouTube 16:9 / 9:16 Shorts export via `filmcraft-cli`.
- Conservative `.cstrike` importer with strict preflight validation, 1 MiB cap, and marker preservation.
- Isolated `%APPDATA%\FilmStrike` data directory and disabled upstream update prompts.

![ClipStrike editor showing a procedural sunset preview, media bins, and video and audio tracks](assets/screenshots/clipstrike-editor-current.png)

This historical image shows the editor before the FilmStrike display rename and was captured from the public source using the app's own window screenshot command. Its built-in demo uses procedural media; no personal footage or match recording is included. See [screenshot provenance](docs/SCREENSHOT_PROVENANCE.md).

## Build and test

Install Rust 1.95 or newer. From the repository root on Windows:

```powershell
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

## Branding and compatibility

See [docs/FILMSTRIKE_RENAME.md](docs/FILMSTRIKE_RENAME.md) for FilmStrike runtime identity, data-directory, and legacy `.cstrike` compatibility rules.

## Source history and licensing

FilmStrike retains upstream FilmCraft's donor crates under their original `MIT OR Apache-2.0` terms (`LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE`). First-party FilmStrike changes and brand assets have no selected blanket license grant. See [SOURCE_SCOPE.md](SOURCE_SCOPE.md) and [ATTRIBUTION.md](ATTRIBUTION.md) for the exact pinned upstream revisions and attribution boundary.

## PWDS brand artwork

The company mark in this masthead is the existing [official PWDS logo](https://github.com/Gerbzz/PWDS-Website/blob/main/public/prowebdevsolutions-logo.png), with the [official orange display asset](https://prowebdevsolutions.com/images/prowebdevsolutions-logo-orange.svg) for dark backgrounds. Any app logo above it remains the original Strike suite artwork.

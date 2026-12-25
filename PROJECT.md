# PROJECT.md — FilmStrike (Public Edition)

FilmStrike (formerly ClipStrike) is the native Rust desktop video editor and headless automation CLI (`filmcraft-cli`) in the PWDS Strike Suite. It is a clean replay of FilmStrike's first-party branding, legacy `.cstrike` importer, isolation changes, and Daily CS Nades `.fcgt` graphics templates onto upstream FilmCraft.

## Pinned Baseline

| Component | Pin |
| --- | --- |
| Upstream FilmCraft | `storytold/filmcraft@f34bf1353227a3108e7b9b11c1f3b1b417a82166` (workspace version `0.21.1`) |
| `craft-libs` | `52b9746cbc2f5e2952f63bedda247643cd0614fa` |
| `egui` | `327a96f` |
| `winit` | `60d49be` |
| `cpal` | `46a1628` |
| Minimum Rust | `1.95` (`edition = "2024"`) |
| Repository | `Gerbzz/FilmStrike` (former redirect: `Gerbzz/ClipStrike`) |

## Architecture & Role

FilmStrike runs as a standalone sidecar process alongside DemoStrike and the PWDS Strike Launcher:

- **Desktop editor (`filmcraft` package, packaged as `filmstrike.exe`):** Multi-track timeline editing, keyframed effects, titles, audio loudness normalization, and final MP4 export. Opens `.fcproj` / `.cstrike` files passed as plain positional arguments (no `--open` flag).
- **Headless CLI (`filmcraft-cli` package, `filmcraft-cli.exe`):** JSONL project assembly (`run`), sequence inspection (`inspect`), template application (`graphics.template.apply`), and H.264 YouTube export (`export` / `file.exportMedia`).
- **Control channel:** Authenticated loopback JSON-lines control (`--control <port>` / `FILMCRAFT_CONTROL_PORT` + 64-hex `FILMCRAFT_CONTROL_TOKEN`). Unauthenticated loopback control is removed.
- **Isolation:** Stores settings, auto-saves, recovery journals, and logs in `%APPDATA%\FilmStrike` (Windows), `~/Library/Application Support/FilmStrike` (macOS), or `$XDG_DATA_HOME/filmstrike` (Linux). Upstream release update checks are unconditionally disabled via `disable_updates()`.
- **Legacy compatibility:** `apps/filmcraft/src/legacy.rs` imports `.cstrike` handoffs (1 MiB cap, strict preflight, marker preservation) without modifying originals.
- **Default features:** Whisper speech-to-text is off by default (`default = []`) for smaller, faster builds; opt in with `--features whisper`.

## Daily CS Nades Graphics Templates

All four `.fcgt` templates under `assets/templates/daily-cs-nades/` are saved at exactly **4.000 seconds (`1016064000000` ticks = 240 frames @ 60 fps)**, use the built-in **Inter** font exclusively with **zero embedded fonts**, and use the Daily CS Nades palette (`#0b1120` / `#0f172a` slate surfaces, `#334155` borders, `#f97316` Strike orange accents).

| Template | Canvas | Purpose | Editable Controls |
| --- | --- | --- | --- |
| `dcn-lower-third.fcgt` | `1920x1080` | 16:9 per-throw lower-third card (placed on V5) | `Callout`, `Player`, `Team`, `Throw` |
| `dcn-short-title.fcgt` | `1080x1920` | 9:16 stacked Shorts title card (`y = 1300..1500 px`, bottom `420 px` clear) | `Callout`, `Player`, `Team`, `Throw` |
| `dcn-guide-intro.fcgt` | `1920x1080` | 16:9 YouTube guide intro card (placed on V2, title-safe margins) | `Map`, `Nade Type`, `Callout`, `Badge`, `Subtitle`, `Player` |
| `dcn-guide-outro.fcgt` | `1920x1080` | 16:9 YouTube guide outro card (placed on V2, end-screen safe slots for Next Nade & Subscribe) | `Badge`, `Headline`, `Subtitle`, `Next Nade Label`, `Subscribe Label`, `CTA` |

## Build, Test & Validation

```powershell
# Validate all four Daily CS Nades templates against crates/project/src/{graphic,gtemplate}.rs
node scripts/validate_dcn_templates.mjs

# Validate branding and derived icons (Python 3.12 + Pillow 12.3.0)
python scripts/check_branding.py
python scripts/check_brand_rename.py

# Build and test desktop editor, CLI, format, and export crates
$env:FILMCRAFT_REQUIRE_WINRES = '1'
$env:RUST_MIN_STACK = '8388608'
cargo build --release --locked -p filmcraft -p filmcraft-cli
cargo test --locked -p filmcraft -p filmcraft-cli -p filmcraft-format -p filmcraft-export
```

## Windows Release Packaging & Launcher Contract

- **Metadata manifest:** `strike-app.json` declares canonical identity, repo (`Gerbzz/FilmStrike`), upstream baseline, binary names (`filmstrike.exe`, `filmcraft-cli.exe`), `%APPDATA%\FilmStrike`, positional launch contract, and release workflow path for `PWDS-Strike-Launcher`.
- **Release workflow:** `.github/workflows/release-windows.yml` runs on `workflow_dispatch` and `v*` tags on `windows-latest`:
  1. Validates all four `.fcgt` templates and branding contracts.
  2. Builds `filmcraft` and `filmcraft-cli` in release mode with `FILMCRAFT_REQUIRE_WINRES=1`.
  3. Packages `FilmStrike-windows-x64.zip` containing `filmstrike.exe`, `filmcraft-cli.exe`, `templates/daily-cs-nades/*.fcgt`, `strike-app.json`, `build-manifest.json`, and license/attribution notices.
  4. Emits `build-manifest.json` (schema `version: 1`, lowercase 64-hex SHA-256 digests, `appVersion`, `commit`, `target`, `builtAt`, `portableZip`) and `SHA256SUMS.txt` compatible with both `PWDS-Strike-Launcher`'s `Gerbzz/FilmStrike` release feed and DemoStrike's `filmstrike_locator.rs`.
  5. Uploads workflow artifacts and publishes a GitHub Release on `v*` tags.

## Repository History & License Boundary

- Never force-push or rewrite `main`. Commits `fdf2f6ac8828374b803577ae1f6b310b73860075` and `a539163b9d86546ba61130c56a0395e05d16d39d` plus tag `archive/v0.6.0-ff433d1` must remain reachable. Never recreate `Gerbzz/ClipStrike`.
- Upstream donor crates remain under `MIT OR Apache-2.0` (`LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE`). First-party FilmStrike changes omit `license.workspace = true` in `apps/filmcraft/Cargo.toml`.
- Keep all committed files pure LF (`.gitattributes`: `* -text`) with zero local paths, real demos, credentials, or personal data.

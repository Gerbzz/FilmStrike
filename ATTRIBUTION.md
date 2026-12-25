# Bundled source and asset attribution

FilmStrike is replayed cleanly onto upstream FilmCraft (`storytold/filmcraft`) commit `f34bf1353227a3108e7b9b11c1f3b1b417a82166` (workspace version `0.21.1`). The donor crates retain their `MIT OR Apache-2.0` license and original source notices; see `LICENSE-MIT`, `LICENSE-APACHE`, and `NOTICE`. First-party FilmStrike changes and branding assets have no selected blanket license grant.

## Pinned upstream donor commits

| Upstream repository | Pinned SHA | License |
| --- | --- | --- |
| `storytold/filmcraft` | `f34bf1353227a3108e7b9b11c1f3b1b417a82166` | `MIT OR Apache-2.0` |
| `storytold/craft-libs` | `52b9746cbc2f5e2952f63bedda247643cd0614fa` | `MIT OR Apache-2.0` |
| `storytold/egui` | `327a96f97134fe6b677b902a02534d4583043c4c` | `MIT OR Apache-2.0` |
| `storytold/winit` | `60d49bec0ab21a0f085dd0f89587771d42fdeda4` | `Apache-2.0` |
| `storytold/cpal` | `46a1628163deed5c3304e042897cf061df6e6ab1` | `Apache-2.0` |

## Bundled items

| Bundled item | Origin | Terms |
| --- | --- | --- |
| `assets/fonts/Inter-*.ttf` | The Inter Project Authors | OFL-1.1, `assets/fonts/OFL-Inter.txt` |
| `assets/fonts/JetBrainsMono-Regular.ttf` | The JetBrains Mono Project Authors | OFL-1.1, `assets/fonts/OFL-JetBrainsMono.txt` |
| `assets/fonts/NotoSerif-Regular.ttf` | The Noto Project Authors | OFL-1.1, `assets/fonts/OFL-NotoSerif.txt` |
| `crates/ui-egui/src/i18n/*.tsv` | FilmCraft contributors; details in adjacent `.attribution` files | Donor `MIT OR Apache-2.0` |
| Donor code-drawn UI icons, media generators, graphics templates and procedural looks | FilmCraft contributors; source files under `crates/` | Donor `MIT OR Apache-2.0` |
| `crates/platform/src/nvenc/ffi.rs` | NVIDIA `nvEncodeAPI.h` structures transcribed by FilmCraft contributors | MIT notice retained in file header |
| `apps/filmcraft/tests/fixtures/synthetic-chronological.cstrike` | Invented ClipStrike importer test data; no match or captured media | First-party license not selected |
| `assets/branding/*`, `docs/assets/FilmStrike-readme.webp` | FilmStrike / PWDS approved brand artwork; details in `assets/branding/provenance.json` | First-party copyright retained; no separate grant selected |
| Code-drawn FilmStrike wordmark and runtime window icon binding | FilmStrike contributors; `crates/ui-egui/src/brand.rs`, `apps/filmcraft/src/main.rs`, `apps/filmcraft/build.rs` | First-party license not selected |
| `assets/screenshots/clipstrike-editor-current.png` | App-generated full-window image of the procedural demo; [capture provenance](docs/SCREENSHOT_PROVENANCE.md) and adjacent sidecar | First-party copyright retained; no separate grant selected |

## Excluded upstream trademarks and files

- Upstream ArtCraft trademark files in `docs/brand/` and upstream owl app icons in `assets/app-icon/` are removed per upstream brand license requirements.
- Upstream `storytold` CI workflows in `.github/workflows/`, `AGENTS.md`, `CLAUDE.md`, and `.mcp.json` are removed or replaced with FilmStrike-owned files.
- Optional `craft-fonts` pack is not bundled by default.

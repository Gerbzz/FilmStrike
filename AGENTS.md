# FilmStrike Agent Rules

This repository is **Gerbzz/FilmStrike**, a standalone FilmStrike editor replayed cleanly on upstream `storytold/filmcraft@f34bf1353227a3108e7b9b11c1f3b1b417a82166` (v0.21.1). Do not follow upstream `storytold` issue-claiming, launcher, or cross-repo instructions.

## Git and remote safety

- **Never force-push, delete, or rewrite `main`.** Historical commits `fdf2f6ac8828374b803577ae1f6b310b73860075` and `a539163b9d86546ba61130c56a0395e05d16d39d` must remain reachable.
- Always pass `--repo Gerbzz/FilmStrike` to `gh` commands; never open issues or pull requests against `storytold/filmcraft`.
- Preserve `.gitattributes` (`* -text`) so binary icons and fixtures stay byte-exact across platforms.

## Build and test

- Rust MSRV is `1.95` (Edition `2024`, Resolver `3`).
- Set `RUST_MIN_STACK=8388608` when running Cargo tests.
- Set `FILMCRAFT_REQUIRE_WINRES=1` on Windows to verify icon and PE `VERSIONINFO` embedding.
- Keep `whisper` off in default features unless explicitly requested (`--features whisper`).
- Workspace lints forbid `unsafe_code` and deny `clippy::cognitive_complexity`, `clippy::too_many_arguments`, and `clippy::wildcard_imports`. Non-test code in `apps/filmcraft` and `crates/ui-egui` also denies `unwrap_used`, `expect_used`, and `panic`.

## Branding, updates, and license boundary

- Never reintroduce upstream ArtCraft marks (`docs/brand/`, `assets/app-icon/`), upstream `.github/workflows/*` (keep only `branding.yml` and `export.yml`), or upstream `.mcp.json`.
- Keep per-user data isolated in `%APPDATA%\FilmStrike` (Windows) / `FilmStrike` (macOS) / `filmstrike` (Linux).
- Keep `disable_updates()` enabled unconditionally in `apps/filmcraft/src/main.rs`.
- Preserve the donor vs first-party license boundary: do not add `license.workspace = true` to `apps/filmcraft/Cargo.toml` or a blanket first-party MIT/Apache grant to `apps/filmcraft/build.rs`.
- Public repository: never commit local machine paths, credentials, SteamIDs, real match demos, databases, or raw captures. Committed fixtures must be synthetic.

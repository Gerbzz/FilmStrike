# Source scope and reproducibility

- Existing public history preserves `Gerbzz/FilmStrike` (formerly `Gerbzz/Clipstrike`) historical commits `fdf2f6ac8828374b803577ae1f6b310b73860075` (`clipstrike-core`, `clipstrike-ui`, `clipstrike-media`) and `a539163b9d86546ba61130c56a0395e05d16d39d` (`filmcraft-engine`, `filmcraft-export`, `filmcraft-format`, `filmcraft-project`, `filmcraft-time`), plus the `archive/v0.6.0-ff433d1` tag. Never force-push or rewrite `main`.
- This tree is a clean replay of FilmStrike's first-party customizations onto upstream FilmCraft commit `f34bf1353227a3108e7b9b11c1f3b1b417a82166` (workspace version `0.21.1`), keeping upstream's `crates/*`, `apps/filmcraft`, and `apps/filmcraft-cli` intact with pinned `storytold/craft-libs`, `storytold/egui`, `storytold/winit`, and `storytold/cpal` revisions in `Cargo.lock`.
- First-party replay scope:
  - Conservative `.cstrike` importer (`apps/filmcraft/src/legacy.rs`) with 1 MiB cap, strict preflight validation, marker import, and synthetic fixture (`apps/filmcraft/tests/fixtures/synthetic-chronological.cstrike`).
  - FilmStrike branding (`crates/ui-egui/src/brand.rs`, `assets/branding/`, `apps/filmcraft/build.rs`, `app_icon()` window icon binding, and `scripts/*brand*` verification).
  - Isolated per-user data directory (`%APPDATA%\FilmStrike`, `~/Library/Application Support/FilmStrike`, `$XDG_DATA_HOME/filmstrike`) and unconditional `disable_updates()` so FilmStrike never prompts for official FilmCraft releases.
  - License boundary: `apps/filmcraft/Cargo.toml` omits `license.workspace = true` and `apps/filmcraft/build.rs` omits any first-party MIT/Apache copyright assertion; donor `LICENSE-MIT`, `LICENSE-APACHE`, and `NOTICE` continue to cover unmodified donor code.
  - Whisper stays off by default (`default = []`) in `apps/filmcraft` and `apps/filmcraft-cli` for faster, smaller builds; enable with `--features whisper` when needed.
  - Upstream ArtCraft marks (`docs/brand/`, `assets/app-icon/`), upstream `.github/workflows/*`, and upstream `AGENTS.md`/`CLAUDE.md`/`.mcp.json` are removed; only FilmStrike's `branding.yml` and `export.yml` workflows remain.
- Public repository hygiene: no user projects, real match demos, local paths, credentials, SteamIDs, databases, logs, or build caches are committed. All committed fixtures are synthetic.

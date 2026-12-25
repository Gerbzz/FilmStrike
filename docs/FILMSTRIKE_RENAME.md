# FilmStrike display-name and v0.21.1 upgrade contract

FilmStrike is the display name of the editor formerly called ClipStrike. Following the clean replay onto FilmCraft `f34bf13` (v0.21.1), FilmStrike ships both the desktop editor (`filmcraft` package) and the headless automation CLI (`filmcraft-cli` package) as standalone sidecar binaries.

## Runtime and compatibility contract

- **Display identity:** Window titles, Windows PE `VERSIONINFO` (`ProductName = "FilmStrike"`, `FileDescription = "FilmStrike video editor"`), code-drawn wordmark (`crates/ui-egui/src/brand.rs`), and native window/executable icons (`assets/branding/ClipStrike.*`) identify the app as **FilmStrike** without any ArtCraft trademarks.
- **Per-user data directory:** FilmStrike stores preferences, auto-saves, recovery journals, and logs under `%APPDATA%\FilmStrike` (Windows), `~/Library/Application Support/FilmStrike` (macOS), or `$XDG_DATA_HOME/filmstrike` / `~/.local/share/filmstrike` (Linux), overridable via `--data-dir` or `FILMCRAFT_DATA_DIR`. Official FilmCraft installs never share settings or recovery data with FilmStrike.
- **Updates disabled:** `apps/filmcraft/src/main.rs` unconditionally calls `set_startup_update_check(false)` and `disable_updates()` so FilmStrike never checks for or prompts to install official FilmCraft releases.
- **Authenticated control channel:** Live desktop steering uses upstream's token-authenticated loopback control channel (`--control <port>` / `FILMCRAFT_CONTROL_PORT` + 64-hex `FILMCRAFT_CONTROL_TOKEN`). Unauthenticated loopback control is not supported.
- **Build & CI environment:** Windows resource embedding is enforced in CI with `FILMCRAFT_REQUIRE_WINRES=1`. Test runs set `RUST_MIN_STACK=8388608`.
- **Legacy `.cstrike` compatibility:** `apps/filmcraft/src/legacy.rs` imports supported `.cstrike` files (up to 1 MiB, strict preflight, marker support with Mango color and initial timeline zoom) into an unsaved session without modifying the original `.cstrike` file, preserving `clipstrike.asset`, `clipstrike.capture_sources`, and `ClipStrike legacy source JSON` provenance in `project.notes`.
- **Repository history:** `Gerbzz/FilmStrike` retains reachable historical commits `fdf2f6ac8828374b803577ae1f6b310b73860075` and `a539163b9d86546ba61130c56a0395e05d16d39d` plus tag `archive/v0.6.0-ff433d1`. Never force-push `main` or recreate `Gerbzz/Clipstrike`.

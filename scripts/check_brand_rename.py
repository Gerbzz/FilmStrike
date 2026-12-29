"""Lightweight display-name, update-disable, data-dir, and license-boundary contracts."""
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


class RenameContract(unittest.TestCase):
    def test_current_display_name(self):
        os_window = read("crates/ui-egui/src/os_window.rs")
        self.assertIn('LaunchIdentity::Stable => "FilmStrike"', os_window)
        self.assertIn('LaunchIdentity::NightlyV1 => "FilmStrike Nightly"', os_window)
        brand = read("crates/ui-egui/src/brand.rs")
        self.assertIn('"FILMSTRIKE".to_owned()', brand)
        self.assertIn("pub fn about_wordmark()", brand)
        build = read("apps/filmcraft/build.rs")
        self.assertIn('"FilmStrike"', build)
        self.assertIn('"FilmStrike video editor"', build)
        self.assertNotIn("MIT OR Apache-2.0", build)

    def test_updates_disabled_and_filmstrike_data_dir(self):
        main = read("apps/filmcraft/src/main.rs")
        self.assertIn("app.set_startup_update_check(false);", main)
        self.assertIn("app.disable_updates();", main)
        autosave = read("crates/engine/src/autosave.rs")
        for marker in [
            'join("FilmStrike")',
            'join("Library/Application Support/FilmStrike")',
            'join("filmstrike")',
            'join(".local/share/filmstrike")',
        ]:
            self.assertIn(marker, autosave)

    def test_license_boundary_and_workflows(self):
        cargo = read("apps/filmcraft/Cargo.toml")
        self.assertNotIn("license.workspace = true", cargo)
        workflows = sorted(p.name for p in (ROOT / ".github/workflows").iterdir() if p.is_file())
        self.assertEqual(workflows, ["branding.yml", "export.yml", "release-windows.yml"])

    def test_legacy_importer_provenance_keys(self):
        legacy = read("apps/filmcraft/src/legacy.rs")
        for marker in ['"clipstrike.asset"', '"clipstrike.capture_sources"', "ClipStrike legacy source JSON"]:
            self.assertIn(marker, legacy)

    def test_readme_and_trademark_hygiene(self):
        readme = read("README.md")
        self.assertIn("FilmStrike", readme)
        self.assertIn('src="docs/assets/FilmStrike-readme.webp"', readme)
        self.assertIn("docs/SCREENSHOT_PROVENANCE.md", readme)
        self.assertNotIn("clipstrike-editor-current.png", readme)
        self.assertFalse((ROOT / "docs/brand").exists())
        self.assertFalse((ROOT / "assets/app-icon").exists())


if __name__ == "__main__":
    unittest.main()

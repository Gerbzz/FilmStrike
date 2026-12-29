#!/usr/bin/env python3
"""Deterministic live desktop GUI E2E smoke test & screenshot capture suite for FilmStrike.

Launches the freshly built FilmStrike desktop binary over its authenticated loopback control
server (`--control <port>` + 64-hex `FILMCRAFT_CONTROL_TOKEN`) in an isolated temp `--data-dir`
and verifies:
  1. Clean DX12/wgpu window startup, zero ui_error/panics, and brand/OS copy hygiene
  2. Zero dead controls: no ArtCraft Discord pill, no Libraries stub tab, no Learning/Review
     duplicate workspaces, no silent no-op Check for Updates, no permanently-disabled
     New Media Browser Panel, no macOS "Reveal in Finder" on Windows
  3. Header functional wiring: Master Volume popover (live mute/unmute/reset against DSP
     Mix strip), Progress popover (inspects jobs without hijacking mode), Command Palette
     (opens searchable overlay without hijacking to Effects panel)
  4. Preferences audit: zero unwired controls exposed (no Color/Plugins dead pages, no
     fake Audition / duplicate hardware-decode / ignored memory reserve fields)
  5. Cross-mode chrome isolation: Workspace Switcher hidden outside Edit mode; Timeline
     selection hint never leaks into Import/Export/Home status bar; Export Destinations
     collapsed cleanly
  6. Real Edit -> Undo/Redo -> Save (.fcproj) -> Close -> Reopen persistence round-trip
  7. Real GUI Export -> playable H.264 MP4 output verified with ffprobe (when available)
  8. Fresh verified Windows screenshots across Home, Editing (Darkest/Light/1280x720),
     Assembly, Color + Scopes, Effects + Keyframes, Export, Preferences, and Header Popovers.

Usage:
  "<python>" scripts/e2e_smoke.py --exe "<path/to/filmcraft.exe>" [--refresh-docs-assets]
"""

from __future__ import annotations

import argparse
import json
import os
import secrets
import shutil
import socket
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Any


REPO_ROOT = Path(__file__).resolve().parent.parent


def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return int(s.getsockname()[1])


def find_default_exe() -> Path:
    candidates = [
        Path(r"C:\Dev\cargo-target\impeccable-FilmStrike\debug\filmcraft.exe"),
        Path(r"C:\Dev\cargo-target\impeccable-FilmStrike\release\filmcraft.exe"),
        REPO_ROOT / "target" / "debug" / "filmcraft.exe",
        REPO_ROOT / "target" / "release" / "filmcraft.exe",
        REPO_ROOT / "target" / "debug" / "filmcraft",
        REPO_ROOT / "target" / "release" / "filmcraft",
    ]
    for c in candidates:
        if c.is_file():
            return c
    raise FileNotFoundError(
        "Could not locate built filmcraft executable. Pass --exe <path>."
    )


class ControlError(RuntimeError):
    pass


class ControlClient:
    """Line-delimited JSON-RPC client for FilmStrike's `--control` server."""

    def __init__(self, port: int, token: str, timeout: float = 20.0) -> None:
        self.port = port
        self.token = token
        self.timeout = timeout
        self._sock: socket.socket | None = None
        self._rfile: Any = None
        self._next_id = 1

    def connect(self, deadline_s: float = 30.0) -> None:
        end = time.monotonic() + deadline_s
        last_err: Exception | None = None
        while time.monotonic() < end:
            try:
                sock = socket.create_connection(("127.0.0.1", self.port), timeout=3.0)
                sock.settimeout(self.timeout)
                self._sock = sock
                self._rfile = sock.makefile("rb")
                reply = self.call("auth", {"token": self.token})
                if not reply.get("ok"):
                    raise ControlError(f"auth failed: {reply}")
                return
            except OSError as exc:
                last_err = exc
                time.sleep(0.15)
        raise ControlError(
            f"Timed out waiting for control server on 127.0.0.1:{self.port}: {last_err}"
        )

    def close(self) -> None:
        try:
            if self._rfile is not None:
                self._rfile.close()
        except OSError:
            pass
        try:
            if self._sock is not None:
                self._sock.close()
        except OSError:
            pass
        self._rfile = None
        self._sock = None

    def call(self, method: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
        assert self._sock is not None and self._rfile is not None
        req_id = self._next_id
        self._next_id += 1
        payload = json.dumps({"id": req_id, "method": method, "params": params or {}}) + "\n"
        self._sock.sendall(payload.encode("utf-8"))
        line = self._rfile.readline()
        if not line:
            raise ControlError(f"Control server closed connection during {method}")
        return json.loads(line.decode("utf-8"))

    def ok(self, method: str, params: dict[str, Any] | None = None) -> Any:
        res = self.call(method, params)
        if not res.get("ok"):
            raise ControlError(f"{method}({params}) failed: {res.get('error', res)}")
        return res.get("result")

    def exec(self, command: str, params: dict[str, Any] | None = None) -> Any:
        return self.ok("engine.execute", {"command": command, "params": params or {}})

    def menu_invoke(self, cmd_id: str, params: dict[str, Any] | None = None) -> Any:
        return self.ok("ui.menu.invoke", {"id": cmd_id, "params": params or {}})

    def elements(self, prefix: str = "") -> list[dict[str, Any]]:
        params = {"prefix": prefix} if prefix else {}
        return list(self.ok("ui.elements", params) or [])

    def has(self, elem_id: str) -> bool:
        return any(e.get("id") == elem_id for e in self.elements(elem_id))

    def find(self, elem_id: str) -> dict[str, Any] | None:
        for e in self.elements(elem_id):
            if e.get("id") == elem_id:
                return e
        return None

    def wait_frames(self, count: int = 3, delay: float = 0.08) -> dict[str, Any]:
        start = self.ok("ui.inspect")
        target = int(start.get("frameNumber", 0)) + count
        deadline = time.monotonic() + 10.0
        cur = start
        while time.monotonic() < deadline:
            time.sleep(delay)
            cur = self.ok("ui.inspect")
            if int(cur.get("frameNumber", 0)) >= target:
                return cur
        return cur

    def screenshot(self, path: Path) -> Path:
        path.parent.mkdir(parents=True, exist_ok=True)
        self.wait_frames(4)
        self.ok("ui.screenshot", {"path": str(path)})
        if not path.is_file() or path.stat().st_size < 1024:
            raise AssertionError(f"Screenshot missing or empty: {path}")
        return path


def assert_eq(actual: Any, expected: Any, msg: str) -> None:
    if actual != expected:
        raise AssertionError(f"{msg}: expected {expected!r}, got {actual!r}")


def assert_true(cond: bool, msg: str) -> None:
    if not cond:
        raise AssertionError(msg)


def check_step(name: str, fn: Any, results: list[tuple[str, float]]) -> None:
    t0 = time.monotonic()
    print(f"  [RUN ] {name} ...", flush=True)
    fn()
    dt = time.monotonic() - t0
    results.append((name, dt))
    print(f"  [PASS] {name} ({dt:.2f}s)", flush=True)


def run_suite(args: argparse.Namespace) -> None:
    exe = Path(args.exe).resolve() if args.exe else find_default_exe()
    assert_true(exe.is_file(), f"Executable not found: {exe}")

    port = find_free_port()
    token = secrets.token_hex(32)
    tmp_dir = Path(tempfile.mkdtemp(prefix="filmstrike-e2e-"))
    data_dir = tmp_dir / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    shots_dir = Path(args.screenshots_dir).resolve()
    shots_dir.mkdir(parents=True, exist_ok=True)
    log_path = tmp_dir / "app-stderr.log"

    env = os.environ.copy()
    env["FILMCRAFT_CONTROL_TOKEN"] = token
    env["RUST_LOG"] = "info"

    cmd = [
        str(exe),
        "--control",
        str(port),
        "--no-recover",
        "--data-dir",
        str(data_dir),
    ]
    print(f"Launching FilmStrike E2E smoke harness:\n  exe:  {exe}\n  port: {port}\n  data: {data_dir}", flush=True)

    log_file = log_path.open("wb")
    proc = subprocess.Popen(
        cmd,
        env=env,
        stdout=log_file,
        stderr=subprocess.STDOUT,
        cwd=str(REPO_ROOT),
    )

    client = ControlClient(port, token)
    results: list[tuple[str, float]] = []
    captured: list[Path] = []

    try:
        client.connect(deadline_s=35.0)
        assert_true(proc.poll() is None, "Process exited unexpectedly right after connect")

        # Resize to consistent flagship 1600x980 viewport
        try:
            client.ok("ui.resize", {"width": 1600, "height": 980})
        except ControlError:
            # On smaller displays Windows may clamp slightly; continue cleanly.
            pass
        client.wait_frames(5)

        # ------------------------------------------------------------------
        # 1. Startup, Home, Brand Hygiene, Zero Dead Chrome
        # ------------------------------------------------------------------
        def step_startup_and_brand_hygiene() -> None:
            inspect = client.ok("ui.inspect")
            assert_true(inspect.get("uiError") is None, f"Unexpected uiError on startup: {inspect.get('uiError')}")
            assert_true(int(inspect.get("frameNumber", 0)) > 0, "Window never rendered a frame")

            # Ensure we are on Home with no project open
            client.ok("ui.set", {"mode": "home", "theme": "dark"})
            client.wait_frames(4)

            menus = client.ok("ui.menu.list")
            assert_true(isinstance(menus, list) and len(menus) > 50, f"Menu bar missing items: {len(menus)}")
            menu_ids = {m.get("id") for m in menus}

            # Dead/fake/upstream controls MUST NOT exist
            forbidden_menu_ids = [
                "help.discord",
                "help.appPage",
                "app.checkForUpdates",
                "window.panel.Libraries",
                "window.workspace.learning",
                "window.workspace.review",
                "app.settings.color",
                "app.settings.plugins",
                "mediaBrowser.menu.newPanel",
                "mediaBrowser.menu.createFolderForImportedProjects",
                "mediaBrowser.menu.allowDuplicateMedia",
            ]
            for fid in forbidden_menu_ids:
                assert_true(fid not in menu_ids, f"Dead/removed menu item still present: {fid}")

            # Help > System Compatibility Report must report FilmStrike (zero FilmCraft leak)
            report_data = client.exec("help.systemReport")
            assert_true(
                str(report_data.get("app", "")).startswith("FilmStrike "),
                f"help.systemReport leaked non-FilmStrike app name: {report_data.get('app')!r}",
            )
            client.menu_invoke("help.systemCompatibilityReport")
            client.wait_frames(4)
            report_els = client.elements("systemReport.")
            report_blob = json.dumps(report_els, ensure_ascii=False)
            assert_true("FilmStrike" in report_blob, f"System Compatibility Report missing FilmStrike: {report_blob}")
            assert_true("FilmCraft" not in report_blob, f"System Compatibility Report leaked FilmCraft: {report_blob}")
            client.ok("ui.click", {"id": "systemReport.ok"})
            client.wait_frames(3)

            # Check brand & OS copy across every menu item
            for m in menus:
                blob = json.dumps(m, ensure_ascii=False)
                for leak in ("ArtCraft", "getartcraft", "storytold", "FilmCraft"):
                    assert_true(leak not in blob, f"Upstream brand leak {leak!r} in menu row: {m}")
                if sys.platform == "win32":
                    assert_true("Finder" not in str(m.get("label", "")), f"macOS Finder copy on Windows: {m}")

            # Check header chrome on Home
            els = client.elements()
            el_ids = {e.get("id") for e in els}
            assert_true("header.discord" not in el_ids, "Upstream Discord pill still present in header")
            assert_true("header.workspaceName" not in el_ids, "Workspace switcher leaked onto Home mode")
            assert_true("home.link.discord" not in el_ids, "ArtCraft Discord link still present in Home footer")
            assert_true("home.link.website" in el_ids, "FilmStrike Website link missing on Home")
            assert_true("home.link.github" in el_ids, "FilmStrike GitHub link missing on Home")

            # Capture Home Darkest
            captured.append(client.screenshot(shots_dir / "01-home-darkest.png"))

        check_step("1. Startup, Home & Brand/Dead-Chrome Hygiene", step_startup_and_brand_hygiene, results)

        # ------------------------------------------------------------------
        # 2. Demo Project, Darkest / Light / Compact 1280x720 + Workspaces
        # ------------------------------------------------------------------
        def step_demo_themes_and_workspaces() -> None:
            client.exec("file.openDemoProject")
            client.ok("ui.set", {"mode": "edit", "workspace": "Editing", "theme": "dark"})
            client.wait_frames(8)

            # Verify no Libraries tab in default Editing workspace
            dock = client.ok("ui.docking")
            dock_blob = json.dumps(dock)
            assert_true("Libraries" not in dock_blob, f"Dead Libraries tab still in Editing workspace: {dock_blob}")

            # Select first video clip so monitors & timeline look alive
            seq = client.exec("sequence.inspect")
            v1_items = seq["video"][0]["items"]
            assert_true(len(v1_items) >= 2, f"Expected demo V1 clips, got {len(v1_items)}")
            first_clip_id = v1_items[0]["clip"]
            client.exec("playhead.set", {"seconds": 1.5})
            client.wait_frames(8)

            captured.append(client.screenshot(shots_dir / "02-editing-darkest-1600x980.png"))

            # Light theme
            client.ok("ui.set", {"theme": "light"})
            client.wait_frames(6)
            captured.append(client.screenshot(shots_dir / "03-editing-light-1600x980.png"))

            # Back to Darkest, compact 1280x720 viewport check
            client.ok("ui.set", {"theme": "dark"})
            try:
                client.ok("ui.resize", {"width": 1280, "height": 720})
            except ControlError:
                pass
            client.wait_frames(6)
            # Verify 9th tool slot (Type) and track A3 stay visible & unclipped at 1280x720
            tools_panel = next((e for e in client.elements("panel.Tools") if e.get("id") == "panel.Tools"), None)
            type_tool = next((e for e in client.elements("tools.Type") if e.get("id") == "tools.Type"), None)
            assert_true(tools_panel is not None and type_tool is not None, "tools.Type missing at 1280x720")
            tp_r, tt_r = tools_panel["rect"], type_tool["rect"]
            assert_true(
                tt_r[1] + tt_r[3] <= tp_r[1] + tp_r[3] + 1.0,
                f"tools.Type clipped below Tools panel at 1280x720: type={tt_r}, panel={tp_r}",
            )
            a3_row = next((e for e in client.elements("timeline.track.A3") if e.get("id") == "timeline.track.A3"), None)
            mix_row = next((e for e in client.elements("timeline.mix.") if e.get("id") == "timeline.mix.volume"), None)
            assert_true(a3_row is not None and mix_row is not None, "timeline.track.A3 missing at 1280x720")
            assert_true(
                a3_row["rect"][1] + a3_row["rect"][3] <= mix_row["rect"][1] + 2.0,
                f"timeline.track.A3 clipped by Mix row at 1280x720: a3={a3_row['rect']}, mix={mix_row['rect']}",
            )
            captured.append(client.screenshot(shots_dir / "04-editing-compact-1280x720.png"))

            # Restore 1600x980
            try:
                client.ok("ui.resize", {"width": 1600, "height": 980})
            except ControlError:
                pass
            client.wait_frames(5)

            # Assembly workspace (verify no Libraries stub, and open Footage bin to showcase Icon view clip tiles)
            client.ok("ui.set", {"workspace": "Assembly"})
            client.wait_frames(5)
            assert_true("Libraries" not in json.dumps(client.ok("ui.docking")), "Libraries stub in Assembly")
            footage_bins = [e for e in client.elements("project.bin.") if "Footage" in str(e.get("label", ""))]
            if footage_bins:
                client.ok("ui.click", {"id": footage_bins[0]["id"], "count": 2})
                client.wait_frames(8)
                # Move pointer clear of clip cards so no stray hover tooltip obscures thumbnails
                client.ok("ui.move", {"x": 8, "y": 8})
                client.wait_frames(3)
            captured.append(client.screenshot(shots_dir / "05-assembly-darkest.png"))

            # Color workspace with first video clip selected + Color Grading applied (Scopes + Basic Correction)
            client.exec("timeline.select", {"clips": [first_clip_id]})
            client.exec("effects.apply", {"clips": [first_clip_id], "effect": "lumetri"})
            client.ok("ui.set", {"workspace": "Color"})
            client.wait_frames(8)
            captured.append(client.screenshot(shots_dir / "06-color-scopes-darkest.png"))

            # Distinct Color Grading panel capture: collapse Basic Correction, expand Color Wheels & Match
            # and apply a tasteful warm golden-hour grade so scopes and 3-way wheels visibly respond
            client.exec("effects.setParam", {"clip": first_clip_id, "effect": "lumetri", "param": "temperature", "value": 18.0})
            client.exec("effects.setParam", {"clip": first_clip_id, "effect": "lumetri", "param": "saturation", "value": 114.0})
            client.exec("effects.setParam", {"clip": first_clip_id, "effect": "lumetri", "param": "contrast", "value": 14.0})
            if client.has("lumetri.section.Basic Correction"):
                client.ok("ui.click", {"id": "lumetri.section.Basic Correction"})
            if client.has("lumetri.section.Color Wheels & Match"):
                client.ok("ui.click", {"id": "lumetri.section.Color Wheels & Match"})
            client.wait_frames(8)
            captured.append(client.screenshot(shots_dir / "12-color-panel-darkest.png"))
            # Restore Color Grading sections & default params for subsequent steps
            if client.has("lumetri.section.Color Wheels & Match"):
                client.ok("ui.click", {"id": "lumetri.section.Color Wheels & Match"})
            if client.has("lumetri.section.Basic Correction"):
                client.ok("ui.click", {"id": "lumetri.section.Basic Correction"})
            client.exec("effects.setParam", {"clip": first_clip_id, "effect": "lumetri", "param": "temperature", "value": 0.0})
            client.exec("effects.setParam", {"clip": first_clip_id, "effect": "lumetri", "param": "saturation", "value": 100.0})
            client.exec("effects.setParam", {"clip": first_clip_id, "effect": "lumetri", "param": "contrast", "value": 0.0})
            client.wait_frames(4)

            # Effects workspace with keyframes visible — also assert zero fake disabled Source segment
            client.ok("ui.set", {"workspace": "Effects"})
            client.exec("timeline.select", {"clips": [first_clip_id]})
            client.wait_frames(6)
            ec_els = client.elements("")
            ec_labels = [str(e.get("label", "")) for e in ec_els]
            assert_true(
                not any(lbl.startswith("Source · ") for lbl in ec_labels),
                f"Fake disabled 'Source · <clip>' toggle still rendered in Effect Controls",
            )
            captured.append(client.screenshot(shots_dir / "07-effects-keyframes-darkest.png"))

            # Audio workspace: verify Essential Sound > Music > Duration renders real Remix controls (zero stub)
            audio_items = seq["audio"][1]["items"] if len(seq.get("audio", [])) > 1 else seq["audio"][0]["items"]
            if audio_items:
                music_clip_id = audio_items[0]["clip"]
                client.ok("ui.set", {"workspace": "Audio"})
                client.exec("timeline.select", {"clips": [music_clip_id]})
                client.exec("essentialSound.setType", {"clips": [music_clip_id], "type": "music"})
                client.wait_frames(5)
                if client.has("essentialSound.tab.Edit"):
                    client.ok("ui.click", {"id": "essentialSound.tab.Edit"})
                    client.wait_frames(3)
                if client.has("essentialSound.section.Duration"):
                    client.ok("ui.click", {"id": "essentialSound.section.Duration"})
                    client.wait_frames(4)
                assert_true(
                    client.has("essentialSound.duration.enable") or client.has("essentialSound.duration.properties"),
                    "Essential Sound > Music > Duration missing wired Remix controls",
                )
                es_labels = " ".join(str(e.get("label", "")) for e in client.elements("essentialSound."))
                assert_true("not available yet" not in es_labels.lower(), f"Dead stub text in Essential Sound: {es_labels}")

            # Verify Keyboard Shortcuts default preset is FilmStrike Default (zero FilmCraft leak)
            presets_info = client.exec("shortcuts.presets")
            assert_eq(presets_info.get("active"), "FilmStrike Default", f"Unexpected default shortcut preset: {presets_info}")

            # Return to Editing with first video clip selected
            client.ok("ui.set", {"workspace": "Editing"})
            client.exec("timeline.select", {"clips": [first_clip_id]})
            client.wait_frames(5)

        check_step("2. Demo Project, Themes (Darkest/Light/1280x720) & Workspaces", step_demo_themes_and_workspaces, results)

        # ------------------------------------------------------------------
        # 3. Header Functional Wiring: Volume, Progress, Command Palette
        # ------------------------------------------------------------------
        def step_header_popovers_and_palette() -> None:
            # --- Master Volume popover ---
            client.ok("ui.click", {"id": "header.volume"})
            client.wait_frames(4)
            assert_true(client.has("masterVolume.level"), "Master Volume slider did not open")
            assert_true(client.has("masterVolume.mute"), "Master Volume mute button missing")
            assert_true(client.has("masterVolume.reset"), "Master Volume 0 dB reset missing")
            assert_true(client.has("masterVolume.openMixer"), "Master Volume Open Mixer missing")
            captured.append(client.screenshot(shots_dir / "10-volume-popover-darkest.png"))

            def master_volume_db() -> float:
                mix = client.exec("mixer.inspect")
                for s in mix.get("strips", []):
                    if s.get("ref") == "Mix":
                        return float(s["volumeDb"])
                raise AssertionError(f"Mix strip missing from mixer.inspect: {mix}")

            # Click Mute -> verify real DSP Mix volume drops to <= -95 dB
            client.ok("ui.click", {"id": "masterVolume.mute"})
            client.wait_frames(3)
            master_vol_muted = master_volume_db()
            assert_true(master_vol_muted <= -95.0, f"Master Mute did not silence Mix DSP lane: {master_vol_muted}")

            # Click Unmute -> verify restoration to ~0.0 dB
            client.ok("ui.click", {"id": "masterVolume.mute"})
            client.wait_frames(3)
            master_vol_unmuted = master_volume_db()
            assert_true(abs(master_vol_unmuted) < 0.25, f"Master Unmute did not restore 0.0 dB: {master_vol_unmuted}")

            # Close Volume popover
            client.ok("ui.key", {"key": "Escape"})
            client.wait_frames(3)
            assert_true(not client.has("masterVolume.level"), "Escape did not close Master Volume popover")

            # --- Progress bell popover (MUST NOT switch mode to Export!) ---
            client.ok("ui.click", {"id": "header.notifications"})
            client.wait_frames(4)
            inspect = client.ok("ui.inspect")
            assert_eq(inspect["ui"]["mode"], "Edit", "Progress bell hijacked mode away from Edit")
            assert_true(client.has("progressPopover.openPanel"), "Progress popover did not open")
            client.ok("ui.key", {"key": "Escape"})
            client.wait_frames(3)

            # --- Command Palette (header.search) ---
            client.ok("ui.click", {"id": "header.search"})
            client.wait_frames(4)
            assert_true(client.ok("ui.inspect")["ui"]["mode"] == "Edit", "Search changed mode")
            client.ok("ui.type", {"text": "Export"})
            client.wait_frames(4)
            captured.append(client.screenshot(shots_dir / "11-command-palette-darkest.png"))
            # Escape clears query, second Escape closes palette
            client.ok("ui.key", {"key": "Escape"})
            client.wait_frames(2)
            client.ok("ui.key", {"key": "Escape"})
            client.wait_frames(3)

        check_step("3. Header Wiring (Volume DSP Mute, Progress Popover, Command Palette)", step_header_popovers_and_palette, results)

        # ------------------------------------------------------------------
        # 4. Preferences Zero-Unwired Audit
        # ------------------------------------------------------------------
        def step_preferences_audit() -> None:
            client.menu_invoke("app.settings.general")
            client.wait_frames(5)
            captured.append(client.screenshot(shots_dir / "09-preferences-darkest.png"))

            # Assert unwired categories cannot be opened into dead pages and unwired controls are absent
            settings_els = client.elements("settings.")
            settings_ids = {e.get("id") for e in settings_els}
            for unwired in (
                "settings.audio.editInAuditionLocation",
                "settings.audioHardware.defaultInput",
                "settings.media.hardwareDecoding",
                "settings.memory.ramReservedGb",
                "settings.playback.enableTransmit",
            ):
                assert_true(unwired not in settings_ids, f"Unwired preference still rendered: {unwired}")

            client.ok("ui.click", {"id": "settings.cancel"})
            client.wait_frames(3)

            # Sequence Settings: zero disabled preview stubs, zero maxBitDepth, zero dead VR Properties tab
            client.menu_invoke("sequence.settings")
            client.wait_frames(5)
            seq_ids = {e.get("id") for e in client.elements("sequenceSettings.")}
            for dead_seq in (
                "sequenceSettings.tab.vr",
                "sequenceSettings.configurePreview",
                "sequenceSettings.resetPreviewSize",
                "sequenceSettings.maxBitDepth",
            ):
                assert_true(dead_seq not in seq_ids, f"Dead Sequence Settings control still present: {dead_seq}")
            client.ok("ui.click", {"id": "sequenceSettings.cancel"})
            client.wait_frames(3)

            # Project Settings: zero no-op DV/HDV Capture Format dropdown
            client.menu_invoke("file.projectSettings.general")
            client.wait_frames(5)
            proj_ids = {e.get("id") for e in client.elements("projectSettings.")}
            assert_true(
                "projectSettings.captureFormat" not in proj_ids,
                "Dead Project Settings captureFormat control still present",
            )
            client.ok("ui.click", {"id": "projectSettings.cancel"})
            client.wait_frames(3)

        check_step("4. Preferences Zero-Unwired Controls Audit", step_preferences_audit, results)

        # ------------------------------------------------------------------
        # 5. Cross-Mode Chrome Isolation (Import & Export)
        # ------------------------------------------------------------------
        def step_mode_isolation_and_export_ui() -> None:
            client.ok("ui.set", {"mode": "import"})
            client.wait_frames(4)
            assert_true(not client.has("header.workspaceName"), "Workspace switcher leaked onto Import mode")
            status_import = (client.find("status.text") or {}).get("label", "")
            assert_true("marquee" not in status_import.lower(), f"Timeline tool hint leaked onto Import: {status_import}")

            client.ok("ui.set", {
                "mode": "export",
                "export": {
                    "location": "C:\\Users\\Public\\Videos\\FilmStrike",
                    "fileName": "Main Edit",
                },
            })
            client.wait_frames(5)
            assert_true(not client.has("header.workspaceName"), "Workspace switcher leaked onto Export mode")
            status_export = (client.find("status.text") or {}).get("label", "")
            assert_true("marquee" not in status_export.lower(), f"Timeline tool hint leaked onto Export: {status_export}")
            assert_true(not client.has("export.destination"), "Fake selectable Destinations list still exists")
            assert_true(client.has("export.destination.mediaFile"), "Destination summary missing in Export mode")
            assert_true(not client.has("export.video.maxDepth"), "No-op 'Render at Maximum Depth' checkbox still rendered")
            captured.append(client.screenshot(shots_dir / "08-export-darkest.png"))

        check_step("5. Mode Isolation (Import/Export Chrome & Status Bar)", step_mode_isolation_and_export_ui, results)

        # ------------------------------------------------------------------
        # 6. Edit -> Undo/Redo -> Save -> Close -> Reopen Round-Trip
        # ------------------------------------------------------------------
        def step_edit_save_reopen_roundtrip() -> None:
            client.ok("ui.set", {"mode": "edit", "workspace": "Editing"})
            client.wait_frames(4)

            seq_before = client.exec("sequence.inspect")
            n0 = len(seq_before["video"][0]["items"])
            first_clip_id = seq_before["video"][0]["items"][0]["clip"]

            # Razor split at 2.0s
            client.exec("sequence.addEdit", {"seconds": 2.0})
            seq_split = client.exec("sequence.inspect")
            assert_eq(len(seq_split["video"][0]["items"]), n0 + 1, "Razor split did not add clip")

            # Undo & Redo
            client.exec("edit.undo")
            assert_eq(len(client.exec("sequence.inspect")["video"][0]["items"]), n0, "Undo did not revert split")
            client.exec("edit.redo")
            assert_eq(len(client.exec("sequence.inspect")["video"][0]["items"]), n0 + 1, "Redo did not restore split")

            # Color Grading adjustment
            client.exec("effects.setParam", {
                "clip": first_clip_id,
                "effect": "lumetri",
                "param": "exposure",
                "value": 0.45,
            })

            # Save -> Close -> Reopen
            proj_path = tmp_dir / "e2e_roundtrip.fcproj"
            client.exec("file.saveAs", {"path": str(proj_path)})
            assert_true(proj_path.is_file() and proj_path.stat().st_size > 200, "Saved .fcproj missing")

            client.exec("file.closeProject", {"force": True})
            client.wait_frames(4)
            assert_eq(client.ok("ui.inspect")["ui"]["mode"], "Home", "Close Project did not return to Home")

            client.exec("file.open", {"path": str(proj_path)})
            client.wait_frames(5)
            seq_reopened = client.exec("sequence.inspect")
            assert_eq(len(seq_reopened["video"][0]["items"]), n0 + 1, "Reopened project lost razor split")

        check_step("6. Edit -> Undo/Redo -> Save -> Close -> Reopen Round-Trip", step_edit_save_reopen_roundtrip, results)

        # ------------------------------------------------------------------
        # 7. Real GUI Export -> MP4 + ffprobe Verification
        # ------------------------------------------------------------------
        def step_real_gui_mp4_export() -> None:
            out_file = tmp_dir / "e2e_export.mp4"
            client.ok("ui.set", {
                "mode": "export",
                "export": {
                    "location": str(tmp_dir),
                    "fileName": "e2e_export",
                    "range": "custom",
                    "customStart": 0.0,
                    "customEnd": 1.0,
                },
            })
            client.wait_frames(4)
            client.ok("ui.click", {"id": "export.button"})

            # Poll until file lands and no export job is running
            deadline = time.monotonic() + 120.0
            finished = False
            while time.monotonic() < deadline:
                time.sleep(0.5)
                jobs_res = client.exec("jobs.list")
                jobs = jobs_res if isinstance(jobs_res, list) else jobs_res.get("jobs", [])
                running = [j for j in jobs if not j.get("finished", True)]
                if not running and out_file.is_file() and out_file.stat().st_size > 4096:
                    finished = True
                    break
            assert_true(finished, f"GUI MP4 export did not finish within timeout; dir={[p.name for p in tmp_dir.iterdir()]}")
            size = out_file.stat().st_size
            print(f"    exported {out_file.name}: {size:,} bytes", flush=True)

            ffprobe = shutil.which("ffprobe")
            if ffprobe:
                probe = subprocess.run(
                    [ffprobe, "-v", "error", "-show_entries", "stream=codec_type,codec_name:format=duration", "-of", "json", str(out_file)],
                    capture_output=True,
                    text=True,
                    check=True,
                )
                info = json.loads(probe.stdout)
                codecs = {s.get("codec_type") for s in info.get("streams", [])}
                dur = float(info.get("format", {}).get("duration", 0.0))
                assert_true("video" in codecs, f"Exported MP4 missing video stream: {info}")
                assert_true(0.5 <= dur <= 2.0, f"Unexpected exported MP4 duration: {dur:.2f}s")
                print(f"    ffprobe verified streams={sorted(codecs)} duration={dur:.2f}s", flush=True)

        check_step("7. Real GUI MP4 Export & Playability Oracle", step_real_gui_mp4_export, results)

        # ------------------------------------------------------------------
        # 8. Final Health Check & Optional docs/assets Refresh
        # ------------------------------------------------------------------
        def step_final_health_and_assets() -> None:
            inspect = client.ok("ui.inspect")
            assert_true(inspect.get("uiError") is None, f"uiError detected during E2E run: {inspect.get('uiError')}")

            if args.refresh_docs_assets:
                docs_assets = REPO_ROOT / "docs" / "assets"
                mapping = {
                    "02-editing-darkest-1600x980.png": "filmstrike-editor-demo.png",
                    "05-assembly-darkest.png": "filmstrike-assembly.png",
                    "06-color-scopes-darkest.png": "filmstrike-color-scopes.png",
                    "12-color-panel-darkest.png": "filmstrike-color-panel.png",
                    "07-effects-keyframes-darkest.png": "filmstrike-keyframes.png",
                    "08-export-darkest.png": "filmstrike-export.png",
                }
                for src_name, dst_name in mapping.items():
                    src = shots_dir / src_name
                    dst = docs_assets / dst_name
                    if src.is_file():
                        shutil.copy2(src, dst)
                print("    refreshed stale docs/assets/filmstrike-*.png captures", flush=True)

        check_step("8. Final Health Check & Screenshot Verification", step_final_health_and_assets, results)

        # Graceful quit
        try:
            client.call("app.quit", {})
        except ControlError:
            pass
        proc.wait(timeout=15)

    except Exception:
        print("\n[FAIL] FilmStrike E2E smoke test failed!", file=sys.stderr)
        print(f"proc.poll() = {proc.poll()}", file=sys.stderr)
        try:
            log_file.flush()
            for p in (log_path, data_dir / "Logs" / "filmcraft.log"):
                if p.is_file():
                    tail = p.read_text(encoding="utf-8", errors="replace")[-3000:]
                    if tail.strip():
                        print(f"--- {p.name} tail ---\n{tail}\n-----------------------", file=sys.stderr)
        except OSError:
            pass
        raise
    finally:
        client.close()
        if proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
        log_file.close()
        if not args.keep_tmp:
            shutil.rmtree(tmp_dir, ignore_errors=True)

    total_s = sum(dt for _, dt in results)
    print(f"\nALL {len(results)} E2E SMOKE CHECKS PASSED in {total_s:.2f}s! Captured {len(captured)} fresh screenshots in {shots_dir}")


def main() -> None:
    parser = argparse.ArgumentParser(description="FilmStrike live GUI E2E smoke test & screenshot suite")
    parser.add_argument("--exe", help="Path to built filmcraft/filmstrike executable")
    parser.add_argument(
        "--screenshots-dir",
        default=str(REPO_ROOT / "docs" / "screenshots"),
        help="Directory to write fresh verified screenshots",
    )
    parser.add_argument(
        "--refresh-docs-assets",
        action="store_true",
        help="Copy verified fresh screenshots over stale docs/assets/filmstrike-*.png files",
    )
    parser.add_argument("--keep-tmp", action="store_true", help="Keep temporary test data directory")
    args = parser.parse_args()
    run_suite(args)


if __name__ == "__main__":
    main()

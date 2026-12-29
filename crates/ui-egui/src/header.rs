//! The header bar: Home and Import / Edit / Export on the left, the document title centred, the
//! Edit workspace switcher (only in Edit mode) and quick actions (Appearance, Quick Export,
//! Progress popover, Command Palette, Master Volume popover, Full Screen) on the right.
//!
//! On desktop platforms without a native top menu bar, `AppShell` places the menu bar on its own
//! slim row directly beneath this title bar so controls never crowd onto one cramped strip.

use std::cell::RefCell;

use craft::behavior::overlay::{Align, Side};
use craft::behavior::{DisplayOrder, EditEvent, IconId, ItemSource, Selection, SelectionChange};
use craft::menu::{LayoutOptions, Target as MenuTarget};
use craft::timeline::ui::{RenderItemId, RenderQueueEvent, RenderQueueList, RenderQueueStyle};
use craft::ui::buttons::{Button, IconButton};
use craft::ui::contract::overlay::{Anchor, Dismiss, FloatPlace, Outside, OverlayFit, Place, ViewportShare};
use craft::ui::contract::{
    Bind, BodyCx, CollectionEvent, Gap, LeastWidth, Overlay, PopupKind, Props as _, RowAlign, Show as _, ShowCollection as _, ShowContainer as _, Sizing,
    clicked,
};
use craft::ui::display::{Shade, Text};
use craft::ui::form::{FieldDecimals, SliderField};
use craft::ui::layout_components::{Row, Stack};
use craft::ui::list::{List, ListRow};
use craft::ui::menu::search::{HelpEntry, SearchIndex, SearchWords, Synonyms, rank};
use craft::ui::patterns::dock::{SwitcherActions, SwitcherKind, WorkspaceSwitcher};
use craft::ui::patterns::panels::CommandPalette;
use craft::ui::popover::Popover;
use craft::ui::primitives::IconSpec;
use craft::ui::runtime::commands::{self, CommandRef, FireSource};
use craft::ui::runtime::env::{Env, with_env};
use craft::ui::runtime::words::CommonWords;
use craft::ui::shell::{Title, TitleBar, TitleCentre};
use craft::ui::style::{GlyphRole, ModalBackdrop, TypeRole, Variant};
use craft::ui::tabs::{Tab, TabKind, TabStrip, TextTabLook};
use craft::ui::text::TextField;
use filmcraft_project::mixer::{FADER_MAX_DB, FADER_MIN_DB, LANE_VOLUME, MASTER_STRIP};
use serde_json::json;

use crate::FilmcraftApp;
use crate::dock::PanelKind;
use crate::state::Mode;

/// The modes in tab order; a tab's key is its index here. Home is the house before them.
const MODES: [Mode; 3] = [Mode::Import, Mode::Edit, Mode::Export];

/// The mode tabs' source: every mode, in order, keyed by its place in [`MODES`]. With no project open the tabs show,
/// disabled: each page is an open project's.
struct ModeTabs {
    project_open: bool,
}

impl DisplayOrder<usize> for ModeTabs {
    fn len(&self) -> usize {
        MODES.len()
    }

    fn key(&self, at: usize) -> usize {
        at
    }

    fn enabled(&self, _: usize) -> bool {
        self.project_open
    }
}

impl ItemSource<usize> for ModeTabs {}

/// The workspace commands of the switcher's list, after the workspaces themselves. The ids are the
/// automation keys' tails as well (`header.workspaces.<action>`).
const WORKSPACE_ACTIONS: [&str; 4] = ["reset", "saveChanges", "saveAs", "edit"];

/// The mode a tab names, as its automation key's tail.
fn mode_key(mode: Mode) -> &'static str {
    match mode {
        Mode::Home => "home",
        Mode::Import => "import",
        Mode::Edit => "edit",
        Mode::Export => "export",
    }
}

/// Draws the header in the title slot: Home and the mode tabs at the start, the document title in
/// the gap, then the Edit workspace switcher (only in Edit mode) and the quick actions at the end.
pub fn show(app: &mut FilmcraftApp, ui: &mut egui::Ui, _cx: &mut BodyCx<'_>) {
    let title = Title::new(app.document_title());
    let project_open = app.project_open();
    let home = app.ui.mode == Mode::Home;
    let in_edit = app.ui.mode == Mode::Edit && project_open;
    let app = RefCell::new(app);
    let bar = TitleBar::new().title_when_native().title_centre(TitleCentre::Gap).popups_below().show_titled(
        ui,
        title,
        |ui, _| {
            let mut guard = app.borrow_mut();
            let app: &mut FilmcraftApp = &mut guard;
            let house = IconButton::new(IconId::new("home"))
                .label(tl!("Home").to_string())
                .tooltip(tl!("Home").to_string())
                .selected(home)
                .glyphs(GlyphRole::Header)
                .automation_key("header.home")
                .show(ui);
            if clicked(&house) {
                app.ui.mode = Mode::Home;
            }
            let current = MODES.iter().position(|mode| *mode == app.ui.mode);
            let mut strip = TabStrip::new(tl!("Mode").to_string()).kind(TabKind::Text).large().sizing(Sizing::Content);
            if let Some(current) = current {
                strip = strip.shown(current);
            }
            let tabs = with_env(
                ui,
                |overrides| {
                    overrides.values.set(TextTabLook::Faint);
                },
                |ui| {
                    strip.show_items(ui, &ModeTabs { project_open }, &mut |at, _| {
                        let mode = MODES[*at];
                        let label = match mode {
                            Mode::Home => tl!("Home"),
                            Mode::Import => tl!("Import"),
                            Mode::Edit => tl!("Edit"),
                            Mode::Export => tl!("Export"),
                        };
                        let tab = Tab::new(label.to_string()).text_role(TypeRole::BodyLarge).automation_key(format!("header.mode.{}", mode_key(mode)));
                        if project_open { tab } else { tab.enabled(false).tooltip(needs_project(label)) }
                    })
                },
            );
            for event in tabs.response.events {
                if let CollectionEvent::Selection { change: SelectionChange::Set(keys), .. } = event
                    && project_open
                    && let Some(at) = keys.into_iter().last()
                {
                    app.set_mode(MODES[at.min(MODES.len() - 1)]);
                }
            }
        },
        |ui, _| {
            let mut guard = app.borrow_mut();
            let app: &mut FilmcraftApp = &mut guard;
            let ctx = ui.ctx().clone();
            if in_edit {
                let rows: Vec<CommandRef> = WORKSPACE_ACTIONS.iter().map(|action| CommandRef::new(format!("window.workspace.{action}"))).collect();
                let switched = WorkspaceSwitcher::new(&app.workspaces)
                    .kind(SwitcherKind::CapsMark)
                    .actions(SwitcherActions::Inline)
                    .commands(rows)
                    .automation_keys("header.workspaceName", "header.workspaces")
                    .show(ui)
                    .switched;
                if let Some(name) = switched {
                    app.set_workspace(&name);
                }
            }
            let (icon, mode) = match app.theme.shown().mode {
                Some(craft::theme::ModeChoice::System) => ("monitor", tl!("Sync with system")),
                Some(craft::theme::ModeChoice::Light) => ("sun", tl!("Light")),
                _ => ("moon", tl!("Dark")),
            };
            let tip = format!("{}: {mode}", tl!("Appearance Mode"));
            let appearance =
                IconButton::new(IconId::new(icon)).label(tip.clone()).tooltip(tip).glyphs(GlyphRole::Header).automation_key("header.appearance").show(ui);
            let _ =
                craft::ui::menu::Menu::context(tl!("Appearance Mode"), &appearance).show(ui, |ui, _| crate::panels::settings::appearance_context_menu(app, ui));
            if clicked(&appearance) {
                crate::panels::settings::cycle_appearance(app, &ctx);
            }
            quick_actions(app, ui, project_open);
            let full = IconButton::new(IconId::new("maximize_2"))
                .label(tl!("Full screen").to_string())
                .tooltip(tl!("Full screen").to_string())
                .glyphs(GlyphRole::Header)
                .automation_key("header.fullscreen")
                .show(ui);
            if clicked(&full) {
                let fullscreen = ctx.input(|i| i.viewport().fullscreen.unwrap_or(false));
                ctx.send_viewport_cmd(egui::ViewportCommand::Fullscreen(!fullscreen));
            }
        },
    );
    if bar.close_requested {
        ui.ctx().send_viewport_cmd(egui::ViewportCommand::Close);
    }
}

/// The tooltip of a control that acts on a project while none is open.
fn needs_project(name: &str) -> String {
    tlf!("{name}: open or create a project first", name = name)
}

/// Quick actions: Quick Export, Progress popover, Command Palette, and Master Volume popover.
fn quick_actions(app: &mut FilmcraftApp, ui: &mut egui::Ui, project_open: bool) {
    let tip = |name: &str| if project_open { name.to_string() } else { needs_project(name) };
    let quick_open = app.ui.export.quick_open && project_open;
    let quick = IconButton::new(IconId::new("export"))
        .label(tl!("Quick Export").to_string())
        .tooltip(tip(tl!("Quick Export")))
        .enabled(project_open)
        .popup(PopupKind::Dialog)
        .expanded(quick_open)
        .selected(quick_open)
        .glyphs(GlyphRole::Header)
        .automation_key("header.quickExport")
        .show(ui);
    if project_open {
        crate::panels::export_mode::quick_export(app, ui, &quick);
    }
    if project_open || app.background_job_running() {
        progress_button(app, ui, project_open);
    }
    let palette_tip = if cfg!(target_os = "macos") { tl!("Command Palette (Cmd+Shift+P)") } else { tl!("Command Palette (Ctrl+Shift+P)") };
    let palette_open = app.ui.command_palette_open;
    let search = IconButton::new(IconId::new("search"))
        .label(tl!("Command Palette").to_string())
        .tooltip(palette_tip.to_string())
        .popup(PopupKind::Dialog)
        .expanded(palette_open)
        .selected(palette_open)
        .glyphs(GlyphRole::Header)
        .automation_key("header.search")
        .show(ui);
    if clicked(&search) {
        app.ui.command_palette_open = !app.ui.command_palette_open;
    }
    let has_seq = project_open && app.session.active_sequence().is_some();
    let vol_open = app.ui.volume_popover_open && has_seq;
    let vol_tip = if has_seq {
        tl!("Master Volume").to_string()
    } else if project_open {
        tl!("Master Volume: open a sequence first").to_string()
    } else {
        needs_project(tl!("Master Volume"))
    };
    let volume = IconButton::new(IconId::new("volume"))
        .label(tl!("Master Volume").to_string())
        .tooltip(vol_tip)
        .enabled(has_seq)
        .popup(PopupKind::Dialog)
        .expanded(vol_open)
        .selected(vol_open)
        .glyphs(GlyphRole::Header)
        .automation_key("header.volume")
        .show(ui);
    if has_seq {
        master_volume_popover(app, ui, &volume);
    } else {
        app.ui.volume_popover_open = false;
    }
}

/// Progress bell popover: inspects background jobs and lets the user cancel them or jump to
/// Progress / Export without hijacking the active mode on click.
fn progress_button(app: &mut FilmcraftApp, ui: &mut egui::Ui, project_open: bool) {
    let open = app.ui.progress_popover_open;
    let progress = IconButton::new(IconId::new("bell"))
        .label(tl!("Progress").to_string())
        .tooltip(tl!("Background Jobs & Progress").to_string())
        .popup(PopupKind::Dialog)
        .expanded(open)
        .selected(open)
        .glyphs(GlyphRole::Header)
        .automation_key("header.notifications")
        .show(ui);
    if clicked(&progress) {
        app.ui.progress_popover_open = !app.ui.progress_popover_open;
    }
    if !app.ui.progress_popover_open {
        return;
    }
    let views = crate::jobs::job_views(app);
    let items = crate::jobs::render_items(&views);
    let mut selection = Selection::default();
    let mut cancel_ids: Vec<u64> = Vec::new();
    let mut open_panel = false;
    let mut open_export = false;
    let mut finished = app.ui.panels.progress.show_finished;
    let popover = Popover::new(tl!("Background Jobs"), Bind::bound(&mut app.ui.progress_popover_open))
        .automation_key("progressPopover")
        .opened_by(&progress)
        .overlay(|overlay| overlay.place(Place::anchored(Anchor::Response, Side::Below, Align::End)))
        .least_width(LeastWidth::Popover)
        .max_width(LeastWidth::Popover);
    let _ = popover.show(ui, |ui, _| {
        Stack::new().fill_width().gap(Gap::Section).show(ui, |ui, _| {
            Text::new(tl!("Background Jobs")).role(TypeRole::Title).show(ui);
            if items.is_empty() {
                Text::new(tl!("No active or recent background jobs.")).shade(Shade::Muted).automation_key("progressPopover.empty").show(ui);
            } else {
                let out = RenderQueueList::new(tl!("Background Jobs"), &items, Bind::bound(&mut selection))
                    .style(RenderQueueStyle::Jobs)
                    .show_finished(Bind::bound(&mut finished))
                    .automation_key("progressPopover.jobs")
                    .show(ui);
                for event in out.events {
                    if let RenderQueueEvent::Cancel(id) = event
                        && let Some(job) = views.iter().find(|job| RenderItemId::new(job.id) == id)
                    {
                        cancel_ids.push(job.id);
                    }
                }
            }
            Row::new().fill_width().align(RowAlign::SpaceBetween).gap(Gap::Tight).show(ui, |ui, _| {
                if Button::new(tl!("Progress Panel")).variant(Variant::SECONDARY).automation_key("progressPopover.openPanel").show(ui).clicked() {
                    open_panel = true;
                }
                if project_open && Button::new(tl!("Export Queue")).variant(Variant::GHOST).automation_key("progressPopover.openExport").show(ui).clicked() {
                    open_export = true;
                }
            });
        });
    });
    app.ui.panels.progress.show_finished = finished;
    for id in cancel_ids {
        if let Err(err) = app.session.execute("jobs.cancel", json!({"job": id})) {
            app.ui.status = err.to_string();
        }
    }
    if open_panel {
        app.ui.progress_popover_open = false;
        if project_open {
            app.set_mode(Mode::Edit);
        }
        app.show_panel(PanelKind::Progress);
    } else if open_export {
        app.ui.progress_popover_open = false;
        app.set_mode(Mode::Export);
    }
}

/// Live Master Output volume popover backed by the sequence's `Mix` strip `LANE_VOLUME`.
///
/// `Kind::Master` in `filmcraft-render` governs silence strictly through `LANE_VOLUME` (`FADER_MIN_DB`),
/// so Mute toggles `LANE_VOLUME` between `-96.0 dB` and the saved pre-mute level (`volume_pre_mute_db`).
fn master_volume_popover(app: &mut FilmcraftApp, ui: &mut egui::Ui, opener: &egui::Response) {
    if clicked(opener) {
        app.ui.volume_popover_open = !app.ui.volume_popover_open;
    }
    if !app.ui.volume_popover_open {
        return;
    }
    let now = app.session.playhead();
    let Some(vol) = app.session.active_sequence().map(|seq| {
        let master = seq.master_strip();
        app.session.previews.live.get(MASTER_STRIP, LANE_VOLUME).map(|o| o.value).unwrap_or_else(|| master.lane_value(LANE_VOLUME, now))
    }) else {
        app.ui.volume_popover_open = false;
        return;
    };
    let muted = vol <= FADER_MIN_DB + 0.05;
    let readout = if muted { tl!("Muted").to_string() } else { format!("{vol:+.1} dB") };
    let mut slider_events: Vec<EditEvent<f64>> = Vec::new();
    let mut toggle_mute = false;
    let mut reset_unity = false;
    let mut open_mixer = false;
    let popover = Popover::new(tl!("Master Volume"), Bind::bound(&mut app.ui.volume_popover_open))
        .automation_key("masterVolume")
        .opened_by(opener)
        .overlay(|overlay| overlay.place(Place::anchored(Anchor::Response, Side::Below, Align::End)))
        .least_width(LeastWidth::Popover)
        .max_width(LeastWidth::Popover);
    let _ = popover.show(ui, |ui, _| {
        Stack::new().fill_width().gap(Gap::Section).show(ui, |ui, _| {
            Row::new().fill_width().align(RowAlign::SpaceBetween).show(ui, |ui, _| {
                Text::new(tl!("Master Output")).role(TypeRole::Title).show(ui);
                Text::new(readout.clone()).shade(Shade::Muted).automation_key("masterVolume.readout").show(ui);
            });
            let out = SliderField::new(tl!("Level"), Bind::given(vol).reset(0.0), FADER_MIN_DB..=FADER_MAX_DB)
                .scale(crate::panels::mixer::FADER_SCALE)
                .step(0.5)
                .field_decimals(FieldDecimals::Fixed(1))
                .unit(tl!("dB").to_string())
                .sizing(Sizing::FillWidth)
                .automation_key("masterVolume.level")
                .show(ui);
            slider_events.extend(out.events.iter().cloned());
            Row::new().fill_width().align(RowAlign::SpaceBetween).gap(Gap::Tight).show(ui, |ui, _| {
                let mute_label = if muted { tl!("Unmute") } else { tl!("Mute") };
                let mute_variant = if muted { Variant::PRIMARY } else { Variant::SECONDARY };
                if Button::new(mute_label).variant(mute_variant).automation_key("masterVolume.mute").show(ui).clicked() {
                    toggle_mute = true;
                }
                if Button::new(tl!("0 dB")).variant(Variant::SECONDARY).automation_key("masterVolume.reset").show(ui).clicked() {
                    reset_unity = true;
                }
                if Button::new(tl!("Open Mixer")).variant(Variant::GHOST).automation_key("masterVolume.openMixer").show(ui).clicked() {
                    open_mixer = true;
                }
            });
        });
    });
    for event in &slider_events {
        if matches!(event, EditEvent::Begin { .. }) {
            crate::value_edit::track(app, event);
        }
        let cmd = match event {
            EditEvent::Begin { .. } => Some(("mixer.touch", json!({"strip": MASTER_STRIP.0, "lane": LANE_VOLUME, "value": vol, "time": now.0}))),
            EditEvent::Update { value, .. } => Some(("mixer.touch", json!({"strip": MASTER_STRIP.0, "lane": LANE_VOLUME, "value": value, "time": now.0}))),
            EditEvent::Commit { .. } => Some(("mixer.release", json!({"strip": MASTER_STRIP.0, "lane": LANE_VOLUME, "time": now.0}))),
            EditEvent::Cancel { .. } => Some(("mixer.release", json!({"strip": MASTER_STRIP.0, "lane": LANE_VOLUME, "time": now.0, "cancel": true}))),
            EditEvent::Set { after, .. } => Some(("mixer.setValue", json!({"strip": MASTER_STRIP.0, "lane": LANE_VOLUME, "value": after}))),
            _ => None,
        };
        if let Some((name, params)) = cmd
            && let Err(err) = app.session.execute(name, params)
        {
            app.ui.status = err.to_string();
        }
        if !matches!(event, EditEvent::Begin { .. }) {
            crate::value_edit::track(app, event);
        }
    }
    if toggle_mute {
        let target = if muted {
            app.ui.volume_pre_mute_db.take().unwrap_or(0.0).clamp(FADER_MIN_DB + 1.0, FADER_MAX_DB)
        } else {
            app.ui.volume_pre_mute_db = Some(vol);
            FADER_MIN_DB
        };
        if let Err(err) = app.session.execute("mixer.setValue", json!({"strip": MASTER_STRIP.0, "lane": LANE_VOLUME, "value": target})) {
            app.ui.status = err.to_string();
        }
    } else if reset_unity {
        app.ui.volume_pre_mute_db = None;
        if let Err(err) = app.session.execute("mixer.setValue", json!({"strip": MASTER_STRIP.0, "lane": LANE_VOLUME, "value": 0.0})) {
            app.ui.status = err.to_string();
        }
    } else if open_mixer {
        app.ui.volume_popover_open = false;
        app.set_mode(Mode::Edit);
        app.show_panel(PanelKind::AudioTrackMixer);
    }
}

struct PaletteCache {
    source: u64,
    count: u64,
    language: String,
    entries: Vec<HelpEntry>,
    index: SearchIndex,
}

thread_local! {
    static PALETTE_CACHE: RefCell<Option<PaletteCache>> = const { RefCell::new(None) };
}

struct PaletteRows<'a> {
    keys: &'a [usize],
    labels: &'a [String],
    enabled: &'a [bool],
}

impl DisplayOrder<usize> for PaletteRows<'_> {
    fn len(&self) -> usize {
        self.keys.len()
    }

    fn key(&self, at: usize) -> usize {
        self.keys[at]
    }

    fn enabled(&self, at: usize) -> bool {
        self.enabled[at]
    }

    fn text(&self, at: usize) -> Option<std::borrow::Cow<'_, str>> {
        Some(std::borrow::Cow::Borrowed(self.labels[at].as_str()))
    }
}

impl ItemSource<usize> for PaletteRows<'_> {}

/// Shows the global Command Palette modal while `app.ui.command_palette_open` is true.
///
/// Renders cleanly without floating callout popovers over the top menu bar, and separates menu
/// paths cleanly from right-aligned keyboard shortcuts.
pub fn show_command_palette(app: &mut FilmcraftApp, ui: &mut egui::Ui) {
    if !app.ui.command_palette_open {
        return;
    }
    let rev = app.menu_bar.revision();
    let lang = app.ui.language.clone();
    let ctx = ui.ctx().clone();
    let env = Env::of(ui);
    let view = env.view();
    let os = view.shell().os;
    let kb_layout = view.keyboard_layout();
    let path_sep = view.words::<CommonWords>().path_separator.as_str().to_owned();
    let list_id = ui.scope_id().with("filmstrike-command-palette-rows");
    let mut picked: Option<CommandRef> = None;

    PALETTE_CACHE.with(|slot| {
        let mut cache = slot.borrow_mut();
        let stale = cache.as_ref().is_none_or(|c| c.source != rev.source || c.count != rev.count || c.language != lang);
        if stale {
            let entries = app.menu_bar.help_entries(MenuTarget::current(), &LayoutOptions::new("FilmStrike"));
            let index = SearchIndex::new(&view, &entries, &Synonyms::of(&view.words::<SearchWords>()));
            *cache = Some(PaletteCache { source: rev.source, count: rev.count, language: lang, entries, index });
        }
        let Some(c) = cache.as_ref() else { return };
        let mut open = app.ui.command_palette_open;
        let query_before = app.ui.command_palette_state.query.clone();
        let shared_state = RefCell::new(app.ui.command_palette_state.clone());

        with_env(
            ui,
            |overrides| {
                overrides.values.set(ModalBackdrop::Shade(96));
            },
            |ui| {
                let share = ViewportShare::new(0.56, 0.68);
                let _ = Popover::new(tl!("Command Palette"), Bind::bound(&mut open))
                    .collection_body()
                    .least_width(LeastWidth::Palette)
                    .overlay(move |_| {
                        let mut overlay = Overlay::modal()
                            .dismiss(Dismiss::new().outside(Outside::Close))
                            .place(Place::Float(FloatPlace::top_centered((1.0 - share.y) / 2.0)));
                        overlay.fit = OverlayFit::ContentCapped(share);
                        overlay
                    })
                    .show(ui, |ui, cx| {
                        let status_text = RefCell::new(String::new());
                        Stack::new()
                            .fill_width()
                            .least_width(LeastWidth::Palette)
                            .header(|ui, _| {
                                let mut st = shared_state.borrow_mut();
                                TextField::search(tl!("Search commands"), Bind::bound(&mut st.query))
                                    .placeholder(tl!("Search commands, workspaces, panels…"))
                                    .drives(list_id)
                                    .sizing(Sizing::FillWidth)
                                    .automation_key("commandPalette.search")
                                    .show(ui);
                                if st.query != query_before {
                                    st.selected = None;
                                }
                            })
                            .footer(|ui, _| {
                                let line = status_text.borrow();
                                if !line.is_empty() {
                                    Text::new(line.clone()).role(TypeRole::Caption).shade(Shade::Muted).show(ui);
                                }
                            })
                            .show(ui, |ui, _| {
                                let query = shared_state.borrow().query.trim().to_owned();
                                let recent_idx: Vec<usize> = app
                                    .ui
                                    .command_palette_recents
                                    .iter()
                                    .filter_map(|cmd| c.entries.iter().position(|e| e.command() == cmd))
                                    .take(8)
                                    .collect();
                                let raw_candidates: Vec<usize> = if !query.is_empty() {
                                    rank(&c.index, &query, &recent_idx, &|_| 0)
                                } else if !recent_idx.is_empty() {
                                    recent_idx
                                } else {
                                    (0..c.entries.len()).collect()
                                };
                                let mut seen: Vec<&CommandRef> = Vec::new();
                                let mut keys: Vec<usize> = raw_candidates
                                    .into_iter()
                                    .filter(|at| {
                                        let cmd = c.entries[*at].command();
                                        if seen.contains(&cmd) {
                                            false
                                        } else {
                                            seen.push(cmd);
                                            true
                                        }
                                    })
                                    .collect();
                                let total = keys.len();
                                keys.truncate(if query.is_empty() { 12 } else { 50 });

                                let mut labels = Vec::with_capacity(keys.len());
                                let mut paths = Vec::with_capacity(keys.len());
                                let mut chords = Vec::with_capacity(keys.len());
                                let mut enabled = Vec::with_capacity(keys.len());
                                let mut icons = Vec::with_capacity(keys.len());
                                let mut hints = Vec::with_capacity(keys.len());
                                for &at in &keys {
                                    let entry = &c.entries[at];
                                    let resolved = commands::resolve_beneath(&ctx, entry.command().clone());
                                    let path = match entry.home() {
                                        Some(home) => view.resolve(home).as_str().to_owned(),
                                        None => entry.path().iter().map(|p| view.resolve(p).as_str().to_owned()).collect::<Vec<_>>().join(&path_sep),
                                    };
                                    let icon = entry.icon().cloned().or_else(|| match resolved.icon.as_ref()? {
                                        std::borrow::Cow::Borrowed(name) => Some(IconSpec::svg(IconId::new(name))),
                                        std::borrow::Cow::Owned(_) => None,
                                    });
                                    labels.push(view.resolve(entry.label()).as_str().to_owned());
                                    paths.push((!path.is_empty()).then_some(path));
                                    chords.push(resolved.chord.as_ref().map(|ch| ch.display_for(os, kb_layout)));
                                    enabled.push(resolved.enabled);
                                    icons.push(icon);
                                    hints.push(resolved.hint.as_ref().map(|h| h.to_string()));
                                }

                                let mut selection = Selection::default();
                                selection.lead = if keys.is_empty() {
                                    None
                                } else {
                                    let idx = shared_state.borrow().selected.unwrap_or(0).min(keys.len().saturating_sub(1));
                                    Some(keys[idx])
                                };
                                let mut lead = selection.lead;
                                let stamp = {
                                    use std::hash::{Hash as _, Hasher as _};
                                    let mut h = std::collections::hash_map::DefaultHasher::new();
                                    query.hash(&mut h);
                                    h.finish()
                                };
                                let source = PaletteRows { keys: &keys, labels: &labels, enabled: &enabled };
                                let events = List::options(tl!("Commands"))
                                    .id(list_id)
                                    .arrows_wrap(true)
                                    .selection(Bind::bound(&mut selection))
                                    .keyboard_lead(Bind::bound(&mut lead))
                                    .rows_stamp(stamp)
                                    .empty(tl!("No matching commands"))
                                    .sizing(Sizing::Fill)
                                    .show_items(ui, &source, &mut |key, _| {
                                        let pos = keys.iter().position(|k| k == key).unwrap_or(0);
                                        let mut row = ListRow::new(labels[pos].clone()).option().command_row().enabled(enabled[pos]);
                                        if let Some(icon) = &icons[pos] {
                                            row = row.icon(icon.clone());
                                        }
                                        match (&paths[pos], &chords[pos]) {
                                            (Some(path), Some(chord)) => {
                                                row = row.trailing(chord.clone()).optional(format!("{path}   ·"));
                                            }
                                            (None, Some(chord)) => {
                                                row = row.trailing(chord.clone());
                                            }
                                            (Some(path), None) => {
                                                row = row.optional(path.clone());
                                            }
                                            (None, None) => {}
                                        }
                                        row
                                    })
                                    .events;
                                selection.lead = lead;
                                for event in events {
                                    match event {
                                        CollectionEvent::LeadMoved { key, .. } => selection.lead = Some(key),
                                        CollectionEvent::Activate(at) => {
                                            if let Some(entry) = c.entries.get(at) {
                                                picked = Some(entry.command().clone());
                                                cx.request_close();
                                            }
                                        }
                                        _ => {}
                                    }
                                }
                                let next_sel = selection.lead.and_then(|k| keys.iter().position(|item| *item == k));
                                shared_state.borrow_mut().selected = next_sel;
                                let active_pos = next_sel.unwrap_or(0);
                                let line = if let Some(hint) =
                                    hints.get(active_pos).and_then(|h| h.as_ref()).filter(|_| !enabled.get(active_pos).copied().unwrap_or(true))
                                {
                                    hint.clone()
                                } else if query.is_empty() {
                                    tl!("Type to search commands · Enter to run · Esc to close").to_string()
                                } else if total == 0 {
                                    tl!("No matching commands").to_string()
                                } else if keys.len() < total {
                                    tlf!("Showing {shown} of {total} results", shown = keys.len(), total = total)
                                } else if total == 1 {
                                    tl!("1 result").to_string()
                                } else {
                                    tlf!("{total} results", total = total)
                                };
                                *status_text.borrow_mut() = line;
                            });
                    });
            },
        );
        app.ui.command_palette_state = shared_state.into_inner();
        app.ui.command_palette_open = open;
    });

    if let Some(cmd) = picked {
        app.ui.command_palette_open = false;
        commands::fire_beneath(&ctx, cmd.clone(), FireSource::Palette);
        CommandPalette::remember(&mut app.ui.command_palette_recents, cmd);
    }
}

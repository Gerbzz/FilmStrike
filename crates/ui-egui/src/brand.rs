//! FilmStrike branding, drawn in code so the editor does not use ArtCraft trademarks.

use craft::ui::patterns::form_dialogs::AboutImage;

/// Minimal geometric FilmStrike mark for light interfaces (no external font or ArtCraft trademark).
pub const WORDMARK_SVG_LIGHT: &[u8] = br##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 20" width="112" height="20">
  <rect x="1" y="2" width="16" height="16" rx="3" fill="none" stroke="#1f232c" stroke-width="1.8"/>
  <rect x="4" y="5" width="3" height="2.5" rx="0.5" fill="#1f232c"/>
  <rect x="4" y="12.5" width="3" height="2.5" rx="0.5" fill="#1f232c"/>
  <rect x="11" y="5" width="3" height="2.5" rx="0.5" fill="#1f232c"/>
  <rect x="11" y="12.5" width="3" height="2.5" rx="0.5" fill="#1f232c"/>
  <path d="M24 15V5h7v2h-4.6v2.2h4v1.9h-4V15H24zm9.6 0V5H35v10h-2.4zm5.2 0V5h2.4v8h4.5v2h-6.9zm9.2 0V5h2.4l2.7 5.5L55.8 5h2.4v10h-2.3V8.7L53.8 13h-1.4l-2.1-4.3V15H48zm13.4 0.2c-1.8 0-3.2-0.7-4-2l1.8-1.3c0.5 0.8 1.2 1.2 2.2 1.2 1 0 1.6-0.4 1.6-1 0-0.6-0.4-0.9-1.7-1.2l-0.9-0.2c-2-0.4-3-1.3-3-2.9 0-1.8 1.5-3 3.7-3 1.6 0 2.9 0.6 3.7 1.7l-1.8 1.3c-0.5-0.6-1.1-0.9-1.9-0.9-0.8 0-1.4 0.4-1.4 0.9 0 0.6 0.4 0.8 1.6 1.1l1 0.2c2.1 0.4 3.1 1.4 3.1 3 0 1.9-1.6 3.1-4 3.1zm8.4-0.2V7h-3V5h8.4v2h-3v8h-2.4zm7.4 0V5h4.2c2.2 0 3.5 1.2 3.5 3.1 0 1.4-0.7 2.4-2 2.8l2.2 4.1h-2.6l-1.9-3.7h-1V15h-2.4zm2.4-5.6h1.6c0.9 0 1.4-0.5 1.4-1.3s-0.5-1.2-1.4-1.2h-1.6v2.5zm7.8 5.6V5h2.4v10h-2.4zm5.2 0V5H95v4.3L98.6 5h2.8l-3.9 4.7 4.2 5.3h-2.9l-3-3.9-0.8 0.9V15h-2.4zm10.4 0V5h6.8v2h-4.4v2h3.9v1.9h-3.9V13h4.5v2H103z" fill="#1f232c"/>
</svg>"##;

/// Minimal geometric FilmStrike mark for dark interfaces (no external font or ArtCraft trademark).
pub const WORDMARK_SVG_DARK: &[u8] = br##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 20" width="112" height="20">
  <rect x="1" y="2" width="16" height="16" rx="3" fill="none" stroke="#eef0f5" stroke-width="1.8"/>
  <rect x="4" y="5" width="3" height="2.5" rx="0.5" fill="#eef0f5"/>
  <rect x="4" y="12.5" width="3" height="2.5" rx="0.5" fill="#eef0f5"/>
  <rect x="11" y="5" width="3" height="2.5" rx="0.5" fill="#eef0f5"/>
  <rect x="11" y="12.5" width="3" height="2.5" rx="0.5" fill="#eef0f5"/>
  <path d="M24 15V5h7v2h-4.6v2.2h4v1.9h-4V15H24zm9.6 0V5H35v10h-2.4zm5.2 0V5h2.4v8h4.5v2h-6.9zm9.2 0V5h2.4l2.7 5.5L55.8 5h2.4v10h-2.3V8.7L53.8 13h-1.4l-2.1-4.3V15H48zm13.4 0.2c-1.8 0-3.2-0.7-4-2l1.8-1.3c0.5 0.8 1.2 1.2 2.2 1.2 1 0 1.6-0.4 1.6-1 0-0.6-0.4-0.9-1.7-1.2l-0.9-0.2c-2-0.4-3-1.3-3-2.9 0-1.8 1.5-3 3.7-3 1.6 0 2.9 0.6 3.7 1.7l-1.8 1.3c-0.5-0.6-1.1-0.9-1.9-0.9-0.8 0-1.4 0.4-1.4 0.9 0 0.6 0.4 0.8 1.6 1.1l1 0.2c2.1 0.4 3.1 1.4 3.1 3 0 1.9-1.6 3.1-4 3.1zm8.4-0.2V7h-3V5h8.4v2h-3v8h-2.4zm7.4 0V5h4.2c2.2 0 3.5 1.2 3.5 3.1 0 1.4-0.7 2.4-2 2.8l2.2 4.1h-2.6l-1.9-3.7h-1V15h-2.4zm2.4-5.6h1.6c0.9 0 1.4-0.5 1.4-1.3s-0.5-1.2-1.4-1.2h-1.6v2.5zm7.8 5.6V5h2.4v10h-2.4zm5.2 0V5H95v4.3L98.6 5h2.8l-3.9 4.7 4.2 5.3h-2.9l-3-3.9-0.8 0.9V15h-2.4zm10.4 0V5h6.8v2h-4.4v2h3.9v1.9h-3.9V13h4.5v2H103z" fill="#eef0f5"/>
</svg>"##;

/// Code-drawn FilmStrike wordmark for About and Home screens.
pub fn about_wordmark() -> AboutImage {
    AboutImage::svg("FilmStrike", WORDMARK_SVG_LIGHT).dark(WORDMARK_SVG_DARK)
}

/// Draw the wordmark `height` points tall with its left edge at `left_center`.
pub fn paint_wordmark(ui: &egui::Ui, left_center: egui::Pos2, height: f32, dark: bool) -> Option<egui::Rect> {
    let color = if dark { egui::Color32::from_rgb(238, 240, 245) } else { egui::Color32::from_rgb(31, 35, 44) };
    let font = egui::FontId::proportional(height);
    let galley = ui.painter().layout_no_wrap("FILMSTRIKE".to_owned(), font, color);
    let rect = egui::Rect::from_min_size(egui::pos2(left_center.x, left_center.y - galley.size().y / 2.0), galley.size());
    ui.painter().galley(rect.min, galley, color);
    Some(rect)
}

# Changes in HaulBook PDF (HaulBook) relative to PdfCraft

HaulBook PDF is a modified version of PdfCraft by the ArtCraft team and contributors
(https://github.com/storytold/pdfcraft), licensed MIT OR Apache-2.0. This file is the
statement of changes required by Apache-2.0 section 4(b). All changes are on the `haulbook` branch,
on top of upstream commit `d1a2e37`.

## Summary

- **ArtCraft marks removed** (as `docs/brand/LICENSE-brand.txt` requires of modified versions):
  `docs/brand/` deleted, with its rows in the attribution files; the About dialog's ArtCraft
  logo/mark, the getartcraft.com and Discord links, the title-bar/home/ribbon/backstage community
  (Discord) buttons and the Help-menu ArtCraft links are gone. The About text says, in plain
  text, "Based on PdfCraft by the ArtCraft team (MIT OR Apache-2.0)" and keeps the upstream copyright.
  Upstream screenshots in `docs/images/` (which showed the marks) were deleted.
- **Product name**: user-visible strings (window title, About, messages, CLI help, web page title
  and loading text) say "HaulBook PDF" instead of "PdfCraft". Crate, package and binary names are unchanged
  (`pdfcraft-cli`); the HaulBook build copies the CLI binary to `haulbook-pdf-cli`. Strings whose wording changed
  fall back to English in other interface languages (their catalog keys changed).
- **App id**: `ai.storyteller.pdfcraft` → `com.haulbook.pdf` everywhere (code, packaging, icon file names).
- **Host-mode postMessage prefix**: `pdfcraft:` → `haulbook-pdf:` (`haulbook-pdf:ready`, `:open`, `:save`,
  `:dirty`, `:failed`, …). The page command API object (`window.pdfcraft`) is unchanged.
- **Icons**: new original HaulBook SVG app icon (`assets/app-icon/pdfcraft.svg`), with every
  PNG/ICO/ICNS in `assets/app-icon/` re-rendered from it (rsvg-convert + Pillow), replacing the
  upstream icon artwork.
- **Help menu**: only Keyboard shortcuts, Upstream source code (PdfCraft) and About; the update check (which opened PdfCraft's releases page) is removed from the menu.
- **NOTICE / README**: NOTICE names HaulBook PDF as a modified version of PdfCraft; README rewritten for
  HaulBook (upstream community/brand sections removed, build notes kept).
- Not changed: packaging scripts other than the app-id rename (installers, metainfo and launcher
  scripts may still name the upstream project), `.github/`, internal docs under `docs/`, code
  comments, and upstream library code fetched from storytold/craft-libs.

- **Built-in colour theme renamed** (craft-libs `craft-theme`, vendored): the shared library's suite theme
  "ArtCraft" (id `craft.artcraft`) is now "HaulBook" (id `craft.haulbook`, `themes/haulbook.json`; same colours),
  so the upstream brand name no longer shows in Preferences › Appearance. Only that crate is replaced, through
  `[patch."https://github.com/storytold/craft-libs"] craft-theme = { path = "vendor/craft-theme-patched" }`
  in `Cargo.toml`; it is a copy of craft-libs `crates/theme` at `9888a585` with the theme file, its id,
  `SUITE_DEFAULT` and the embedded-file entry renamed, and workspace keys written out. A user's saved choice
  of the old id falls back to the default (this theme).

## Files changed (git name-status against upstream)

```
M	ATTRIBUTION.md
M	ATTRIBUTION.toml
A	CHANGES-HAULBOOK.md
M	LICENSES.toml
M	NOTICE
M	README.md
M	ROADMAP.md
M	apps/pdfcraft-cli/build.rs
M	apps/pdfcraft-cli/src/agents.rs
M	apps/pdfcraft-cli/src/agents/tests.rs
M	apps/pdfcraft-cli/src/check.rs
M	apps/pdfcraft-cli/src/main.rs
M	apps/pdfcraft-cli/src/run.rs
M	apps/pdfcraft-cli/tests/it/mcp_live.rs
M	apps/pdfcraft-cli/tests/it/render.rs
M	apps/pdfcraft-cli/tests/it/stdout.rs
M	apps/pdfcraft-cli/tests/it/version_resource.rs
M	apps/pdfcraft-web/index.html
M	apps/pdfcraft-web/src/api.rs
M	apps/pdfcraft-web/src/main.rs
M	apps/pdfcraft/build.rs
M	apps/pdfcraft/src/main.rs
M	apps/pdfcraft/src/profile_root.rs
M	apps/pdfcraft/src/single_instance.rs
M	apps/pdfcraft/src/startup.rs
M	apps/pdfcraft/src/tests.rs
M	apps/pdfcraft/src/window_placement.rs
M	apps/pdfcraft/tests/startup_log.rs
M	apps/pdfcraft/tests/winit_startup_token.rs
M	assets/app-icon/LICENSE.txt
M	assets/app-icon/README.md
D	assets/app-icon/hicolor/128x128/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/128x128/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/16x16/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/16x16/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/24x24/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/24x24/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/256x256/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/256x256/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/32x32/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/32x32/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/48x48/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/48x48/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/512x512/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/512x512/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/64x64/apps/ai.storyteller.pdfcraft.png
A	assets/app-icon/hicolor/64x64/apps/com.haulbook.pdf.png
D	assets/app-icon/hicolor/scalable/apps/ai.storyteller.pdfcraft.svg
A	assets/app-icon/hicolor/scalable/apps/com.haulbook.pdf.svg
M	assets/app-icon/pdfcraft-1024.png
M	assets/app-icon/pdfcraft-nightly-1024.png
M	assets/app-icon/pdfcraft-nightly.icns
M	assets/app-icon/pdfcraft-nightly.ico
M	assets/app-icon/pdfcraft-nightly.png
M	assets/app-icon/pdfcraft-small.svg
M	assets/app-icon/pdfcraft.icns
M	assets/app-icon/pdfcraft.ico
M	assets/app-icon/pdfcraft.svg
M	crates/annot/src/modify.rs
M	crates/annot/src/tests.rs
M	crates/annot/tests/it/round_trip.rs
M	crates/automation/src/comments.rs
M	crates/automation/src/mcp.rs
M	crates/automation/src/tools.rs
M	crates/automation/tests/it/automation.rs
M	crates/cos/tests/it/corpus.rs
M	crates/create/src/lib.rs
M	crates/create/src/office.rs
M	crates/edit/src/bidi.rs
M	crates/edit/src/images.rs
M	crates/edit/src/marked_isolation_tests.rs
M	crates/edit/src/place.rs
M	crates/edit/src/tests.rs
M	crates/engine/src/build_info.rs
M	crates/engine/src/commands.rs
M	crates/engine/src/document.rs
M	crates/engine/src/edit/run.rs
M	crates/engine/src/links.rs
M	crates/engine/src/ocr/layer.rs
M	crates/engine/src/xfa_form.rs
M	crates/engine/tests/it/marked_content_isolation.rs
M	crates/export/src/as_docx.rs
M	crates/export/src/as_rtf.rs
M	crates/export/src/as_word/pictures.rs
M	crates/export/src/tests.rs
M	crates/fonts/src/shaped_text.rs
M	crates/ocr/src/lib.rs
M	crates/ocr/src/tesseract.rs
M	crates/optimize/src/samples.rs
M	crates/organize/src/tests.rs
M	crates/preflight/src/icc_legacy_test.rs
M	crates/print/src/font_names.rs
M	crates/print/src/spool.rs
M	crates/print/src/tests.rs
M	crates/print/src/tests/font_names.rs
M	crates/redact/src/lib.rs
M	crates/sign/src/pdf/listing.rs
M	crates/sign/src/pdf/signing.rs
M	crates/sign/src/pdf/types.rs
M	crates/sign/src/pdf/validate.rs
M	crates/sign/src/windows.rs
M	crates/sign/src/x509.rs
M	crates/sign/tests/it/pdf.rs
M	crates/ui-egui/build.rs
M	crates/ui-egui/src/agent_settings.rs
M	crates/ui-egui/src/agents.rs
M	crates/ui-egui/src/app.rs
M	crates/ui-egui/src/app/links.rs
M	crates/ui-egui/src/app/reload.rs
M	crates/ui-egui/src/app/settings.rs
M	crates/ui-egui/src/brand.rs
M	crates/ui-egui/src/canvas/area.rs
M	crates/ui-egui/src/canvas/bars.rs
M	crates/ui-egui/src/canvas/image_pick.rs
M	crates/ui-egui/src/canvas/pictures.rs
M	crates/ui-egui/src/chrome.rs
M	crates/ui-egui/src/control.rs
M	crates/ui-egui/src/dialogs/about.rs
M	crates/ui-egui/src/dialogs/preferences.rs
M	crates/ui-egui/src/dialogs/standards_ui.rs
M	crates/ui-egui/src/dialogs/word_count_ui.rs
M	crates/ui-egui/src/editing/close.rs
M	crates/ui-egui/src/editing/tests.rs
M	crates/ui-egui/src/frame_guard.rs
M	crates/ui-egui/src/home.rs
M	crates/ui-egui/src/i18n/tests.rs
M	crates/ui-egui/src/lib.rs
M	crates/ui-egui/src/menus.rs
M	crates/ui-egui/src/menus/tab_context.rs
M	crates/ui-egui/src/persist/recovery.rs
M	crates/ui-egui/src/platform/macos_association.rs
M	crates/ui-egui/src/platform/open_worker/tests.rs
M	crates/ui-egui/src/script_dialog.rs
M	crates/ui-egui/src/tools/content_ui.rs
M	crates/ui-egui/src/tools/fill_sign/scan.rs
M	crates/ui-egui/src/tools/sign_ui.rs
M	crates/ui-egui/src/tools/sign_ui/dialog.rs
M	crates/ui-egui/src/workflows/create_ui.rs
M	crates/ui-egui/src/workflows/files.rs
M	crates/ui-egui/src/workflows/js_ui.rs
M	crates/ui-egui/src/workflows/ocr_ui.rs
M	crates/ui-egui/src/workflows/optimize_ui.rs
M	crates/ui-egui/src/workflows/web_print.rs
M	crates/ui-egui/tests/flatpak_updates.rs
M	crates/ui-egui/tests/it/accessibility.rs
M	crates/ui-egui/tests/it/agents.rs
M	crates/ui-egui/tests/it/attach_picker_target.rs
M	crates/ui-egui/tests/it/attachment_row.rs
M	crates/ui-egui/tests/it/comments.rs
M	crates/ui-egui/tests/it/control.rs
M	crates/ui-egui/tests/it/editing.rs
M	crates/ui-egui/tests/it/fonts.rs
M	crates/ui-egui/tests/it/forms.rs
M	crates/ui-egui/tests/it/javascript.rs
M	crates/ui-egui/tests/it/legacy_settings.rs
M	crates/ui-egui/tests/it/links.rs
M	crates/ui-egui/tests/it/pickers.rs
M	crates/ui-egui/tests/it/pointer.rs
M	crates/ui-egui/tests/it/recent_files.rs
M	crates/ui-egui/tests/it/recovery.rs
M	crates/ui-egui/tests/it/reload.rs
M	crates/ui-egui/tests/it/signing.rs
M	crates/ui-egui/tests/it/support/mod.rs
M	crates/ui-egui/tests/it/ui.rs
M	crates/ui-egui/tests/it/view.rs
M	crates/ui-egui/tests/it/viewer.rs
M	crates/ui-egui/tests/support/mod.rs
M	crates/xfa/src/pdf.rs
D	docs/brand/LICENSE-brand.txt
D	docs/brand/artcraft-logo-white.png
D	docs/brand/artcraft-logo-white.svg
D	docs/brand/artcraft-logo.png
D	docs/brand/artcraft-logo.svg
D	docs/brand/artcraft-mark-black.png
D	docs/brand/artcraft-mark-black.svg
D	docs/brand/artcraft-mark.png
D	docs/brand/artcraft-mark.svg
M	docs/development.md
D	docs/images/pdfcraft-bookmarks.png
D	docs/images/pdfcraft-dark.png
D	docs/images/pdfcraft-find.png
D	docs/images/pdfcraft-forms.png
D	docs/images/pdfcraft-layers.png
D	docs/images/pdfcraft-ocr-verify.png
D	docs/images/pdfcraft-organize.png
D	docs/images/pdfcraft-palette.png
D	docs/images/pdfcraft-properties.png
D	docs/images/pdfcraft-scripts.png
D	docs/images/pdfcraft-split.png
D	docs/images/pdfcraft-tools.png
D	docs/images/pdfcraft-twoup.png
D	docs/images/pdfcraft-viewer.png
M	docs/releasing.md
M	packaging/freebsd/package.sh
M	packaging/icons.sh
R081	packaging/linux/ai.storyteller.pdfcraft.desktop	packaging/linux/com.haulbook.pdf.desktop
R093	packaging/linux/ai.storyteller.pdfcraft.metainfo.xml.in	packaging/linux/com.haulbook.pdf.metainfo.xml.in
R100	packaging/linux/ai.storyteller.pdfcraft.mime.xml	packaging/linux/com.haulbook.pdf.mime.xml
M	packaging/linux/flatpak-bundle.sh
R093	packaging/linux/flatpak/ai.storyteller.pdfcraft.bundle.yml	packaging/linux/flatpak/com.haulbook.pdf.bundle.yml
R092	packaging/linux/flatpak/ai.storyteller.pdfcraft.yml	packaging/linux/flatpak/com.haulbook.pdf.yml
M	packaging/linux/nightly-arch-tar.sh
M	packaging/linux/nightly-launch.sh
M	packaging/linux/package.sh
M	packaging/macos/Info.plist.in
M	packaging/macos/nightly-lib.sh
M	packaging/macos/nightly_plist.py
M	packaging/macos/nightly_plist_tests.py
M	packaging/macos/nightly_sign_tests.py
M	packaging/macos/package.sh
M	packaging/nightly-launcher-tests.py
M	packaging/web/README.md
M	packaging/windows/nightly-package-tests.ps1
M	packaging/windows/nightly.ps1
M	xtask/src/gates.rs
M	xtask/src/macos_integration.rs
```

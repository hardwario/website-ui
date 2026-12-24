---
"@hubpav/hwio-brand": minor
"@hubpav/hwio-ui": minor
"@hubpav/hwio-web-runtime": minor
---

Fixes from the review of 2026-12-24, and the end of what was announced as retired.

- **Paper and "Save as PDF".** Sections that wait for a scroll, the isometric scenes and the figures that count up print in their final state; gradient words print as plain text; the moving logo row prints every logo once; a photograph under White type keeps its scrim instead of vanishing under a white box; the cookie banner and its settings stay off the sheets; a dark page prints in its light theme and is dark again afterwards.
- **Cookie settings.** Closing the dialog gives the focus back to the control that opened it, the page behind it stands still, a focus that left the dialog comes back with Tab, and opening it closes an open menu. Escape does nothing while the dialog is closed.
- **Form labels.** `HWioFormField` has a real `<label>` instead of a fieldset with a legend, so a click on the label puts the cursor in the field. Field ids carry the form key (`hwio-field-<form>-<name>`), so two forms on one page no longer share them. Nothing moves.
- **A font that cannot load.** The pinned fallback now takes effect, and each theme has its own (`--hwio-font-fallback`): Inter's on the HARDWARIO themes, Poppins' on ENEROOO's.
- **ENEROOO without JavaScript.** Every light theme is the default of the page that imports it, so `er3o` applies without a stamped `data-theme`. The themes now declare the same set of variables; one a theme does not use is `initial`.
- **Removed:** the `hwio-forestry` and `hwio-forestry-dark` themes with their palette keys (forestry.report uses `hwio`), the classes `.hwio-product-shadow` and `.hwio-product-floor` and the `panel` ground of `HWioCutout` (deprecated in 0.20.0). No site uses them.
- `brand.json` names Brand Guidelines revision 10, whose one new rule, the glow, has been here since 0.20.0.

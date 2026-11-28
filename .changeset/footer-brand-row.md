---
"@hubpav/hwio-ui": minor
"@hubpav/hwio-brand": minor
---

Footer brand row (owner, 2026-11-28). `HWioFooter` takes a new optional `brand` prop (`href`, `label`, `line`, `logo`): the footer then opens with the full logo, an optional line under it and the social icons in one row. The separate icon bar and the logo column go, and the link columns share the full width. The logo defaults to the Reversed HARDWARIO logo (Red and White), the version the Brand Guidelines (HBG.261028.01, chapter 02) give for Ink; it is shown as the master file, never recoloured. `brand.logo` takes another master, such as a division's Reversed lockup. Without `brand` the footer is unchanged.

`@hubpav/hwio-brand` ships `logos/hardwario-logo-reversed.svg`, byte-identical to the artwork library's master (sha256 0f25e5fe…).

---
"@hubpav/hwio-ui": minor
"@hubpav/hwio-brand": minor
---

Footer closing bar (owner, 2026-11-28, option E). With the `brand` prop, `HWioFooter` ends in one bar along the bottom edge that holds the cross-site strip and the copyright line: on the theme's `--hwio-footer-bar` (Blue `#016AD4` on the HARDWARIO themes) with `--hwio-footer-bar-content` (White, 5.2:1), the sites on the left and the copyright on the right from 1280 px, stacked and centred below, the copyright centred when a site has no strip. The two hairlines and the separate copyright row go. `HWioFooterSites` takes `tone="bar"`: label and names at full strength (White at 80 % is only 3.9:1 on Blue), names in Semibold, underline on hover. The contrast test covers the bar. The er3o themes leave the bar unset, so a footer without `brand` (ENEROOO) is unchanged.

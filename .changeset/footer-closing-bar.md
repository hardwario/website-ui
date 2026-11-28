---
"@hubpav/hwio-ui": minor
"@hubpav/hwio-brand": minor
---

Footer closing bar (owner, 2026-11-28, option E in the Navy of option B). With the `brand` prop, `HWioFooter` ends in one bar along the bottom edge that holds the cross-site strip and the copyright line: on the theme's `--hwio-footer-bar` (Navy `#06367A` on the HARDWARIO themes) with `--hwio-footer-bar-content` (White, 11.6:1; the label and the copyright at 80 %, 7.9:1), the sites on the left and the copyright on the right from 1280 px, stacked and centred below, the copyright centred when a site has no strip. The two hairlines and the separate copyright row go. `HWioFooterSites` takes `tone="bar"`: names in full White and Semibold, the label at 80 %, underline on hover. The contrast test covers the bar. The er3o themes leave the bar unset, so a footer without `brand` (ENEROOO) is unchanged.

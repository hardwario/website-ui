---
"@hubpav/hwio-ui": patch
---

`HWioFooter`: `brand.logo` also takes a public file as `{ src, width, height }`, not only an imported SVG, so a site that keeps its lockups in `public/` (the `.report` sites) can pass its Reversed lockup (owner, 2026-11-28: each site's own lockup in the footer).

---
"@hubpav/hwio-brand": minor
"@hubpav/hwio-ui": minor
---

Product cut-outs stand on white in an outer glow (owner, 2026-12-15; Brand Guidelines revision 10).

- `brand.json` has the glow token `productGlow`: the recipe of the price-list thumbnails (company/docs `scripts/product-thumbnails.py` `add_glow()`), Ink in a tight blur at 22 % and a wide one at 30 % set slightly down, with its lengths in `cqi` of the frame. The HARDWARIO themes carry it as `--hwio-product-glow`. In dark mode the glow is a weaker White and the frame takes the dark ground: a white plate would be the brightest thing on a dark page. `tokens.json` and DESIGN.md carry it. ENEROOO's themes keep their tokens and carry no glow value, so `.hwio-product-glow` falls back to the light Ink recipe there, on `er3o-dark` too, where it barely shows; no ENEROOO page uses it.
- `.hwio-product-glow` draws it. `.hwio-cutout-ground` is the white frame now (`base-100`, the page ground in dark mode) instead of the gray Panel, and a size container (`container-type: inline-size`), so the glow scales with the frame. A frame without a ground needs Tailwind's `@container`: without a container `cqi` falls back to the viewport and the glow grows with the window. A catalog test checks that every glow has a size container.
- `HWioCutout` draws its product in the glow on the white frame (`ground="white"`, the default; `plain` keeps the frame transparent and unclipped, so the glow fades out on the page, and a size container too). `baseline` keeps the common bottom line without the floor ellipse, so a product no longer stands 6 % above its inset. `ground="panel"` is deprecated and draws the white frame. The product thumbnails of `HWioMegaLinks` carry the glow; the cut-outs of `HWioApplicationTile` follow `HWioCutout`.
- Deprecated, removed with the next minor version: `.hwio-product-shadow` and `.hwio-product-floor` keep their look for one release (their lengths are pixels and need no frame), so each site moves at its own bump.

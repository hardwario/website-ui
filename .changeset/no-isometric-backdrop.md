---
"@hubpav/hwio-ui": minor
---

`HWioCutout` and `HWioApplicationTile` lose the optional isometric `backdrop`, with the `HWioBackdrop` type and the `.hwio-backdrop*` classes: an isometric drawing stands on its own, never behind a product (owner, 2026-11-02). No site uses it; a tile without a backdrop looks as before.

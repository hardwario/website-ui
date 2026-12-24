---
"@hubpav/hwio-ui": patch
---

On a phone a button grows with a label of two lines. The rule was there, but in the components layer, which is weaker than the height DaisyUI gives every button, so the words stood out of a box of one line. It now sits in DaisyUI's own layer, one step above that height, and a site's utility classes still have the last word. One-line and icon buttons keep their height, also beside a larger button; from 640 px nothing changes. `.btn-lg` no longer sets its height outside the layers.

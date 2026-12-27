---
"@hubpav/hwio-ui": minor
---

White type on a photograph reads whatever its length, and a wrapped link keeps its arrow or icon.

- **Scrim.** `.hwio-photo-words` replaces `.hwio-scrim` (removed; one site used it). The scrim belongs to the block of words and grows with it: a long title on a phone climbed out of the fixed gradient onto a light sky (2.3:1 measured on German cards). The three points of the guidelines' scrim stay; under the first line the black is 60 %, so White reaches 4.5:1 even on a white photograph.
- `HWioStoryCard` uses it. A `.hwio-link-cover` link inside the words covers the whole photograph, not only the words.
- **Footer.** The icon of an external link follows the last word of its label. In a label of two lines (German "Allgemeine Geschäftsbedingungen") it stood alone at the far edge of the column.
- **Arrow.** `.hwio-arrow` moves by its offset instead of a transform and is plain inline text, so a no-break space before a "→" really ties it to its label (browsers may break before an inline-block even after a no-break space). Write `label&nbsp;<span class="hwio-arrow">→</span>`.

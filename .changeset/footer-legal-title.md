---
'@hubpav/hwio-ui': minor
---

`HWioFooter`: the legal links look like their neighbours, and long words fit.

- **`legalTitle`** replaces the `legal-title` slot, so the title takes the weight of the other column titles. Two sites had set it by hand, lighter than its neighbours.
- On a phone the legal links take the whole row when they would stand alone in the last one: "Allgemeine Geschäftsbedingungen" fits on one line.
- A long last word with an icon can be hyphenated again. Since 0.24.0 the whole word was tied to its icon, and the German footer was 3 px wider than a 1 024 px screen.

---
"@hubpav/hwio-ui": patch
---

`HWioFooter`: the line under the brand-row logo is up to 40 characters wide (was 34) and its lines are balanced (`text-wrap: balance`), so a division's longer line (up to about 120 characters in German) breaks into even lines instead of leaving one word on the last.

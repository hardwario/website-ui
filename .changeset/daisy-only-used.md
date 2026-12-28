---
'@hubpav/hwio-ui': minor
---

DaisyUI components no HWio component and no site uses are left out of the CSS (`exclude` of its plugin): Tailwind took
plain words of the sources ("list", "steps", "range", "stack") for their classes, so every page carried their rules.
A site that wants one of them asks for it to be taken off the list in `styles.css`.

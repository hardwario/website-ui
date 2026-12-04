---
"@hubpav/hwio-ui": patch
---

`HWioLanguageSwitcher` pills (the small-screen menu): each pill's accessible name now starts with its visible code, "cs Čeština", instead of an `aria-label` "Čeština" that replaced it (WCAG 2.5.3, label in name; voice control users say what they see). The language is visually hidden text, as in the dropdown. Nothing changes visually.

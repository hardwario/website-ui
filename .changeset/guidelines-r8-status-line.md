---
"@hubpav/hwio-brand": minor
"@hubpav/hwio-ui": minor
---

Brand Guidelines revision 8, and the form status line as a status message.

- `brand.json` names guidelines revision 8 (issued 2026-11-03). No colour or token value changes: revisions 5 to 8 made the status messages and motion of revision 4 a norm (D53, D54) and changed slides and pictures only. DESIGN.md reads the revision from `brand.json` and says that status messages and motion are norm.
- A shown form status line (`[data-hs-status]` with `hs-status-error` or `hs-status-success`) is now a compact status message, the same look as the success panel: the state's disc with a cross (failed) or a check (done), the text in Ink on a 12 % tint of the state colour, 15 px text, the smaller of the theme's field and box radius. The disc is drawn by CSS, so sites need no markup change; the runtime still writes only the text. Its text colour wins over a site's text colour utility (a lighter colour would fall below AA on the tint), while a site's size, line height and margin still apply. The hidden state is unchanged.

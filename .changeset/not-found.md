---
'@hubpav/hwio-ui': minor
---

The page for a missing address speaks the visitor's language. `HWioNotFound` takes `locale` (its words in en, cs, sk, de and pl come with it, also as `hwioNotFoundCopy()`), `homeHref`, and `site` for the list of the other HARDWARIO websites. `hwioUi()` writes the page of each language (`pages/[...locale]/404.astro`) as `/404.html` and `/<lang>/404.html`, where Workers static assets look for them; Astro writes `/<lang>/404/index.html`, which nobody ever sees. Titles, texts and buttons passed by hand work as before.

The text beside a checkbox of `HWioFormField` wraps inside its card on a phone instead of running out of it.

A link to a section jumps there at once for a visitor who asked the system for reduced motion; it used to glide through the whole page.

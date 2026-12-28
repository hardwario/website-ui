---
'@hubpav/hwio-ui': minor
---

The page for a missing address speaks the visitor's language. `HWioNotFound` takes `locale` (its words in en, cs, sk, de and pl come with it, also as `hwioNotFoundCopy()`), `homeHref`, and `site` for the list of the other HARDWARIO websites. `hwioUi()` writes the page of `pages/[lang]/404.astro` as `/<lang>/404.html`, where Workers static assets look for it; Astro writes it as `/<lang>/404/index.html`, which nobody ever sees. Titles, texts and buttons passed by hand work as before.

# @hubpav/hwio-brand

## 0.27.6

No changes in this release.

## 0.27.5

No changes in this release.

## 0.27.4

No changes in this release.

## 0.27.3

No changes in this release.

## 0.27.2

No changes in this release.

## 0.27.1

No changes in this release.

## 0.27.0

No changes in this release.

## 0.26.0

No changes in this release.

## 0.25.1

No changes in this release.

## 0.25.0

No changes in this release.

## 0.24.0

### Minor Changes

- 9124536: The parts the sites had copied come home, and the measures of buttons, forms and frames are exact.

  - **Block diagram.** `HWioBlockDiagram`, until now two copies that had drifted apart (www and the `.report` sites). In a row every box and every wire stands on one axis; before, the ones inside the gradient frame hung 10 px lower than the ones outside. A node can be someone else's part (`external`, a dashed frame).
  - **Isometric scenes.** `HWioIsoScene` turns the Blue process paths Sky in the dark theme, can keep its drawing in a file that is fetched from 1 024 px only (`file`), and stands on a Panel section (`ground="panel"`). `hwioIsoDarkCss()` in `@hubpav/hwio-ui/html` writes the rules of a scene whose objects change colour. A scene already in view at load now really builds itself: its later parts were never hidden first.
  - **Arrow.** `HWioArrow`, the bold arrow www and Studio drew by hand; `HWioButton` uses it instead of a long thin one.
  - **Scroll reveal.** The HARDWARIO themes reveal in 300 ms over 16 px, the values every site had set for itself (`--hwio-motion-reveal`, `--hwio-motion-reveal-travel`).
  - **Buttons.** Small ones are 40 px high and large ones 48 px, whole pixels as the web layer asks (38.4 and 57.6 px before, with soft edges on an ordinary screen).
  - **Forms.** A form fills its card, and the message field takes the free height instead of an empty strip under the button. A checkbox is a square with a 4 px corner, no longer a circle that reads as a radio button.
  - **Card frames** are a Hairline; on a Panel section the frame was invisible.
  - **Header.** A mega item can mark the section the page belongs to (`current`), and the current item answers the pointer like its neighbours.
  - **Fingers.** On a phone the theme toggle and each site name of the closing bar take a touch 44 px high or more.
  - **Links.** A link that ends with the arrow (`.hwio-arrow`) takes a touch 44 px high on a phone, too. `.hwio-link-cover` stretches one link over its card.
  - **Form fields.** `HWioFormField` and the fields of `HWioHubSpotForm` take a `hint` under the label (read with the field) and a `maxlength`.
  - **Text.** `HWioNobr` keeps "NB-IoT" and other short hyphenated terms on one line; two sites each had their own. The labels of `HWioBlockDiagram` use it.
  - **Contact section.** The left column is a flex column from 1 024 px, so a drawing in the `aside` slot stands at its foot (`lg:mt-auto`).
  - **Scroll lock.** `@hubpav/hwio-web-runtime/lock` is exported for a site's own dialog.

## 0.23.1

No changes in this release.

## 0.23.0

No changes in this release.

## 0.22.0

### Minor Changes

- 5f029f1: Fixes from the review of 2026-12-24, and the end of what was announced as retired.

  - **Paper and "Save as PDF".** Sections that wait for a scroll, the isometric scenes and the figures that count up print in their final state; gradient words print as plain text; the moving logo row prints every logo once; a photograph under White type keeps its scrim instead of vanishing under a white box; the cookie banner and its settings stay off the sheets; a dark page prints in its light theme and is dark again afterwards.
  - **Cookie settings.** Closing the dialog gives the focus back to the control that opened it, the page behind it stands still, a focus that left the dialog comes back with Tab, and opening it closes an open menu. Escape does nothing while the dialog is closed.
  - **Form labels.** `HWioFormField` has a real `<label>` instead of a fieldset with a legend, so a click on the label puts the cursor in the field. Field ids carry the form key (`hwio-field-<form>-<name>`), so two forms on one page no longer share them. Nothing moves.
  - **A font that cannot load.** The pinned fallback now takes effect, and each theme has its own (`--hwio-font-fallback`): Inter's on the HARDWARIO themes, Poppins' on ENEROOO's.
  - **ENEROOO without JavaScript.** Every light theme is the default of the page that imports it, so `er3o` applies without a stamped `data-theme`. The themes now declare the same set of variables; one a theme does not use is `initial`.
  - **Removed:** the `hwio-forestry` and `hwio-forestry-dark` themes with their palette keys (forestry.report uses `hwio`), the classes `.hwio-product-shadow` and `.hwio-product-floor` and the `panel` ground of `HWioCutout` (deprecated in 0.20.0). No site uses them.
  - `brand.json` names Brand Guidelines revision 10, whose one new rule, the glow, has been here since 0.20.0.

## 0.21.0

No changes in this release.

## 0.20.1

### Patch Changes

- f5c8853: HARDWARIO Store joins the sites registry (owner, 2026-12-15; released on the store's switch night, once the new www.hardwario.store answers): `store`, https://www.hardwario.store, in English, Czech, German, Slovak and Polish. It carries the cross-site strip, and the strip ends with it, named "Store", "E-shop" (Czech, Slovak), "Shop" (German) and "Sklep" (Polish) as GLOSSARY.md has it; www omits it, as its footer links the store in a column of its own with campaign tags. A site with `trailingSlash: false` gets its language links without the closing slash (`https://www.hardwario.store/cs`), as the store serves them.

## 0.20.0

### Minor Changes

- 702f89e: Product cut-outs stand on white in an outer glow (owner, 2026-12-15; Brand Guidelines revision 10).

  - `brand.json` has the glow token `productGlow`: the recipe of the price-list thumbnails (company/docs `scripts/product-thumbnails.py` `add_glow()`), Ink in a tight blur at 22 % and a wide one at 30 % set slightly down, with its lengths in `cqi` of the frame. The HARDWARIO themes carry it as `--hwio-product-glow`. In dark mode the glow is a weaker White and the frame takes the dark ground: a white plate would be the brightest thing on a dark page. `tokens.json` and DESIGN.md carry it. ENEROOO's themes keep their tokens and carry no glow value, so `.hwio-product-glow` falls back to the light Ink recipe there, on `er3o-dark` too, where it barely shows; no ENEROOO page uses it.
  - `.hwio-product-glow` draws it. `.hwio-cutout-ground` is the white frame now (`base-100`, the page ground in dark mode) instead of the gray Panel, and a size container (`container-type: inline-size`), so the glow scales with the frame. A frame without a ground needs Tailwind's `@container`: without a container `cqi` falls back to the viewport and the glow grows with the window. A catalog test checks that every glow has a size container.
  - `HWioCutout` draws its product in the glow on the white frame (`ground="white"`, the default; `plain` keeps the frame transparent and unclipped, so the glow fades out on the page, and a size container too). `baseline` keeps the common bottom line without the floor ellipse, so a product no longer stands 6 % above its inset. `ground="panel"` is deprecated and draws the white frame. The product thumbnails of `HWioMegaLinks` carry the glow; the cut-outs of `HWioApplicationTile` follow `HWioCutout`.
  - Deprecated, removed with the next minor version: `.hwio-product-shadow` and `.hwio-product-floor` keep their look for one release (their lengths are pixels and need no frame), so each site moves at its own bump.

## 0.19.2

No changes in this release.

## 0.19.1

No changes in this release.

## 0.19.0

### Minor Changes

- 9a8939c: The forum is gone (owner, 2026-12-03: forum.hardwario.com is closing): `social.forum` leaves `brand.json`, the `forum` icon leaves `HWioIcon`, and `HWioFooter`'s `social` no longer takes (or filters out) a `forum` entry. No site used any of them.

## 0.18.1

No changes in this release.

## 0.18.0

### Minor Changes

- 657f5f1: Brand Guidelines revision 8, and the form status line as a status message.

  - `brand.json` names guidelines revision 8 (issued 2026-11-03). No colour or token value changes: revisions 5 to 8 made the status messages and motion of revision 4 a norm (D53, D54) and changed slides and pictures only. DESIGN.md reads the revision from `brand.json` and says that status messages and motion are norm.
  - A shown form status line (`[data-hs-status]` with `hs-status-error` or `hs-status-success`) is now a compact status message, the same look as the success panel: the state's disc with a cross (failed) or a check (done), the text in Ink on a 12 % tint of the state colour, 15 px text, the smaller of the theme's field and box radius. The disc is drawn by CSS, so sites need no markup change; the runtime still writes only the text. Its text colour wins over a site's text colour utility (a lighter colour would fall below AA on the tint), while a site's size, line height and margin still apply. The hidden state is unchanged.

## 0.17.1

No changes in this release.

## 0.17.0

No changes in this release.

## 0.16.0

No changes in this release.

## 0.15.1

No changes in this release.

## 0.15.0

### Minor Changes

- 5844720: Footer strip: the order is Homepage · Engineering · Studio · Academy · Docs (owner, 2026-11-28). STEM leaves the strip, and the www entry is "Homepage" in the page's language (Hlavní stránka, Hlavná stránka, Startseite, Strona główna) instead of "HARDWARIO.com". `footerSites.localizedLabels` holds the per-language labels; `hwioFooterSites()` picks them by `locale`.

## 0.14.1

No changes in this release.

## 0.14.0

### Minor Changes

- d003c91: Footer closing bar (owner, 2026-11-28, option E in the Navy of option B). With the `brand` prop, `HWioFooter` ends in one bar along the bottom edge that holds the cross-site strip and the copyright line: on the theme's `--hwio-footer-bar` (Navy `#06367A` on the HARDWARIO themes) with `--hwio-footer-bar-content` (White, 11.6:1; the label and the copyright at 80 %, 7.9:1), the sites on the left and the copyright on the right from 1280 px, stacked and centred below, the copyright centred when a site has no strip. The two hairlines and the separate copyright row go. `HWioFooterSites` takes `tone="bar"`: names in full White and Semibold, the label at 80 %, underline on hover. The contrast test covers the bar. The er3o themes leave the bar unset, so a footer without `brand` (ENEROOO) is unchanged.

## 0.13.1

No changes in this release.

## 0.13.0

### Minor Changes

- f8a01e1: Footer brand row (owner, 2026-11-28). `HWioFooter` takes a new optional `brand` prop (`href`, `label`, `line`, `logo`): the footer then opens with the full logo, an optional line under it and the social icons in one row. The separate icon bar and the logo column go, and the link columns share the full width. The logo defaults to the Reversed HARDWARIO logo (Red and White), the version the Brand Guidelines (HBG.261028.01, chapter 02) give for Ink; it is shown as the master file, never recoloured. `brand.logo` takes another master, such as a division's Reversed lockup. Without `brand` the footer is unchanged.

  `@hubpav/hwio-brand` ships `logos/hardwario-logo-reversed.svg`, byte-identical to the artwork library's master (sha256 0f25e5fe…).

### Patch Changes

- 28c6f9f: Sites registry: ENEROOO is www.enerooo.com in five languages (English the default, Czech, German, Slovak, Polish) since 2026-11-24; www.enerooo.cz redirects there.

## 0.12.0

### Minor Changes

- 2aa4f18: New theme `er3o-dark`, the dark pair of `er3o` for www.enerooo.cz (owner, 2026-11-24): Noc `#00171F` ground, a deeper Panel `#0A2530` for bands, Linka `#1E3A45`, text `#F4F4F4`, secondary text `#AEB8BC`, Modrá buttons with White caps, Tyrkys links, kickers and current page, Máta focus ring, lighter status colours, the footer on `#000D12`. Web-only colours are named `er3o-dark-*` (outside the ENEROOO guidelines, which have no dark mode). The er3o theme rules (gradient picture, Petrolej or Tyrkys outline button, inline links, SemiBold emphasis) now apply to both `er3o` themes. Light stays the default; dark is the visitor's choice (R11).

  The ENEROOO themes' inline-link default (Petrolej, underlined) now applies only to links in the page's `main`, so the small-screen menu's links keep the navigation look (it had turned teal and underlined on www.enerooo.cz since 0.11.0).

## 0.11.0

### Minor Changes

- b77331d: The `er3o` theme follows the ENEROOO brand guidelines HBG.261029.01 (owner, 2026-11-24). Only `er3o` changes; the HARDWARIO themes render as before.

  - Palette on the guidelines' names: Limetka `#7DE314`, Máta `#01CC9B`, Tyrkys `#14A0C0`, Modrá `#296EA7`, Noc `#00171F`, Šedá `#999999`, Petrolej `#0C6678`, Grafit `#5B5B5B`, Panel `#F4F4F4`, Linka `#DDDDDD` (`er3o-<name>` keys; brand-drift checks them against company/docs `templates/enerooo-brandbook.typ`).
  - Roles: text and the footer on Noc, buttons in Modrá with White SemiBold caps (5.4:1; the gradient button was 2.0:1), links and kickers in Petrolej, secondary text in Grafit, Panel and Linka grounds, focus ring in Tyrkys. Every contrast pair passes; the five er3o exceptions are gone.
  - The gradient is the three ring colours (`--er3o-gradient`, `.er3o-gradient`) and never stands behind type. Removed: the gradient fill of `.btn-primary`, `.er3o-gradient-text`, `--er3o-gradient-from` and `--er3o-gradient-to`.
  - Type on the guidelines' web column: H1 40 / 56 / 70 px, H2 30 / 40 / 48 px, H3 20 / 24 px, body 17 px at 1.625, captions at 1.55, kickers and chips SemiBold caps; Regular, SemiBold and Bold only (navigation and footer titles leave Medium).
  - `.btn` reads `--hwio-type-button-case` and `--hwio-type-button-tracking` (caps with 0.06 em on er3o; unchanged elsewhere). er3o sets plain inline links in copy in Petrolej, underlined, and `strong` in SemiBold, both in the base layer.

## 0.10.10

No changes in this release.

## 0.10.9

### Patch Changes

- bf34ecd: Inter: five characters the copy uses are part of the Latin face now: the non-breaking hyphen (U+2011, "1‑Wire"), → (U+2192), ↗ (U+2197), ₂ (U+2082) and the Greek μ (U+03BC). The Google Fonts `latin` subset holds none of them, so a browser set them in a system font in the middle of an Inter line. The arrows, the subscript and the mu are cut from the full Inter file of the same build (4.001), the way the Google subset was cut (`scripts/extend-latin.py`). The non-breaking hyphen is drawn with the glyph of the keyboard hyphen, not with Inter's own shorter hyphen (owner ruling 2026-11-11), so "RS‑485" and "low-power" carry the same stroke. The script proves before it writes that every glyph of the old face keeps its outline, advance and side bearing at seven weights, and `catalog/tests/fonts.spec.ts` compares the new face with the Google subset in a browser, byte for byte (216 glyphs and a line of text at ten sizes, four weights and three pixel densities). The file grows from 48.4 to 48.9 kB. Visible change: the five characters look like Inter, the arrow of `HWioStoryCard` among them. Sites need no change: the face's `unicode-range` in the generated CSS names the new code points. A browser that has the old file in its cache (the font URLs are immutable for a year) keeps showing the system font for the five until its copy turns over. A site with its own `@font-face` rules (www) regenerates its own file with the script and extends its range.

## 0.10.8

### Patch Changes

- 6dad5a9: Inter: the Latin Extended face a page preloads and waits for is 19 kB instead of 85 kB. `inter-latin-ext.woff2` now holds Latin Extended-A (U+0100-017F: every Czech, Slovak, Polish, German and Hungarian letter; the sites use 31 code points of the old file's 733, all in this block), and the rest of the old file is a third face, `inter-latin-ext-rest.woff2`, that only a page showing such a glyph fetches. The glyphs, variations, layout rules, glyph names and base glyphs are the old file's, regrouped (`scripts/split-latin-ext.py`); the names and base glyphs stay because Chrome on macOS anti-aliases small text differently without them. A browser test (`catalog/tests/fonts.spec.ts`) compares the pair with the full file glyph by glyph at ten sizes, four weights and three pixel densities, byte for byte. Sites keep their preload list and Early Hints as they are (same two file names); the integration copies the third file by its `inter-` prefix. A site with its own `@font-face` rules (www) declares the third face itself.

## 0.10.7

No changes in this release.

## 0.10.6

No changes in this release.

## 0.10.5

No changes in this release.

## 0.10.4

No changes in this release.

## 0.10.3

No changes in this release.

## 0.10.2

No changes in this release.

## 0.10.1

No changes in this release.

## 0.10.0

No changes in this release.

## 0.9.1

No changes in this release.

## 0.9.0

No changes in this release.

## 0.8.0

### Minor Changes

- 7c79d04: The HARDWARIO themes follow the Brand Guidelines HBG.261028.01 revision 4 (issued 2026-10-30), which are now the master for the web.

  - `@hubpav/hwio-brand`: `brand.json` carries the guidelines' palette under their names (Red, Blue, Navy, Sky, Gray, Ink, Panel, Mist, Hairline, Green, Amber and the dark-mode set of D35), the gradient and its figure variants (D1, D23, D33; on the dark ground the light red to Sky, D44), the web grid (12 columns, 1 280 px, 24 px gutters), breakpoints, motion timings, icon and chart rules (on white Blue, Sky, Gray with a Navy highlight, Sky marks labelled in Ink or outlined 1 px in Blue; on dark grounds Sky, Blue, the light gray with a White highlight and light red failures, D44). Themes pick a typography preset and a layout preset; `hwio` uses the guidelines' web type scale (H1 60-72 px Bold, H2 40-48 px and H3 28-32 px Semibold, kicker 13 px Bold caps, body 16 px; line heights 1.2 / 1.3 / 1.4 at least; no Medium), `er3o` keeps direction A unchanged. `hwio`: primary Blue `#016ad4` (was Navy, R1), secondary Navy, neutrals Panel `#f7f7f7` and Hairline, status Green, Amber, Red and Info in Blue, secondary text in Gray. `hwio-dark`: D35 (ground `#16161d`, Ink surfaces, White text, light gray secondary text, Sky primary and links, light red accent, light status colours). New `scripts/contrast.mjs` and a test that computes every theme's text/background pairs. DESIGN.md regenerated.
  - `@hubpav/hwio-ui`: theme files carry `--hwio-type-*`, `--hwio-weight-*`, `--hwio-gradient*`, `--hwio-chart-*`, `--hwio-motion-*`, `--hwio-icon`, `--hwio-text-secondary` and the grid variables; `styles.css`, `prose.css` and the components read them, with the previous values as fallbacks, so `er3o` renders unchanged. Kickers are caps on the HARDWARIO themes, light gray on Ink; header nav Regular, labels Bold, icons Navy (White in dark); the reveal runs 400 ms; the consent texts drop their 80 % opacity (the policy link reached only 3.7:1); DaisyUI table heads in secondary text (were 4.1:1). New classes `hwio-caption`, `hwio-figure`, `hwio-icon`, `hwio-icon-tile`, `hwio-link`, `hwio-note`, `hwio-weight-*`, `hwio-choice-title`. Sites adopt this version with their relaunch; a site's own `--hwio-container: 1280px` override narrows the guidelines' grid and should be dropped then.

## 0.7.11

No changes in this release.

## 0.7.10

No changes in this release.

## 0.7.9

### Patch Changes

- 0737cef: The generated DESIGN.md files (`dist/design/*.md` and the repo root copy) and PRODUCT.md describe the system as built: the brand rule cites owner rulings R1 and R9 instead of the rolled-back 2026 redesign's "Fixed Four" and its references to the impeccable detector.

## 0.7.8

No changes in this release.

## 0.7.7

No changes in this release.

## 0.7.6

### Patch Changes

- 1c8fd49: Brand: the HARDWARIO LLC branch map link points to the Sunnyvale office (440 N Wolfe Rd, Sunnyvale, CA 94085) instead of Houston.

## 0.7.5

### Patch Changes

- 9df9338: `@hubpav/hwio-web-runtime` forms: click ids (`gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, `li_fat_id`) and UTM parameters read from the current page URL are sent with a form submission only when marketing consent is granted (owner decision 2026-10-08). Until now they travelled with every submission, consent or not; the stored `hwio_attribution` copy, the referrer and `hubspotutk` already needed marketing consent and `ga_client_id` statistics consent, and that stays as it was. The gating is a pure, unit-tested `hwioSubmitAttribution()` in `/forms-core`.

## 0.7.4

### Patch Changes

- 8ea4a97: `HWioFooter`: the `social[].icon` type accepts `'facebook'`, which `HWioIcon` has drawn since 0.6.0 (www.enerooo.cz passes it; `astro check` reported ts(2322)). Types only; the rendered output is unchanged.

## 0.7.3

### Patch Changes

- 56cc114: `@hubpav/hwio-ui`: DaisyUI 5.7.47 (0.7.2) fills pressed buttons, so `HWioThemeToggle` (a ghost button with `aria-pressed="true"` in dark mode) showed a filled square on every site's dark theme. Ghost buttons with `aria-pressed` or `aria-checked` keep the transparent ground at rest again; hover and focus tint them as before (computed backgrounds now match DaisyUI 5.7.28 in all four states on `hwio`, `hwio-dark` and `er3o`).

## 0.7.2

### Patch Changes

- 4d16a18: CSP collector, GTM origins and DaisyUI 5.7.47 (found in the 2026-10-01 infrastructure review).

  - `@hubpav/hwio-web-worker`: the `/csp-report` collector cut every body to 8 KB before `JSON.parse`, so Chrome's batched Reporting API posts (`application/reports+json`, up to ~100 KB) were logged as `parse: failed` and lost. It now reads up to 256 KB, accepts both the Reporting API batch and the legacy `report-uri` body (`hwioParseCspReports`), merges identical violations with a count and logs one compact line per distinct violation (`kind: "csp-report"`, directive, blocked, document, source, line, column, disposition, sample, count, ua). URLs keep origin and path only, so query strings (form fields, click ids) never reach Workers Logs.
  - `@hubpav/hwio-web-worker`: the `gtm` CSP preset follows Google's tag CSP guide for GA4 with Ads features: `connect-src` adds `https://*.google.com` (covers `analytics.google.com/g/collect`, which `*.analytics.google.com` does not match), the country Google domains (`googleTlds`, default cz, sk, de, at, ch, pl; `www.google.<tld>/ads/ga-audiences`), `https://*.g.doubleclick.net` and `https://pagead2.googlesyndication.com`. Production reports showed both Google calls blocked.
  - `@hubpav/hwio-ui`: DaisyUI 5.7.28 to 5.7.47. DaisyUI now paints a menu link with `aria-current` like `.menu-active`; the header's current nav item (and the drawer row) keeps its own label colour and bar instead of a dark fill. Buttons with `aria-current` (the current pill in `HWioLanguageSwitcher`'s pills variant) take DaisyUI's pressed state, 5 % darker. Checkbox ticks are re-centred by DaisyUI.

## 0.7.1

## 0.7.0

### Minor Changes

- df685b7: Design context, preview deployments and an accessibility gate for the 2026 redesign program (owner rulings R13 to R16, website-admin `DESIGN-SYSTEM.md`).

  - `@hubpav/hwio-brand`: `typography` and `rhythm` token blocks mirror the ramp implemented in `hwio-ui/styles.css` (a test fails when they drift); `dist/design/<theme>.md` is a generated DESIGN.md (impeccable format) per light theme, exported as `@hubpav/hwio-brand/design/<theme>.md`; the repo root `DESIGN.md` is the `hwio` copy. Dark themes lift `secondary` to the light brand blue like `primary` (R10): prose links on the night ground were 3.7:1. The `er3o` theme gains `--hwio-link` (its text teal) and `--hwio-kicker-on-neutral` (its green) so link buttons, prose links and kickers on neutral panels clear AA.
  - `@hubpav/hwio-ui`: `.label` and inactive `.tab` text at 78 % of the text colour instead of DaisyUI's 60 and 50 % (R5, AA at 14 px); `.btn-link` and `.hwio-prose a` read `--hwio-link` with the previous roles as fallback.
  - `@hubpav/hwio-web-worker`: `hwioWorker` treats `*.workers.dev` hosts (`previewHosts`) as preview deployments: no canonical-host redirect there and `X-Robots-Tag: noindex, nofollow` on every response. `hwioRenderHeadersFile({ previewNoindex: true })` adds the same header as a host-scoped `_headers` rule for sites whose Worker does not run for HTML.
  - Catalog: `preview_urls` on; axe accessibility test (serious and critical fail) and an impeccable detector scan (report-only) in CI.

## 0.6.6

## 0.6.5

### Patch Changes

- 2f034d1: `HWioHeader`: the current page's nav item is marked with a coloured label and a 2px bar on the header's bottom edge (`--hwio-nav-active`, default the primary colour; the `er3o` theme uses ENEROOO's blue `#296ea7`). Registry: the HARDWARIO LinkedIn link is `https://www.linkedin.com/company/hardwario/`.

## 0.6.4

## 0.6.3

### Patch Changes

- 9f0b548: Footer link hover colour is themed: `--hwio-footer-hover` (default the accent). The `er3o` theme sets white, because its accent is a dark teal that vanished on the graphite footer.

## 0.6.2

## 0.6.1

## 0.6.0

### Patch Changes

- 36794e1: - `hwioUi()` copies only the font families the site uses into `/fonts` (`fonts` option, default `['inter']`); the Poppins files no longer ship with every HARDWARIO site.
  - A form whose Turnstile widget produced no token (blocked script, unsupported browser, timeout) shows the error status and does not send the request; `HWioHubSpotForm` accepts an optional `labels.turnstile` message for it.
  - `HWioContactSection`: the phone number never breaks across lines on narrow screens.
  - Registry: hardwario.engineering carries the cross-site footer strip again (owner lifted the 2026-07-19 exemption on 2026-09-06).
  - `HWioIcon`: `facebook` (enerooo's footer).
  - Theme `er3o`: `neutral` is the ENEROOO footer graphite `#404040` (the production footer's black at 75 percent over white), owner ruling 2026-09-06.

## 0.5.0

### Minor Changes

- f1c41ff: Owner decision 2026-09-06: light is the default theme on every site regardless of the OS setting; dark applies only when the visitor chose it. The choice is remembered without a consent gate (a user-requested display preference): localStorage on every site and, where the site declares `themeCookieDomain` in `hwioHtmlAttrs`, a first-party `hwio_theme` cookie shared across that domain (www, docs, stem on .hardwario.com). The consent runtime no longer clears theme keys; `hwio-dark` no longer claims `prefersdark`; the system-scheme media twins are gone.

## 0.4.0

## 0.3.0

## 0.2.0

### Minor Changes

- 3bd781e: Owner ruling R10 (2026-09-06): the dark themes lift `primary` to the light brand blue (`#009cfa`) with dark content (6.5:1 on the night surfaces); `hwio-forestry-dark` likewise to `forestry-light`. Filled, outline and ghost primary buttons, badges and links are now legible in dark mode without per-variant overrides (the 0.1.5 outline rule is removed).

## 0.1.5

## 0.1.4

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- 070b713: First release of the HARDWARIO web design system (direction A, owner rulings R1 to R9 of 2026-09-05): brand tokens and generated DaisyUI themes (`hwio`, `hwio-dark`, `hwio-forestry`, `er3o`), the Tailwind 4 entry stylesheet, thirty `HWio*` Astro components, the framework-free web runtime (consent with Consent Mode v2 and legacy-cookie migration, HubSpot forms with Turnstile, attribution, theme, tracking, behaviours) and the Cloudflare Worker handler with the `_headers` builder. Pre-1.0: the component API may still change between minors.

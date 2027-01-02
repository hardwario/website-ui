# @hubpav/hwio-ui

## 0.27.6

### Patch Changes

- 8a51308: Open menus reach the contrast of 4.5:1 (found by the first accessibility check of the states behind a click): the code beside a language in the language menu (it was 4.1:1), and the label of an item of the header bar under the pointer or with the keyboard focus (Blue on the gray ground was 4.3:1, the ground is lighter now). The language button and the other small buttons of the header get the same ground under the pointer (they were 4.0:1).
- @hubpav/hwio-brand@0.27.6
  - @hubpav/hwio-web-runtime@0.27.6
  - @hubpav/hwio-web-worker@0.27.6

## 0.27.5

### Patch Changes

- 96cbbe8: Headings on phones from 375 px: words of 13 and 14 letters stay whole (a bound preposition counts as letters, so "i produkujemy" was split). Mega menu by keyboard: Tab goes from an open item into its panel and from the last link to the next item of the bar, as the eye reads it; before, it went through the whole header first. Form fields: the star of a required field stays behind the last word when the label wraps; it jumped to the right edge. Cookie settings works with the two-button banner (`variant="simple"`): it has no dialog, so the button did nothing; now it shows the banner again, a choice or Escape hides it, and the focus goes back to the button. Small-screen menu: the sheet reaches the lower edge of the screen (a 1 px strip of the page showed), and the chosen language has the corners of the brand's buttons instead of a square block. Story card: a title too long for its photograph makes the card taller instead of losing its first lines (seen at 320 px). Pricing tiers: the badge goes under the name and the button keeps its padding where three cards stand side by side on a tablet.
- Updated dependencies [96cbbe8]
  - @hubpav/hwio-web-runtime@0.27.5
  - @hubpav/hwio-brand@0.27.5
  - @hubpav/hwio-web-worker@0.27.5

## 0.27.4

### Patch Changes

- f6152a9: Product cut-outs print. The fade at the edges of a product's frame, new in 0.27.3, is a layer of gradients over the picture, and a browser that prints without backgrounds, as it does by default, painted it solid white: every product was missing on paper and in a saved PDF.
- @hubpav/hwio-brand@0.27.4
  - @hubpav/hwio-web-runtime@0.27.4
  - @hubpav/hwio-web-worker@0.27.4

## 0.27.3

### Patch Changes

- 33b8842: The header lets 5 % of the page through instead of 20 %, so its entries stay readable over a dark footer or a photo: the current page has at least 4.67:1 over anything in every theme (3.5:1 before over the footer).
- @hubpav/hwio-brand@0.27.3
  - @hubpav/hwio-web-runtime@0.27.3
  - @hubpav/hwio-web-worker@0.27.3

## 0.27.2

### Patch Changes

- 072735d: The glow of a product no longer ends on a straight line where its frame stops: within the air around the product it fades into the ground of the frame (`.hwio-cutout-ground`; `--hwio-cutout-fade`, 4 % of the frame's width unless a site or `HWioCutout`'s `inset` says more, never more than the product's own inset).
- Updated dependencies [a6bb76e]
- Updated dependencies [a6bb76e]
  - @hubpav/hwio-web-runtime@0.27.2
  - @hubpav/hwio-brand@0.27.2
  - @hubpav/hwio-web-worker@0.27.2

## 0.27.1

### Patch Changes

- 5f6d887: On a phone held on its side the cookie banner takes 32 % of the screen instead of 48 %: no visible title (the region keeps it as its label), text and buttons in one row.
- @hubpav/hwio-brand@0.27.1
  - @hubpav/hwio-web-runtime@0.27.1
  - @hubpav/hwio-web-worker@0.27.1

## 0.27.0

### Minor Changes

- c069539: The page for a missing address speaks the visitor's language. `HWioNotFound` takes `locale` (its words in en, cs, sk, de and pl come with it, also as `hwioNotFoundCopy()`), `homeHref`, and `site` for the list of the other HARDWARIO websites. `hwioUi()` writes the page of each language (`pages/[...locale]/404.astro`) as `/404.html` and `/<lang>/404.html`, where Workers static assets look for them; Astro writes `/<lang>/404/index.html`, which nobody ever sees. Titles, texts and buttons passed by hand work as before.

  The text beside a checkbox of `HWioFormField` wraps inside its card on a phone instead of running out of it.

  A link to a section jumps there at once for a visitor who asked the system for reduced motion; it used to glide through the whole page.

### Patch Changes

- @hubpav/hwio-brand@0.27.0
  - @hubpav/hwio-web-runtime@0.27.0
  - @hubpav/hwio-web-worker@0.27.0

## 0.26.0

### Minor Changes

- 8f9cfad: Form fields the visitor missed or filled in wrongly are marked in the error colour (a 2 px line) once the form was sent or the field was left. Until now the browser pointed at the first one only and the others looked fine.

### Patch Changes

- 97a9957: Pages fit a phone whose text size is set to 150 % or more: under 18rem the gaps between the header's logo and buttons go, the footer's icon bar wraps, and the labels beside the wires of a block diagram break sooner. Until now such a page scrolled sideways.
- @hubpav/hwio-brand@0.26.0
  - @hubpav/hwio-web-runtime@0.26.0
  - @hubpav/hwio-web-worker@0.26.0

## 0.25.1

### Patch Changes

- c5e60b6: Headings on a phone and `hwio-hyphenate` hyphenate only words of 13 letters and more, with six on each side: a shorter word moves to the next line whole, and a German compound breaks at its joint. Under 360 px the limit is 11 letters.

  `HWioBlockDiagram`: a long word beside a vertical wire hyphenates instead of leaving the figure at 320 px.

- @hubpav/hwio-brand@0.25.1
  - @hubpav/hwio-web-runtime@0.25.1
  - @hubpav/hwio-web-worker@0.25.1

## 0.25.0

### Minor Changes

- 959eba1: DaisyUI components no HWio component and no site uses are left out of the CSS (`exclude` of its plugin): Tailwind took
  plain words of the sources ("list", "steps", "range", "stack") for their classes, so every page carried their rules.
  A site that wants one of them asks for it to be taken off the list in `styles.css`.
- 7998145: `HWioFooter`: the legal links look like their neighbours, and long words fit.

  - **`legalTitle`** replaces the `legal-title` slot, so the title takes the weight of the other column titles. Two sites had set it by hand, lighter than its neighbours.
  - On a phone the legal links take the whole row when they would stand alone in the last one: "Allgemeine Geschäftsbedingungen" fits on one line.
  - A long last word with an icon can be hyphenated again. Since 0.24.0 the whole word was tied to its icon, and the German footer was 3 px wider than a 1 024 px screen.

- 09b7f36: Standalone links take a finger 44 px high on a touch screen. New classes: `.hwio-touch` gives that area to a single line
  or an icon (a telephone number, an address), `.hwio-text-link` is the small Bold link that stands alone under a text and
  has the area built in. `HWioFooter`: on phones the links are rows of 40 px instead of 24, the social icons and the logo
  take 44 px. `HWioContactSection`: the same for its address and telephone number.

### Patch Changes

- @hubpav/hwio-brand@0.25.0
  - @hubpav/hwio-web-runtime@0.25.0
  - @hubpav/hwio-web-worker@0.25.0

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

- 54f3399: `hwioUi()` ties what belongs together with no-break spaces in the built pages: a one-letter word and the next one in Czech, Slovak and Polish, a number and its unit, and the groups of a long number, in every language. Copy, content files and articles stay in plain spaces; code, scripts, titles, selects and SVG are never touched. `typography: false` turns it off; the dev server shows the spaces as written.
- ed7a826: White type on a photograph reads whatever its length, and a wrapped link keeps its arrow or icon.

  - **Scrim.** `.hwio-photo-words` replaces `.hwio-scrim` (removed; one site used it). The scrim belongs to the block of words and grows with it: a long title on a phone climbed out of the fixed gradient onto a light sky (2.3:1 measured on German cards). The three points of the guidelines' scrim stay; under the first line the black is 60 %, so White reaches 4.5:1 even on a white photograph.
  - `HWioStoryCard` uses it. A `.hwio-link-cover` link inside the words covers the whole photograph, not only the words.
  - **Footer.** The icon of an external link follows the last word of its label. In a label of two lines (German "Allgemeine Geschäftsbedingungen") it stood alone at the far edge of the column.
  - **Arrow.** `.hwio-arrow` moves by its offset instead of a transform and is plain inline text, so a no-break space before a "→" really ties it to its label (browsers may break before an inline-block even after a no-break space). Write `label&nbsp;<span class="hwio-arrow">→</span>`.

### Patch Changes

- Updated dependencies [9124536]
  - @hubpav/hwio-brand@0.24.0
  - @hubpav/hwio-web-runtime@0.24.0
  - @hubpav/hwio-web-worker@0.24.0

## 0.23.1

### Patch Changes

- e36fe53: On a phone a button grows with a label of two lines. The rule was there, but in the components layer, which is weaker than the height DaisyUI gives every button, so the words stood out of a box of one line. It now sits in DaisyUI's own layer, one step above that height, and a site's utility classes still have the last word. One-line and icon buttons keep their height, also beside a larger button; from 640 px nothing changes. `.btn-lg` no longer sets its height outside the layers.
- @hubpav/hwio-brand@0.23.1
  - @hubpav/hwio-web-runtime@0.23.1
  - @hubpav/hwio-web-worker@0.23.1

## 0.23.0

### Minor Changes

- 53248b6: The cookie banner leaves a small screen readable. Under 640 px it is a sheet on the bottom edge: no visible title (the region still carries it as its label), reject and accept side by side in boxes of the same size (at least 44 px high), the settings as a quiet line below them. It covers about 30 % of a phone's visible area instead of 61 %, and 18 % of a 768 px tablet instead of 30 %. From 1024 px nothing changes. The wording, the choices and the consent record are the same.

### Patch Changes

- @hubpav/hwio-brand@0.23.0
  - @hubpav/hwio-web-runtime@0.23.0
  - @hubpav/hwio-web-worker@0.23.0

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

### Patch Changes

- Updated dependencies [5f029f1]
  - @hubpav/hwio-brand@0.22.0
  - @hubpav/hwio-web-runtime@0.22.0
  - @hubpav/hwio-web-worker@0.22.0

## 0.21.0

### Minor Changes

- 7f388f6: `HWioCutout` and `HWioApplicationTile` lose the optional isometric `backdrop`, with the `HWioBackdrop` type and the `.hwio-backdrop*` classes: an isometric drawing stands on its own, never behind a product (owner, 2026-11-02). No site uses it; a tile without a backdrop looks as before.

### Patch Changes

- @hubpav/hwio-brand@0.21.0
  - @hubpav/hwio-web-runtime@0.21.0
  - @hubpav/hwio-web-worker@0.21.0

## 0.20.1

### Patch Changes

- Updated dependencies [f5c8853]
  - @hubpav/hwio-brand@0.20.1
  - @hubpav/hwio-web-runtime@0.20.1
  - @hubpav/hwio-web-worker@0.20.1

## 0.20.0

### Minor Changes

- 702f89e: Product cut-outs stand on white in an outer glow (owner, 2026-12-15; Brand Guidelines revision 10).

  - `brand.json` has the glow token `productGlow`: the recipe of the price-list thumbnails (company/docs `scripts/product-thumbnails.py` `add_glow()`), Ink in a tight blur at 22 % and a wide one at 30 % set slightly down, with its lengths in `cqi` of the frame. The HARDWARIO themes carry it as `--hwio-product-glow`. In dark mode the glow is a weaker White and the frame takes the dark ground: a white plate would be the brightest thing on a dark page. `tokens.json` and DESIGN.md carry it. ENEROOO's themes keep their tokens and carry no glow value, so `.hwio-product-glow` falls back to the light Ink recipe there, on `er3o-dark` too, where it barely shows; no ENEROOO page uses it.
  - `.hwio-product-glow` draws it. `.hwio-cutout-ground` is the white frame now (`base-100`, the page ground in dark mode) instead of the gray Panel, and a size container (`container-type: inline-size`), so the glow scales with the frame. A frame without a ground needs Tailwind's `@container`: without a container `cqi` falls back to the viewport and the glow grows with the window. A catalog test checks that every glow has a size container.
  - `HWioCutout` draws its product in the glow on the white frame (`ground="white"`, the default; `plain` keeps the frame transparent and unclipped, so the glow fades out on the page, and a size container too). `baseline` keeps the common bottom line without the floor ellipse, so a product no longer stands 6 % above its inset. `ground="panel"` is deprecated and draws the white frame. The product thumbnails of `HWioMegaLinks` carry the glow; the cut-outs of `HWioApplicationTile` follow `HWioCutout`.
  - Deprecated, removed with the next minor version: `.hwio-product-shadow` and `.hwio-product-floor` keep their look for one release (their lengths are pixels and need no frame), so each site moves at its own bump.

### Patch Changes

- Updated dependencies [702f89e]
  - @hubpav/hwio-brand@0.20.0
  - @hubpav/hwio-web-runtime@0.20.0
  - @hubpav/hwio-web-worker@0.20.0

## 0.19.2

### Patch Changes

- 4f682b7: DaisyUI goes from 5.8.0 to 5.8.3, its latest stable release (owner ruling of November 14, 2026: every package on its latest stable release). Its three fixes (the mega menu's hover indicator in right-to-left pages, the avatar status dots and the radial progress ring in print) touch no component here. The CSS DaisyUI writes for the components differs only in order: two `:root` rules and some keyframes move, one `:root` rule is split in two, and no two rules that set the same property change places. Nothing changes visually.
- @hubpav/hwio-brand@0.19.2
  - @hubpav/hwio-web-runtime@0.19.2
  - @hubpav/hwio-web-worker@0.19.2

## 0.19.1

### Patch Changes

- c242da7: `HWioLanguageSwitcher` pills (the small-screen menu): each pill's accessible name now starts with its visible code, "cs Čeština", instead of an `aria-label` "Čeština" that replaced it (WCAG 2.5.3, label in name; voice control users say what they see). The language is visually hidden text, as in the dropdown. Nothing changes visually.
- @hubpav/hwio-brand@0.19.1
  - @hubpav/hwio-web-runtime@0.19.1
  - @hubpav/hwio-web-worker@0.19.1

## 0.19.0

### Minor Changes

- 9a8939c: The forum is gone (owner, 2026-12-03: forum.hardwario.com is closing): `social.forum` leaves `brand.json`, the `forum` icon leaves `HWioIcon`, and `HWioFooter`'s `social` no longer takes (or filters out) a `forum` entry. No site used any of them.

### Patch Changes

- Updated dependencies [9a8939c]
  - @hubpav/hwio-brand@0.19.0
  - @hubpav/hwio-web-runtime@0.19.0
  - @hubpav/hwio-web-worker@0.19.0

## 0.18.1

### Patch Changes

- c2d8a48: The footer's branch map links are block-level (as wide as their text): no visual change; axe no longer reads them as colour-only links inside text (link-in-text-block on Polish pages).
- @hubpav/hwio-brand@0.18.1
  - @hubpav/hwio-web-runtime@0.18.1
  - @hubpav/hwio-web-worker@0.18.1

## 0.18.0

### Minor Changes

- 657f5f1: Brand Guidelines revision 8, and the form status line as a status message.

  - `brand.json` names guidelines revision 8 (issued 2026-11-03). No colour or token value changes: revisions 5 to 8 made the status messages and motion of revision 4 a norm (D53, D54) and changed slides and pictures only. DESIGN.md reads the revision from `brand.json` and says that status messages and motion are norm.
  - A shown form status line (`[data-hs-status]` with `hs-status-error` or `hs-status-success`) is now a compact status message, the same look as the success panel: the state's disc with a cross (failed) or a check (done), the text in Ink on a 12 % tint of the state colour, 15 px text, the smaller of the theme's field and box radius. The disc is drawn by CSS, so sites need no markup change; the runtime still writes only the text. Its text colour wins over a site's text colour utility (a lighter colour would fall below AA on the tint), while a site's size, line height and margin still apply. The hidden state is unchanged.

### Patch Changes

- Updated dependencies [657f5f1]
  - @hubpav/hwio-brand@0.18.0
  - @hubpav/hwio-web-runtime@0.18.0
  - @hubpav/hwio-web-worker@0.18.0

## 0.17.1

### Patch Changes

- 386fd9a: The form success panel spans every column of a form laid out as a grid, instead of taking only the first one.
- @hubpav/hwio-brand@0.17.1
  - @hubpav/hwio-web-runtime@0.17.1
  - @hubpav/hwio-web-worker@0.17.1

## 0.17.0

### Minor Changes

- 4ea0aa0: Forms can confirm a successful submit with a panel in place of the form instead of a line under the button. A form opts in with `data-hs-success-title` (`labels.successTitle` on `HWioHubSpotForm`); on success the runtime sets `data-hs-state="success"` on the form, puts `<div class="hwio-form-done" data-hs-done role="status" tabindex="-1">` in as its first child (a decorative check disc, the title, `data-hs-success-msg` as the text, labelled and described by them), hides every other child (styles.css), focuses the panel without scrolling and scrolls it to the middle of the viewport (smoothly; at once under `prefers-reduced-motion`). With `data-hs-again-label` (`labels.again`) the panel has a ghost button that removes the state and the panel and puts the focus in the first field. Copy comes from the attributes through `textContent`; the status line stays empty for these forms. The look follows the Brand Guidelines' status messages: the success disc and Ink text on a 12 % tint of the success colour, in every theme. Forms without `data-hs-success-title` behave as before; `generate_lead` / `newsletter_signup` and the form reset are unchanged. Sites add the copy in their dictionaries (suggested wording in the web-runtime README).

### Patch Changes

- Updated dependencies [4ea0aa0]
  - @hubpav/hwio-web-runtime@0.17.0
  - @hubpav/hwio-brand@0.17.0
  - @hubpav/hwio-web-worker@0.17.0

## 0.16.0

### Minor Changes

- f41773e: Forms say why a submit failed and count every failure. The Turnstile widget renders with `appearance: 'interaction-only'`, so the box shows only when Turnstile needs the visitor's tick (a container `data-appearance` opts out), and its state is kept on the form. A submit while the box waits for a tick (or after the tick expired) ends at once with the new message `labels.turnstileMissing` on `HWioHubSpotForm` (`data-hs-turnstile-missing-msg`), which falls back to `labels.turnstile`, then to `labels.error`; a check that cannot run keeps `labels.turnstile`. Every failed attempt pushes `{ event: 'form_error', form_id, form_name, form_kind, trigger_location, page_path, error_reason, error_status }` to the dataLayer (not consent-gated, no field values), with `error_reason` one of `turnstile_missing`, `turnstile_pending`, `turnstile_unavailable`, `worker_4xx`, `worker_5xx`, `network`, `config`; `hwioSubmitForm` results carry the same `reason`. A Turnstile script that failed to load is now loaded again on the next attempt. Sites add the copy for `labels.turnstileMissing` in their dictionaries (wording in the web-runtime README).

### Patch Changes

- Updated dependencies [f41773e]
  - @hubpav/hwio-web-runtime@0.16.0
  - @hubpav/hwio-brand@0.16.0
  - @hubpav/hwio-web-worker@0.16.0

## 0.15.1

### Patch Changes

- 9bf33e4: Footer brand row: from 768 px the social icons sit on the logo's row, centred on its height, and the line runs below both (they used to align with the line's last row). From 1280 px the line drops its 40ch measure and takes the full row, so every live footer line is one row on desktop; a longer line still breaks into even rows. Phones keep the column (logo, line, icons). Suggested by a colleague after the 2026-11-28 footer, approved by the owner 2026-11-29.
- @hubpav/hwio-brand@0.15.1
  - @hubpav/hwio-web-runtime@0.15.1
  - @hubpav/hwio-web-worker@0.15.1

## 0.15.0

### Patch Changes

- Updated dependencies [5844720]
  - @hubpav/hwio-brand@0.15.0
  - @hubpav/hwio-web-runtime@0.15.0
  - @hubpav/hwio-web-worker@0.15.0

## 0.14.1

### Patch Changes

- 88d5956: `HWioFooter`: `brand.logo` also takes a public file as `{ src, width, height }`, not only an imported SVG, so a site that keeps its lockups in `public/` (the `.report` sites) can pass its Reversed lockup (owner, 2026-11-28: each site's own lockup in the footer).
- @hubpav/hwio-brand@0.14.1
  - @hubpav/hwio-web-runtime@0.14.1
  - @hubpav/hwio-web-worker@0.14.1

## 0.14.0

### Minor Changes

- d003c91: Footer closing bar (owner, 2026-11-28, option E in the Navy of option B). With the `brand` prop, `HWioFooter` ends in one bar along the bottom edge that holds the cross-site strip and the copyright line: on the theme's `--hwio-footer-bar` (Navy `#06367A` on the HARDWARIO themes) with `--hwio-footer-bar-content` (White, 11.6:1; the label and the copyright at 80 %, 7.9:1), the sites on the left and the copyright on the right from 1280 px, stacked and centred below, the copyright centred when a site has no strip. The two hairlines and the separate copyright row go. `HWioFooterSites` takes `tone="bar"`: names in full White and Semibold, the label at 80 %, underline on hover. The contrast test covers the bar. The er3o themes leave the bar unset, so a footer without `brand` (ENEROOO) is unchanged.

### Patch Changes

- Updated dependencies [d003c91]
  - @hubpav/hwio-brand@0.14.0
  - @hubpav/hwio-web-runtime@0.14.0
  - @hubpav/hwio-web-worker@0.14.0

## 0.13.1

### Patch Changes

- 7d56b53: `HWioFooter`: the line under the brand-row logo is up to 40 characters wide (was 34) and its lines are balanced (`text-wrap: balance`), so a division's longer line (up to about 120 characters in German) breaks into even lines instead of leaving one word on the last.
- @hubpav/hwio-brand@0.13.1
  - @hubpav/hwio-web-runtime@0.13.1
  - @hubpav/hwio-web-worker@0.13.1

## 0.13.0

### Minor Changes

- f8a01e1: Footer brand row (owner, 2026-11-28). `HWioFooter` takes a new optional `brand` prop (`href`, `label`, `line`, `logo`): the footer then opens with the full logo, an optional line under it and the social icons in one row. The separate icon bar and the logo column go, and the link columns share the full width. The logo defaults to the Reversed HARDWARIO logo (Red and White), the version the Brand Guidelines (HBG.261028.01, chapter 02) give for Ink; it is shown as the master file, never recoloured. `brand.logo` takes another master, such as a division's Reversed lockup. Without `brand` the footer is unchanged.

  `@hubpav/hwio-brand` ships `logos/hardwario-logo-reversed.svg`, byte-identical to the artwork library's master (sha256 0f25e5fe…).

### Patch Changes

- Updated dependencies [28c6f9f]
- Updated dependencies [f8a01e1]
  - @hubpav/hwio-brand@0.13.0
  - @hubpav/hwio-web-runtime@0.13.0
  - @hubpav/hwio-web-worker@0.13.0

## 0.12.0

### Minor Changes

- 2aa4f18: New theme `er3o-dark`, the dark pair of `er3o` for www.enerooo.cz (owner, 2026-11-24): Noc `#00171F` ground, a deeper Panel `#0A2530` for bands, Linka `#1E3A45`, text `#F4F4F4`, secondary text `#AEB8BC`, Modrá buttons with White caps, Tyrkys links, kickers and current page, Máta focus ring, lighter status colours, the footer on `#000D12`. Web-only colours are named `er3o-dark-*` (outside the ENEROOO guidelines, which have no dark mode). The er3o theme rules (gradient picture, Petrolej or Tyrkys outline button, inline links, SemiBold emphasis) now apply to both `er3o` themes. Light stays the default; dark is the visitor's choice (R11).

  The ENEROOO themes' inline-link default (Petrolej, underlined) now applies only to links in the page's `main`, so the small-screen menu's links keep the navigation look (it had turned teal and underlined on www.enerooo.cz since 0.11.0).

### Patch Changes

- Updated dependencies [2aa4f18]
  - @hubpav/hwio-brand@0.12.0
  - @hubpav/hwio-web-runtime@0.12.0
  - @hubpav/hwio-web-worker@0.12.0

## 0.11.0

### Minor Changes

- b77331d: The `er3o` theme follows the ENEROOO brand guidelines HBG.261029.01 (owner, 2026-11-24). Only `er3o` changes; the HARDWARIO themes render as before.

  - Palette on the guidelines' names: Limetka `#7DE314`, Máta `#01CC9B`, Tyrkys `#14A0C0`, Modrá `#296EA7`, Noc `#00171F`, Šedá `#999999`, Petrolej `#0C6678`, Grafit `#5B5B5B`, Panel `#F4F4F4`, Linka `#DDDDDD` (`er3o-<name>` keys; brand-drift checks them against company/docs `templates/enerooo-brandbook.typ`).
  - Roles: text and the footer on Noc, buttons in Modrá with White SemiBold caps (5.4:1; the gradient button was 2.0:1), links and kickers in Petrolej, secondary text in Grafit, Panel and Linka grounds, focus ring in Tyrkys. Every contrast pair passes; the five er3o exceptions are gone.
  - The gradient is the three ring colours (`--er3o-gradient`, `.er3o-gradient`) and never stands behind type. Removed: the gradient fill of `.btn-primary`, `.er3o-gradient-text`, `--er3o-gradient-from` and `--er3o-gradient-to`.
  - Type on the guidelines' web column: H1 40 / 56 / 70 px, H2 30 / 40 / 48 px, H3 20 / 24 px, body 17 px at 1.625, captions at 1.55, kickers and chips SemiBold caps; Regular, SemiBold and Bold only (navigation and footer titles leave Medium).
  - `.btn` reads `--hwio-type-button-case` and `--hwio-type-button-tracking` (caps with 0.06 em on er3o; unchanged elsewhere). er3o sets plain inline links in copy in Petrolej, underlined, and `strong` in SemiBold, both in the base layer.

### Patch Changes

- Updated dependencies [b77331d]
  - @hubpav/hwio-brand@0.11.0
  - @hubpav/hwio-web-runtime@0.11.0
  - @hubpav/hwio-web-worker@0.11.0

## 0.10.10

### Patch Changes

- 4a88970: DaisyUI 5.7.47 to 5.8.0 (owner ruling 2026-11-14: every package on its latest stable release). The themes and the components are unchanged; what changes is the CSS DaisyUI itself writes for the classes the components use (cards, inputs, toggles, tabs, dropdowns, the forced-colors rules). No visible change: the catalog's screenshots of every component under every theme match the baselines, and the accessibility and behaviour tests pass. Sites need no change beyond the version: bump the four packages, build and compare screenshots.
- @hubpav/hwio-brand@0.10.10
  - @hubpav/hwio-web-runtime@0.10.10
  - @hubpav/hwio-web-worker@0.10.10

## 0.10.9

### Patch Changes

- Updated dependencies [bf34ecd]
  - @hubpav/hwio-brand@0.10.9
  - @hubpav/hwio-web-runtime@0.10.9
  - @hubpav/hwio-web-worker@0.10.9

## 0.10.8

### Patch Changes

- 01efae7: HWioCookieConsent: on a visit without a stored choice the banner is part of the page's first paint. A static inline bootstrap (`consentReveal`, hashed like the others, in `hwioInlineHashes`) right behind the banner's markup lifts `hidden` when neither consent cookie exists; until now the consent runtime did it after its module requests, so the banner (on a phone the page's largest block of text, and with it the LCP) appeared late. The runtime still decides everything else and carries the state across a view-transition swap. The banner is no longer exempt from the font gate, so it never shows before its font is ready.
- Updated dependencies [01efae7]
- Updated dependencies [69d81fd]
- Updated dependencies [6dad5a9]
  - @hubpav/hwio-web-runtime@0.10.8
  - @hubpav/hwio-brand@0.10.8
  - @hubpav/hwio-web-worker@0.10.8

## 0.10.7

### Patch Changes

- d8fe4d6: HWioButton: an external link always shows the external glyph. Before, `arrow` suppressed it, so a primary call to action that opens a new tab (academy's "Book meeting", and HWioCtaBand, HWioHeroSplit or HWioChoiceCards with an external lead button) gave no sign of it. The glyph now takes the arrow's place; `externalIcon={false}` still turns it off.
- @hubpav/hwio-brand@0.10.7
  - @hubpav/hwio-web-runtime@0.10.7
  - @hubpav/hwio-web-worker@0.10.7

## 0.10.6

### Patch Changes

- d538265: HWioHeader: a CTA with its own icon (the store's bag) no longer shows the external-link arrow beside its full label from 2xl; the icon already says where it goes.
- @hubpav/hwio-brand@0.10.6
  - @hubpav/hwio-web-runtime@0.10.6
  - @hubpav/hwio-web-worker@0.10.6

## 0.10.5

### Patch Changes

- 0b93c9a: HWioFooterSites: the middle dots between the HARDWARIO websites show from 640 px; on a phone the names wrap with a wider gap, so no line ends on a dot and no name stands alone after one.
- @hubpav/hwio-brand@0.10.5
  - @hubpav/hwio-web-runtime@0.10.5
  - @hubpav/hwio-web-worker@0.10.5

## 0.10.4

### Patch Changes

- 31131c9: Hover in the header is instant, like a native menu: the bar's items, the language dropdown's rows and everything in a mega panel switch their fill and colour without a fade. DaisyUI's 200 ms fade-out kept the item just passed glowing while the pointer was already on the next one.
- @hubpav/hwio-brand@0.10.4
  - @hubpav/hwio-web-runtime@0.10.4
  - @hubpav/hwio-web-worker@0.10.4

## 0.10.3

### Patch Changes

- Updated dependencies [35ce8e9]
  - @hubpav/hwio-web-runtime@0.10.3
  - @hubpav/hwio-brand@0.10.3
  - @hubpav/hwio-web-worker@0.10.3

## 0.10.2

### Patch Changes

- f0c894e: The small-screen menu labels the language pills with `labels.languages` ("Language", localized by the site) above them (owner, 2026-11-03); the pills' nav keeps the same accessible name.
- @hubpav/hwio-brand@0.10.2
  - @hubpav/hwio-web-runtime@0.10.2
  - @hubpav/hwio-web-worker@0.10.2

## 0.10.1

### Patch Changes

- 467079e: In the small-screen menu a group's chevron sits right after its label instead of at the far edge of the sheet (owner, 2026-11-03: "too distant"); the whole row still opens the group.
- Updated dependencies [467079e]
  - @hubpav/hwio-web-runtime@0.10.1
  - @hubpav/hwio-brand@0.10.1
  - @hubpav/hwio-web-worker@0.10.1

## 0.10.0

### Minor Changes

- 979d6aa: HWioHeader's small-screen menu is rebuilt (owner, 2026-11-02: "the close icon is not in the same position as hamburger icon, and it weirdly flickers when opening / closing, influencing e.g. image size in the main area"). The DaisyUI drawer is replaced by one toggle in the bar that turns from the menu icon into the close icon in place, and a sheet that opens directly under the bar, full width, scrolling inside itself. The nav runtime locks the page where it is: the root's overflow is hidden with the scrollbar's width kept as padding, and the body goes back to `overflow: visible` while locked, so the sticky header stays and nothing reflows (the drawer widened the layout by the scrollbar's width and scrolled the page to the top). Focus moves to the first item without scrolling and back to the toggle on close; the page behind is inert; the toggle, Escape, a followed link, another popup and a resize to the desktop layout close the menu; the toggle's label follows its state (`labels.menu` / `labels.close`). The bar is solid while the sheet is open. The default `id` is now `hwio-nav-menu`. Markup hooks: `[data-hwio-menu-toggle]`, `[data-hwio-menu-panel]`, `.hwio-mobile-menu`, `html.hwio-scroll-lock`; `[data-hwio-drawer-toggle]` and the drawer checkbox are gone.

### Patch Changes

- Updated dependencies [979d6aa]
  - @hubpav/hwio-web-runtime@0.10.0
  - @hubpav/hwio-brand@0.10.0
  - @hubpav/hwio-web-worker@0.10.0

## 0.9.1

### Patch Changes

- Updated dependencies [52c6bf2]
  - @hubpav/hwio-web-runtime@0.9.1
  - @hubpav/hwio-brand@0.9.1
  - @hubpav/hwio-web-worker@0.9.1

## 0.9.0

### Minor Changes

- 21a664e: The relaunch's site-level fixes (owner's review of the www and Engineering mocks, 2026-10-30) move into the system, so www and Engineering can drop their overrides when they adopt this version.

  - **Header popups close properly (accessibility).** The language dropdown (`HWioLanguageSwitcher`, now `details[data-hwio-dropdown]`) closes on a click outside, on Escape (focus back on its summary), when focus leaves it and when another popup opens; opening it closes an open mega panel. HWioHeader's mega panels and drawer join the same one-popup-at-a-time protocol (`hwio:popupopen`, new `@hubpav/hwio-web-runtime/popup`). New runtime `/dropdown`. Also fixed: on hover devices the click that followed a hover-open closed the mega panel again; it now keeps it open, the next click closes it.
  - **Quiet header utilities.** HWioHeader's theme toggle and language switcher carry `.hwio-utility`: the nav's weight (Regular), 15 px (14 px with `navDensity="tight"` from 1280 to 1535 px), 80 % ink, the nav hover colour, the toggle icon at 18 px, the chevron at half opacity. A CTA with an icon (the store) collapses to the icon alone below 2xl; its external glyph now shows only beside the full label (`HWioButton` gains `externalIcon`).
  - **Menu panels.** New `HWioMegaLinks` for `mega:<key>` slots: caps group title in Gray, an optional "all" link, labels that never wrap, descriptions 13 px Regular Gray balanced (`.hwio-menu-desc`), optional product thumbnails with the product shadow, and a fixed column count (no switch to three columns at 2xl). The drawer's second lines use `.hwio-menu-desc` too (were 12 px at 70 % opacity).
  - **Footer bottom line.** Copyright and tagline centred together with a middle dot between them; stacked and centred without the dot on phones.
  - **Fail-safe motion.** Scroll reveal hides content only after the reveal runtime has started (`html.hwio-reveal-on`; was `.js`, set before paint, so a failed script left sections invisible). Hiding is instant, revealing eases in once; `data-hwio-reveal-delay` staggers (applied through the CSSOM); `--hwio-reveal-duration` and `--hwio-reveal-travel` calm it per page; threshold 0 so tall sections reveal. New `HWioReveal` starts it (renders nothing). Count-up per figure (`data-hwio-count`, `-from`, `-template`, `-group`) ending on the exact server text, pure logic in `/count-core` with tests; the stats band's `data-hwio-counter` is unchanged. Hero entrance `.hwio-enter` / `.hwio-enter-media` (CSS only, after the font gate; HWioHeroSplit `enter`). Arrow nudge `.hwio-arrow` (HWioButton's arrow carries it). New runtime `/iso` and component `HWioIsoScene`: an isometric scene from the Brand Guidelines' kit builds itself once in view (`.iso-object`, `.iso-trace`, `.iso-pad`, `.iso-radio`), with the kit's dark-theme colours. Everything shows its final state under `prefers-reduced-motion`.
  - **Components that recur.** `HWioKeyFigure` (the one gradient key figure, optional count-up), `HWioStoryCard` (field photograph under the guidelines' scrim, caps kicker, linked card), `HWioApplicationTile` (photo or cut-out, row on phones, optional references and reveal), `HWioCutout` (product cut-out with the one shadow recipe, common baseline and floor, Panel or plain ground, optional isometric backdrop), `HWioPhoto`. New classes `.hwio-product-shadow`, `.hwio-product-floor`, `.hwio-cutout-ground`, `.hwio-backdrop*`, `.hwio-scrim`, `.hwio-card-link` / `.hwio-card-title`, `.hwio-role-heading|subheading|title`, `.hwio-key-figure`.
  - **Change requests, opt-in.** `.hwio-grad` (CR-8: up to two key words of a hero H1 in the figure gradient instead of a key figure) and `.hwio-h1-long` / HWioHeroSplit `titleSize="long"` (CR-7: a long H1 at 36 / 44 / 48 / 52 px) are pending the Brand Guidelines. Gradient type now clears the fill (`-webkit-text-fill-color`), not `color`, so a theme without the gradient (er3o) shows plain text.

### Patch Changes

- db79337: Forms on the brand type scale: field labels (`.fieldset-legend`, as HWioFormField renders them) 15 px in the label weight (Bold), field text (`.input`, `.select`, `.textarea`) 16 px, instead of DaisyUI's 12 px Semibold labels and 14 px fields, which sat below the body text and let iPhones zoom into a focused field (owner, 2026-11-01). Sites that carried this rule locally can drop it.
- Updated dependencies [21a664e]
  - @hubpav/hwio-web-runtime@0.9.0
  - @hubpav/hwio-brand@0.9.0
  - @hubpav/hwio-web-worker@0.9.0

## 0.8.0

### Minor Changes

- 7c79d04: The HARDWARIO themes follow the Brand Guidelines HBG.261028.01 revision 4 (issued 2026-10-30), which are now the master for the web.

  - `@hubpav/hwio-brand`: `brand.json` carries the guidelines' palette under their names (Red, Blue, Navy, Sky, Gray, Ink, Panel, Mist, Hairline, Green, Amber and the dark-mode set of D35), the gradient and its figure variants (D1, D23, D33; on the dark ground the light red to Sky, D44), the web grid (12 columns, 1 280 px, 24 px gutters), breakpoints, motion timings, icon and chart rules (on white Blue, Sky, Gray with a Navy highlight, Sky marks labelled in Ink or outlined 1 px in Blue; on dark grounds Sky, Blue, the light gray with a White highlight and light red failures, D44). Themes pick a typography preset and a layout preset; `hwio` uses the guidelines' web type scale (H1 60-72 px Bold, H2 40-48 px and H3 28-32 px Semibold, kicker 13 px Bold caps, body 16 px; line heights 1.2 / 1.3 / 1.4 at least; no Medium), `er3o` keeps direction A unchanged. `hwio`: primary Blue `#016ad4` (was Navy, R1), secondary Navy, neutrals Panel `#f7f7f7` and Hairline, status Green, Amber, Red and Info in Blue, secondary text in Gray. `hwio-dark`: D35 (ground `#16161d`, Ink surfaces, White text, light gray secondary text, Sky primary and links, light red accent, light status colours). New `scripts/contrast.mjs` and a test that computes every theme's text/background pairs. DESIGN.md regenerated.
  - `@hubpav/hwio-ui`: theme files carry `--hwio-type-*`, `--hwio-weight-*`, `--hwio-gradient*`, `--hwio-chart-*`, `--hwio-motion-*`, `--hwio-icon`, `--hwio-text-secondary` and the grid variables; `styles.css`, `prose.css` and the components read them, with the previous values as fallbacks, so `er3o` renders unchanged. Kickers are caps on the HARDWARIO themes, light gray on Ink; header nav Regular, labels Bold, icons Navy (White in dark); the reveal runs 400 ms; the consent texts drop their 80 % opacity (the policy link reached only 3.7:1); DaisyUI table heads in secondary text (were 4.1:1). New classes `hwio-caption`, `hwio-figure`, `hwio-icon`, `hwio-icon-tile`, `hwio-link`, `hwio-note`, `hwio-weight-*`, `hwio-choice-title`. Sites adopt this version with their relaunch; a site's own `--hwio-container: 1280px` override narrows the guidelines' grid and should be dropped then.

### Patch Changes

- Updated dependencies [7c79d04]
  - @hubpav/hwio-brand@0.8.0
  - @hubpav/hwio-web-runtime@0.8.0
  - @hubpav/hwio-web-worker@0.8.0

## 0.7.11

### Patch Changes

- Updated dependencies [09ff06e]
  - @hubpav/hwio-web-runtime@0.7.11
  - @hubpav/hwio-brand@0.7.11
  - @hubpav/hwio-web-worker@0.7.11

## 0.7.10

### Patch Changes

- 1793880: `HWioHeader` takes `navDensity="tight"` (with `desktopFrom="xl"`): from 1280 to 1535 px, where the container is still 1280 px wide while the full nav and CTAs show, nav labels drop from 15 to 14 px and item padding from 12 to 8 px, and the current-page bar follows the padding. Long SK/PL/CS navs then fit without sideways scroll. The default (`'default'`) renders exactly as before; the stylesheet gains one inert `@media` rule.
- @hubpav/hwio-brand@0.7.10
  - @hubpav/hwio-web-runtime@0.7.10
  - @hubpav/hwio-web-worker@0.7.10

## 0.7.9

### Patch Changes

- 0b75426: `hwioUi()` limits Tailwind's scan of the package components to the ones the site imports (directly, through another component, from a local workspace package, or under the entry stylesheet's own `@source` directories), so pages no longer carry DaisyUI and utility rules for components they never render. Per-page CSS shrinks by 0.3–2.9 KB gzipped (3–22 KB raw) on the current sites. It falls back to scanning every component when it finds no import or an import path it cannot read literally; `hwioUi({ componentCss: 'all' })` turns it off.
- Updated dependencies [0737cef]
  - @hubpav/hwio-brand@0.7.9
  - @hubpav/hwio-web-runtime@0.7.9
  - @hubpav/hwio-web-worker@0.7.9

## 0.7.8

### Patch Changes

- 1aaf2ad: Phone overflow safety net for every site. Grids in HWioHeroSplit, HWioContactSection, HWioSectionHeader, HWioChoiceCards, HWioFeatureGrid, HWioPricingTiers, HWioProcessSteps, HWioStatsBand and the HWioHubSpotForm grid get an explicit one-column phone track (an implicit track grew to its widest unbreakable content and pushed the page sideways) and `minmax(0, …)` desktop tracks. Below 40rem, h1–h3 hyphenate long words, `main` breaks tokens longer than the line, and a `.btn` label wider than its column wraps onto a second line. New utility `hwio-hyphenate` for narrow cells (hyphenation for words of 10+ letters, `overflow-wrap: anywhere` as the fallback). The utility needs five letters on each side of a hyphen (`hyphenate-limit-chars: 10 5 5` plus the `-webkit-hyphenate-limit-*` pair Safari reads), so brand names under 10 letters never split; with 0.7.7's 4-letter WebKit minimum Safari could render "HARD-WARIO". HWioFooter uses the utility.
- @hubpav/hwio-brand@0.7.8
  - @hubpav/hwio-web-runtime@0.7.8
  - @hubpav/hwio-web-worker@0.7.8

## 0.7.7

### Patch Changes

- ecbb3d4: Mobile overflow fixes. HWioFooter: long words in the link columns hyphenate instead of overflowing (German labels such as "Datenschutzerklärung" and "Rechtsdokumente" were wider than a column on phones and at 1024 px, which scrolled the page sideways on www, engineering, studio and academy). Turnstile runtime: a slot narrower than 300 px gets the compact widget (150 × 140 px) instead of the fixed 300 px one, which ran past the screen in phone-width cards and columns; a `data-size` on the container still wins.
- Updated dependencies [ecbb3d4]
  - @hubpav/hwio-web-runtime@0.7.7
  - @hubpav/hwio-brand@0.7.7
  - @hubpav/hwio-web-worker@0.7.7

## 0.7.6

### Patch Changes

- Updated dependencies [1c8fd49]
  - @hubpav/hwio-brand@0.7.6
  - @hubpav/hwio-web-runtime@0.7.6
  - @hubpav/hwio-web-worker@0.7.6

## 0.7.5

### Patch Changes

- 9df9338: `@hubpav/hwio-web-runtime` forms: click ids (`gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, `li_fat_id`) and UTM parameters read from the current page URL are sent with a form submission only when marketing consent is granted (owner decision 2026-10-08). Until now they travelled with every submission, consent or not; the stored `hwio_attribution` copy, the referrer and `hubspotutk` already needed marketing consent and `ga_client_id` statistics consent, and that stays as it was. The gating is a pure, unit-tested `hwioSubmitAttribution()` in `/forms-core`.
- Updated dependencies [9df9338]
  - @hubpav/hwio-web-runtime@0.7.5
  - @hubpav/hwio-brand@0.7.5
  - @hubpav/hwio-web-worker@0.7.5

## 0.7.4

### Patch Changes

- 8ea4a97: `HWioFooter`: the `social[].icon` type accepts `'facebook'`, which `HWioIcon` has drawn since 0.6.0 (www.enerooo.cz passes it; `astro check` reported ts(2322)). Types only; the rendered output is unchanged.
- Updated dependencies [8ea4a97]
  - @hubpav/hwio-brand@0.7.4
  - @hubpav/hwio-web-runtime@0.7.4
  - @hubpav/hwio-web-worker@0.7.4

## 0.7.3

### Patch Changes

- 56cc114: `@hubpav/hwio-ui`: DaisyUI 5.7.47 (0.7.2) fills pressed buttons, so `HWioThemeToggle` (a ghost button with `aria-pressed="true"` in dark mode) showed a filled square on every site's dark theme. Ghost buttons with `aria-pressed` or `aria-checked` keep the transparent ground at rest again; hover and focus tint them as before (computed backgrounds now match DaisyUI 5.7.28 in all four states on `hwio`, `hwio-dark` and `er3o`).
- Updated dependencies [56cc114]
  - @hubpav/hwio-brand@0.7.3
  - @hubpav/hwio-web-runtime@0.7.3
  - @hubpav/hwio-web-worker@0.7.3

## 0.7.2

### Patch Changes

- 4d16a18: CSP collector, GTM origins and DaisyUI 5.7.47 (found in the 2026-10-01 infrastructure review).

  - `@hubpav/hwio-web-worker`: the `/csp-report` collector cut every body to 8 KB before `JSON.parse`, so Chrome's batched Reporting API posts (`application/reports+json`, up to ~100 KB) were logged as `parse: failed` and lost. It now reads up to 256 KB, accepts both the Reporting API batch and the legacy `report-uri` body (`hwioParseCspReports`), merges identical violations with a count and logs one compact line per distinct violation (`kind: "csp-report"`, directive, blocked, document, source, line, column, disposition, sample, count, ua). URLs keep origin and path only, so query strings (form fields, click ids) never reach Workers Logs.
  - `@hubpav/hwio-web-worker`: the `gtm` CSP preset follows Google's tag CSP guide for GA4 with Ads features: `connect-src` adds `https://*.google.com` (covers `analytics.google.com/g/collect`, which `*.analytics.google.com` does not match), the country Google domains (`googleTlds`, default cz, sk, de, at, ch, pl; `www.google.<tld>/ads/ga-audiences`), `https://*.g.doubleclick.net` and `https://pagead2.googlesyndication.com`. Production reports showed both Google calls blocked.
  - `@hubpav/hwio-ui`: DaisyUI 5.7.28 to 5.7.47. DaisyUI now paints a menu link with `aria-current` like `.menu-active`; the header's current nav item (and the drawer row) keeps its own label colour and bar instead of a dark fill. Buttons with `aria-current` (the current pill in `HWioLanguageSwitcher`'s pills variant) take DaisyUI's pressed state, 5 % darker. Checkbox ticks are re-centred by DaisyUI.

- Updated dependencies [4d16a18]
  - @hubpav/hwio-web-worker@0.7.2
  - @hubpav/hwio-brand@0.7.2
  - @hubpav/hwio-web-runtime@0.7.2

## 0.7.1

### Patch Changes

- afdacd4: HWioHeader accessibility and reflow fixes (defects verified on www.hardwario.com, 2026-09-07). The drawer trigger and its close control are real buttons (`data-hwio-drawer-toggle`) instead of `label[role=button]`, so Enter and Space open and close the menu (WCAG 2.1.1); the nav runtime keeps `aria-expanded` in sync, moves focus to the panel's first control on open and back to the trigger on close, Escape closes, and the CSS-only checkbox leaves the tab order and the accessibility tree. Focusable items inside `.menu` (header nav, drawer, the language dropdown) get the system's 2 px `secondary` focus ring back, which DaisyUI had set to `outline-style: none` (WCAG 2.4.7). Below `sm` the bar hides the language dropdown (the drawer already carries the pills), so logo, theme toggle and the 48 px trigger fit a 320 px viewport with no horizontal overflow or clipped hamburger (WCAG 1.4.10).
- Updated dependencies [afdacd4]
  - @hubpav/hwio-web-runtime@0.7.1
  - @hubpav/hwio-brand@0.7.1
  - @hubpav/hwio-web-worker@0.7.1

## 0.7.0

### Minor Changes

- df685b7: Design context, preview deployments and an accessibility gate for the 2026 redesign program (owner rulings R13 to R16, website-admin `DESIGN-SYSTEM.md`).

  - `@hubpav/hwio-brand`: `typography` and `rhythm` token blocks mirror the ramp implemented in `hwio-ui/styles.css` (a test fails when they drift); `dist/design/<theme>.md` is a generated DESIGN.md (impeccable format) per light theme, exported as `@hubpav/hwio-brand/design/<theme>.md`; the repo root `DESIGN.md` is the `hwio` copy. Dark themes lift `secondary` to the light brand blue like `primary` (R10): prose links on the night ground were 3.7:1. The `er3o` theme gains `--hwio-link` (its text teal) and `--hwio-kicker-on-neutral` (its green) so link buttons, prose links and kickers on neutral panels clear AA.
  - `@hubpav/hwio-ui`: `.label` and inactive `.tab` text at 78 % of the text colour instead of DaisyUI's 60 and 50 % (R5, AA at 14 px); `.btn-link` and `.hwio-prose a` read `--hwio-link` with the previous roles as fallback.
  - `@hubpav/hwio-web-worker`: `hwioWorker` treats `*.workers.dev` hosts (`previewHosts`) as preview deployments: no canonical-host redirect there and `X-Robots-Tag: noindex, nofollow` on every response. `hwioRenderHeadersFile({ previewNoindex: true })` adds the same header as a host-scoped `_headers` rule for sites whose Worker does not run for HTML.
  - Catalog: `preview_urls` on; axe accessibility test (serious and critical fail) and an impeccable detector scan (report-only) in CI.

### Patch Changes

- Updated dependencies [df685b7]
  - @hubpav/hwio-brand@0.7.0
  - @hubpav/hwio-web-runtime@0.7.0
  - @hubpav/hwio-web-worker@0.7.0

## 0.6.6

### Patch Changes

- 2776cf0: `HWioHeader`: the current-page bar now sits on the header's bottom edge (nav items span the bar's height) and the current label colour wins over the default link colour.
  - @hubpav/hwio-brand@0.6.6
  - @hubpav/hwio-web-runtime@0.6.6
  - @hubpav/hwio-web-worker@0.6.6

## 0.6.5

### Patch Changes

- 2f034d1: `HWioHeader`: the current page's nav item is marked with a coloured label and a 2px bar on the header's bottom edge (`--hwio-nav-active`, default the primary colour; the `er3o` theme uses ENEROOO's blue `#296ea7`). Registry: the HARDWARIO LinkedIn link is `https://www.linkedin.com/company/hardwario/`.
- Updated dependencies [2f034d1]
  - @hubpav/hwio-brand@0.6.5
  - @hubpav/hwio-web-runtime@0.6.5
  - @hubpav/hwio-web-worker@0.6.5

## 0.6.4

### Patch Changes

- 5661ba4: Theme `er3o`: the filled primary button dims on hover (`brightness(0.92)`); DaisyUI's hover only changes `background-color`, which the CTA gradient image covered, so the button showed no hover state.
  - @hubpav/hwio-brand@0.6.4
  - @hubpav/hwio-web-runtime@0.6.4
  - @hubpav/hwio-web-worker@0.6.4

## 0.6.3

### Patch Changes

- 9f0b548: Footer link hover colour is themed: `--hwio-footer-hover` (default the accent). The `er3o` theme sets white, because its accent is a dark teal that vanished on the graphite footer.
- Updated dependencies [9f0b548]
  - @hubpav/hwio-brand@0.6.3
  - @hubpav/hwio-web-runtime@0.6.3
  - @hubpav/hwio-web-worker@0.6.3

## 0.6.2

### Patch Changes

- 1dbf42e: Theme `er3o`: the CTA gradient applies only to the filled `btn-primary`; outline, ghost and link variants keep a transparent background (the consent banner's "Odmítnout" was gradient-on-gradient), and the outline button uses the AA teal accent for text and border. `HWioCookieConsent`: the policy link is `link-accent` (AA on every theme; `link-secondary` was the 2.0:1 green on enerooo).
  - @hubpav/hwio-brand@0.6.2
  - @hubpav/hwio-web-runtime@0.6.2
  - @hubpav/hwio-web-worker@0.6.2

## 0.6.1

### Patch Changes

- 4dcc256: Accessibility: `HWioLanguageSwitcher`'s dropdown button names itself with visually hidden text ("Language: EN") instead of an `aria-label` that hid the visible code (WCAG 2.5.3); `HWioFormField` controls point at their legend with `aria-labelledby`, so every input, select and textarea has an accessible name.

  Contrast: kickers and eyebrows on neutral (dark) sections use the lighter rose `#fb7185` (5.6:1 on the neutral surface, 4.9:1 on its cards) instead of `#f43f5e`, which failed WCAG AA at 4.1:1 and 3.6:1.

  - @hubpav/hwio-brand@0.6.1
  - @hubpav/hwio-web-runtime@0.6.1
  - @hubpav/hwio-web-worker@0.6.1

## 0.6.0

### Minor Changes

- f5bc02d: `HWioHeader` mega items: the `mega:<key>` slot now opens as a full-width panel under the bar (hover with intent on pointer devices, click, ArrowDown into the panel; Escape, outside click and focus leaving close it; one panel at a time), driven by the nav runtime. A mega item's `children` render as a collapsible group in the drawer, where the panel is not shown; a child's optional `description` is a second, muted line. The former anchored dropdown is gone.

### Patch Changes

- 36794e1: - `hwioUi()` copies only the font families the site uses into `/fonts` (`fonts` option, default `['inter']`); the Poppins files no longer ship with every HARDWARIO site.
  - A form whose Turnstile widget produced no token (blocked script, unsupported browser, timeout) shows the error status and does not send the request; `HWioHubSpotForm` accepts an optional `labels.turnstile` message for it.
  - `HWioContactSection`: the phone number never breaks across lines on narrow screens.
  - Registry: hardwario.engineering carries the cross-site footer strip again (owner lifted the 2026-07-19 exemption on 2026-09-06).
  - `HWioIcon`: `facebook` (enerooo's footer).
  - Theme `er3o`: `neutral` is the ENEROOO footer graphite `#404040` (the production footer's black at 75 percent over white), owner ruling 2026-09-06.
- Updated dependencies [f5bc02d]
- Updated dependencies [36794e1]
  - @hubpav/hwio-web-runtime@0.6.0
  - @hubpav/hwio-brand@0.6.0
  - @hubpav/hwio-web-worker@0.6.0

## 0.5.0

### Minor Changes

- f1c41ff: Owner decision 2026-09-06: light is the default theme on every site regardless of the OS setting; dark applies only when the visitor chose it. The choice is remembered without a consent gate (a user-requested display preference): localStorage on every site and, where the site declares `themeCookieDomain` in `hwioHtmlAttrs`, a first-party `hwio_theme` cookie shared across that domain (www, docs, stem on .hardwario.com). The consent runtime no longer clears theme keys; `hwio-dark` no longer claims `prefersdark`; the system-scheme media twins are gone.

### Patch Changes

- 375ebe3: HWioHeader: one language control everywhere (the desktop dropdown; pills only inside the drawer). The `languageVariant` prop added in 0.4.0 is removed (owner rule: keep component variations to a minimum).
- Updated dependencies [f1c41ff]
  - @hubpav/hwio-web-runtime@0.5.0
  - @hubpav/hwio-brand@0.5.0
  - @hubpav/hwio-web-worker@0.5.0

## 0.4.0

### Patch Changes

- 0d4868c: HWioHeader `languageVariant` (inline pills for two-language sites); HWioPricingTiers `pricePrefix` and `period` around the amount; HWioFaq answers may be an array of paragraphs.
- e75d628: The theme bootstrap always stamps `data-theme` (stored choice, else the system scheme) so non-default DaisyUI themes such as `hwio-forestry` apply and dark rules match on the attribute alone; the runtime follows `prefers-color-scheme` changes when no choice is stored. Pricing badges stay on one line.
- Updated dependencies [e75d628]
  - @hubpav/hwio-web-runtime@0.4.0
  - @hubpav/hwio-brand@0.4.0
  - @hubpav/hwio-web-worker@0.4.0

## 0.3.0

### Minor Changes

- 48a2fa6: HWioHeader CTAs accept an `icon` and collapse to the icon alone below 2xl (label becomes the aria-label; the store button rule). HWioPricingTiers tiers take an `eyebrow`. HWioLogoStrip logos take a `size` step (xs to xl). HWioHeader takes `desktopFrom` (lg default, xl) so long navs keep the drawer up to 1279 px.

### Patch Changes

- @hubpav/hwio-brand@0.3.0
- @hubpav/hwio-web-runtime@0.3.0
- @hubpav/hwio-web-worker@0.3.0

## 0.2.0

### Minor Changes

- 3bd781e: Owner ruling R10 (2026-09-06): the dark themes lift `primary` to the light brand blue (`#009cfa`) with dark content (6.5:1 on the night surfaces); `hwio-forestry-dark` likewise to `forestry-light`. Filled, outline and ghost primary buttons, badges and links are now legible in dark mode without per-variant overrides (the 0.1.5 outline rule is removed).

### Patch Changes

- Updated dependencies [3bd781e]
  - @hubpav/hwio-brand@0.2.0
  - @hubpav/hwio-web-runtime@0.2.0
  - @hubpav/hwio-web-worker@0.2.0

## 0.1.5

### Patch Changes

- ec10633: `.hwio-logo-grey` inverts in system dark mode too (previously only with an explicit dark data-theme).
- db6aa92: Dark themes: outline and ghost primary buttons use the light brand blue (navy text was unreadable on the night surfaces), in both the explicit-theme and system-preference cases.
  - @hubpav/hwio-brand@0.1.5
  - @hubpav/hwio-web-runtime@0.1.5
  - @hubpav/hwio-web-worker@0.1.5

## 0.1.4

### Patch Changes

- bf3b72c: `.hwio-btn-inverse` uses the neutral pair, so it stays light on dark surfaces in the dark theme too.
- 19cf0f0: HWioProcessSteps: optional `number` per item renders the copy's own ordinal ("01") instead of the index.
  - @hubpav/hwio-brand@0.1.4
  - @hubpav/hwio-web-runtime@0.1.4
  - @hubpav/hwio-web-worker@0.1.4

## 0.1.3

### Patch Changes

- e035e63: HWioHeader: the desktop nav never wraps (nowrap, tighter item spacing).
- d66fd46: HWioLanguageSwitcher: pills show the language code (label as title/aria-label); dropdown items show code and name.
  - @hubpav/hwio-brand@0.1.3
  - @hubpav/hwio-web-runtime@0.1.3
  - @hubpav/hwio-web-worker@0.1.3

## 0.1.2

### Patch Changes

- 99232a8: HWioStatsBand supports five items in one row.
  - @hubpav/hwio-brand@0.1.2
  - @hubpav/hwio-web-runtime@0.1.2
  - @hubpav/hwio-web-worker@0.1.2

## 0.1.1

### Patch Changes

- a3545be: `.container` is an unlayered rule so the theme width (`--hwio-container`) beats Tailwind's breakpoint caps on every viewport.
- c5a5e2a: HWioFooter and HWioFooterSites set their link colours explicitly instead of inheriting, so a site-wide anchor colour rule cannot turn the footer red.
- 1906d63: Type declaration for the `hwioUi()` integration entry (`@hubpav/hwio-ui/integration`).
  - @hubpav/hwio-brand@0.1.1
  - @hubpav/hwio-web-runtime@0.1.1
  - @hubpav/hwio-web-worker@0.1.1

## 0.1.0

### Minor Changes

- 070b713: First release of the HARDWARIO web design system (direction A, owner rulings R1 to R9 of 2026-09-05): brand tokens and generated DaisyUI themes (`hwio`, `hwio-dark`, `hwio-forestry`, `er3o`), the Tailwind 4 entry stylesheet, thirty `HWio*` Astro components, the framework-free web runtime (consent with Consent Mode v2 and legacy-cookie migration, HubSpot forms with Turnstile, attribution, theme, tracking, behaviours) and the Cloudflare Worker handler with the `_headers` builder. Pre-1.0: the component API may still change between minors.

### Patch Changes

- Updated dependencies [070b713]
  - @hubpav/hwio-brand@0.1.0
  - @hubpav/hwio-web-runtime@0.1.0
  - @hubpav/hwio-web-worker@0.1.0

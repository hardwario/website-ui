# @hubpav/hwio-web-runtime

## 0.27.6

No changes in this release.

## 0.27.5

### Patch Changes

- 96cbbe8: Headings on phones from 375 px: words of 13 and 14 letters stay whole (a bound preposition counts as letters, so "i produkujemy" was split). Mega menu by keyboard: Tab goes from an open item into its panel and from the last link to the next item of the bar, as the eye reads it; before, it went through the whole header first. Form fields: the star of a required field stays behind the last word when the label wraps; it jumped to the right edge. Cookie settings works with the two-button banner (`variant="simple"`): it has no dialog, so the button did nothing; now it shows the banner again, a choice or Escape hides it, and the focus goes back to the button. Small-screen menu: the sheet reaches the lower edge of the screen (a 1 px strip of the page showed), and the chosen language has the corners of the brand's buttons instead of a square block. Story card: a title too long for its photograph makes the card taller instead of losing its first lines (seen at 320 px). Pricing tiers: the badge goes under the name and the button keeps its padding where three cards stand side by side on a tablet.

## 0.27.4

No changes in this release.

## 0.27.3

No changes in this release.

## 0.27.2

### Patch Changes

- a6bb76e: The bar of a phone's browser (`theme-color`) takes the ground of the page in the theme in effect. A site no longer needs a colour per `prefers-color-scheme`: on a phone in dark mode that put a black bar over our pages, which are light by default.
- a6bb76e: A link typed into a `type="url"` field without its scheme ("drive.google.com/…") gets `https://` when the visitor leaves the field; the browser used to refuse it and keep the form from being sent.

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

No changes in this release.

## 0.20.0

No changes in this release.

## 0.19.2

No changes in this release.

## 0.19.1

No changes in this release.

## 0.19.0

No changes in this release.

## 0.18.1

No changes in this release.

## 0.18.0

No changes in this release.

## 0.17.1

No changes in this release.

## 0.17.0

### Minor Changes

- 4ea0aa0: Forms can confirm a successful submit with a panel in place of the form instead of a line under the button. A form opts in with `data-hs-success-title` (`labels.successTitle` on `HWioHubSpotForm`); on success the runtime sets `data-hs-state="success"` on the form, puts `<div class="hwio-form-done" data-hs-done role="status" tabindex="-1">` in as its first child (a decorative check disc, the title, `data-hs-success-msg` as the text, labelled and described by them), hides every other child (styles.css), focuses the panel without scrolling and scrolls it to the middle of the viewport (smoothly; at once under `prefers-reduced-motion`). With `data-hs-again-label` (`labels.again`) the panel has a ghost button that removes the state and the panel and puts the focus in the first field. Copy comes from the attributes through `textContent`; the status line stays empty for these forms. The look follows the Brand Guidelines' status messages: the success disc and Ink text on a 12 % tint of the success colour, in every theme. Forms without `data-hs-success-title` behave as before; `generate_lead` / `newsletter_signup` and the form reset are unchanged. Sites add the copy in their dictionaries (suggested wording in the web-runtime README).

## 0.16.0

### Minor Changes

- f41773e: Forms say why a submit failed and count every failure. The Turnstile widget renders with `appearance: 'interaction-only'`, so the box shows only when Turnstile needs the visitor's tick (a container `data-appearance` opts out), and its state is kept on the form. A submit while the box waits for a tick (or after the tick expired) ends at once with the new message `labels.turnstileMissing` on `HWioHubSpotForm` (`data-hs-turnstile-missing-msg`), which falls back to `labels.turnstile`, then to `labels.error`; a check that cannot run keeps `labels.turnstile`. Every failed attempt pushes `{ event: 'form_error', form_id, form_name, form_kind, trigger_location, page_path, error_reason, error_status }` to the dataLayer (not consent-gated, no field values), with `error_reason` one of `turnstile_missing`, `turnstile_pending`, `turnstile_unavailable`, `worker_4xx`, `worker_5xx`, `network`, `config`; `hwioSubmitForm` results carry the same `reason`. A Turnstile script that failed to load is now loaded again on the next attempt. Sites add the copy for `labels.turnstileMissing` in their dictionaries (wording in the web-runtime README).

## 0.15.1

No changes in this release.

## 0.15.0

No changes in this release.

## 0.14.1

No changes in this release.

## 0.14.0

No changes in this release.

## 0.13.1

No changes in this release.

## 0.13.0

No changes in this release.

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

No changes in this release.

## 0.10.8

### Patch Changes

- 01efae7: HWioCookieConsent: on a visit without a stored choice the banner is part of the page's first paint. A static inline bootstrap (`consentReveal`, hashed like the others, in `hwioInlineHashes`) right behind the banner's markup lifts `hidden` when neither consent cookie exists; until now the consent runtime did it after its module requests, so the banner (on a phone the page's largest block of text, and with it the LCP) appeared late. The runtime still decides everything else and carries the state across a view-transition swap. The banner is no longer exempt from the font gate, so it never shows before its font is ready.
- 69d81fd: Font gate: the page stays behind the gate until its faces have really loaded. The bootstrap runs in `<head>` before the page's styles, so it asked `document.fonts` for a family whose `@font-face` rules were not parsed yet; that resolves at once with nothing, and the gate opened about a second before the faces arrived on a slow connection (the page's boxes and pictures painted first, the text appeared later, and a face slower than three seconds would have shown the fallback and then swapped). It now waits until the family is declared (or the document has loaded), then asks for both samples; one timer of five seconds bounds the whole wait and pins the fallback as before. Sites with their own gate (www) are not affected. It also asks for every weight a family ships as a file of its own (enerooo's Poppins 400, 600 and 700), not only for 400, so a heading in a later weight no longer re-wraps the page.

## 0.10.7

No changes in this release.

## 0.10.6

No changes in this release.

## 0.10.5

No changes in this release.

## 0.10.4

No changes in this release.

## 0.10.3

### Patch Changes

- 35ce8e9: Mega panels follow the pointer more forgivingly (owner, 2026-11-03: the panel hid when leaving the bar slowly, and moving from Products to Applications hid it in between). Hover is tracked on the trigger's whole nav item, which spans the bar's full height down to the panel, instead of on the label button alone (34 px of a 72 px bar on www), and the grace period before a panel closes is 300 ms instead of 180 ms. Sites whose nav items meet (padding only, no gap between them) switch panels along the nav without ever closing one.

## 0.10.2

No changes in this release.

## 0.10.1

### Patch Changes

- 467079e: The small-screen menu no longer makes fixed layers and dialogs outside the header inert (owner, 2026-11-03: "in this mobile menu open view, i cannot click Accept all"). The cookie banner and its settings dialog sit above the sheet and stay clickable; the page content behind the sheet is still inert.

## 0.10.0

### Minor Changes

- 979d6aa: HWioHeader's small-screen menu is rebuilt (owner, 2026-11-02: "the close icon is not in the same position as hamburger icon, and it weirdly flickers when opening / closing, influencing e.g. image size in the main area"). The DaisyUI drawer is replaced by one toggle in the bar that turns from the menu icon into the close icon in place, and a sheet that opens directly under the bar, full width, scrolling inside itself. The nav runtime locks the page where it is: the root's overflow is hidden with the scrollbar's width kept as padding, and the body goes back to `overflow: visible` while locked, so the sticky header stays and nothing reflows (the drawer widened the layout by the scrollbar's width and scrolled the page to the top). Focus moves to the first item without scrolling and back to the toggle on close; the page behind is inert; the toggle, Escape, a followed link, another popup and a resize to the desktop layout close the menu; the toggle's label follows its state (`labels.menu` / `labels.close`). The bar is solid while the sheet is open. The default `id` is now `hwio-nav-menu`. Markup hooks: `[data-hwio-menu-toggle]`, `[data-hwio-menu-panel]`, `.hwio-mobile-menu`, `html.hwio-scroll-lock`; `[data-hwio-drawer-toggle]` and the drawer checkbox are gone.

## 0.9.1

### Patch Changes

- 52c6bf2: Turnstile follows a switch of the site theme: a widget rendered in light mode stayed light after the visitor
  switched to dark (and the other way round), because Turnstile cannot change a rendered widget's theme. The
  runtime now redraws every widget in the new scheme on `hwio:themechange`; the redrawn widget issues a fresh token.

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

## 0.8.0

No changes in this release.

## 0.7.11

### Patch Changes

- 09ff06e: The landing page's ad click ids and UTM parameters are remembered in memory (never written to the device) across Astro ClientRouter navigations, so a visitor who grants marketing consent on a later page, or sends a form there with marketing consent, keeps the ad attribution. `hwioRememberLandingAttribution()` runs in the forms runtime's bind; `hwioGetPageAttribution()` and `hwioCaptureAttribution()` include the remembered values first. Consent gating is unchanged.

## 0.7.10

No changes in this release.

## 0.7.9

No changes in this release.

## 0.7.8

No changes in this release.

## 0.7.7

### Patch Changes

- ecbb3d4: Mobile overflow fixes. HWioFooter: long words in the link columns hyphenate instead of overflowing (German labels such as "Datenschutzerklärung" and "Rechtsdokumente" were wider than a column on phones and at 1024 px, which scrolled the page sideways on www, engineering, studio and academy). Turnstile runtime: a slot narrower than 300 px gets the compact widget (150 × 140 px) instead of the fixed 300 px one, which ran past the screen in phone-width cards and columns; a `data-size` on the container still wins.

## 0.7.6

No changes in this release.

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

### Patch Changes

- afdacd4: HWioHeader accessibility and reflow fixes (defects verified on www.hardwario.com, 2026-09-07). The drawer trigger and its close control are real buttons (`data-hwio-drawer-toggle`) instead of `label[role=button]`, so Enter and Space open and close the menu (WCAG 2.1.1); the nav runtime keeps `aria-expanded` in sync, moves focus to the panel's first control on open and back to the trigger on close, Escape closes, and the CSS-only checkbox leaves the tab order and the accessibility tree. Focusable items inside `.menu` (header nav, drawer, the language dropdown) get the system's 2 px `secondary` focus ring back, which DaisyUI had set to `outline-style: none` (WCAG 2.4.7). Below `sm` the bar hides the language dropdown (the drawer already carries the pills), so logo, theme toggle and the 48 px trigger fit a 320 px viewport with no horizontal overflow or clipped hamburger (WCAG 1.4.10).

## 0.7.0

### Minor Changes

- df685b7: Design context, preview deployments and an accessibility gate for the 2026 redesign program (owner rulings R13 to R16, website-admin `DESIGN-SYSTEM.md`).

  - `@hubpav/hwio-brand`: `typography` and `rhythm` token blocks mirror the ramp implemented in `hwio-ui/styles.css` (a test fails when they drift); `dist/design/<theme>.md` is a generated DESIGN.md (impeccable format) per light theme, exported as `@hubpav/hwio-brand/design/<theme>.md`; the repo root `DESIGN.md` is the `hwio` copy. Dark themes lift `secondary` to the light brand blue like `primary` (R10): prose links on the night ground were 3.7:1. The `er3o` theme gains `--hwio-link` (its text teal) and `--hwio-kicker-on-neutral` (its green) so link buttons, prose links and kickers on neutral panels clear AA.
  - `@hubpav/hwio-ui`: `.label` and inactive `.tab` text at 78 % of the text colour instead of DaisyUI's 60 and 50 % (R5, AA at 14 px); `.btn-link` and `.hwio-prose a` read `--hwio-link` with the previous roles as fallback.
  - `@hubpav/hwio-web-worker`: `hwioWorker` treats `*.workers.dev` hosts (`previewHosts`) as preview deployments: no canonical-host redirect there and `X-Robots-Tag: noindex, nofollow` on every response. `hwioRenderHeadersFile({ previewNoindex: true })` adds the same header as a host-scoped `_headers` rule for sites whose Worker does not run for HTML.
  - Catalog: `preview_urls` on; axe accessibility test (serious and critical fail) and an impeccable detector scan (report-only) in CI.

## 0.6.6

## 0.6.5

## 0.6.4

## 0.6.3

## 0.6.2

## 0.6.1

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

## 0.5.0

### Minor Changes

- f1c41ff: Owner decision 2026-09-06: light is the default theme on every site regardless of the OS setting; dark applies only when the visitor chose it. The choice is remembered without a consent gate (a user-requested display preference): localStorage on every site and, where the site declares `themeCookieDomain` in `hwioHtmlAttrs`, a first-party `hwio_theme` cookie shared across that domain (www, docs, stem on .hardwario.com). The consent runtime no longer clears theme keys; `hwio-dark` no longer claims `prefersdark`; the system-scheme media twins are gone.

## 0.4.0

### Minor Changes

- e75d628: The theme bootstrap always stamps `data-theme` (stored choice, else the system scheme) so non-default DaisyUI themes such as `hwio-forestry` apply and dark rules match on the attribute alone; the runtime follows `prefers-color-scheme` changes when no choice is stored. Pricing badges stay on one line.

## 0.3.0

## 0.2.0

## 0.1.5

## 0.1.4

## 0.1.3

## 0.1.2

## 0.1.1

## 0.1.0

### Minor Changes

- 070b713: First release of the HARDWARIO web design system (direction A, owner rulings R1 to R9 of 2026-09-05): brand tokens and generated DaisyUI themes (`hwio`, `hwio-dark`, `hwio-forestry`, `er3o`), the Tailwind 4 entry stylesheet, thirty `HWio*` Astro components, the framework-free web runtime (consent with Consent Mode v2 and legacy-cookie migration, HubSpot forms with Turnstile, attribution, theme, tracking, behaviours) and the Cloudflare Worker handler with the `_headers` builder. Pre-1.0: the component API may still change between minors.

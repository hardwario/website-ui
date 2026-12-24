# website-ui

The HARDWARIO web design system. Public repo; four npm packages under the owner's scope plus a
private catalog. The program plan, owner rulings and rollout phases live in the private
`website-admin` repository (`DESIGN-SYSTEM.md`); this file is what an agent needs to work here.

## Packages

| Path | Package | What it owns |
|---|---|---|
| `packages/brand` | `@hubpav/hwio-brand` | `src/brand.json` is the source of truth: palette, theme roles (DaisyUI slots), shape, fonts, layout presets, sites registry, footer-strip rules. `npm run build` generates `dist/` (tokens.json, vars.css, docusaurus.css, fonts/*.css + woff2, sites.js). Zero dependencies. |
| `packages/ui` | `@hubpav/hwio-ui` | Astro components `src/components/HWio*.astro`, `styles.css` (Tailwind 4 entry with the DaisyUI plugin and `@source` for the components), `prose.css`, generated `themes/*.css`, `types.ts`, `schemas.ts`, `html.ts`, `integration.mjs` (`hwioUi()`). |
| `packages/web-runtime` | `@hubpav/hwio-web-runtime` | Framework-free browser modules (consent, forms, turnstile, attribution, theme, track, reveal, counter, nav, dropdown, popup, iso, accordion) and `inline` (static bootstrap scripts + SHA-256 hashes). Pure logic in `*-core.ts` is unit-tested with `node --test`. |
| `packages/web-worker` | `@hubpav/hwio-web-worker` | `hwioWorker()` fetch handler and the security-header / `_headers` builder. |
| `catalog` | private | Every component under every theme (`/<theme>/`, `/<theme>/<fixture>/`), Playwright visual regression, deployed noindex to https://ui.hardwario.com as Worker `website-ui-catalog` (Workers Builds trigger on `main`: root `/`, `npm ci && npm run build`, `npx wrangler deploy -c catalog/wrangler.jsonc`; the repo root is the build root because the catalog depends on the workspace packages). |

Generated files are committed (`packages/brand/dist` is not; it is rebuilt), so a token change
shows its downstream diff in `packages/ui/src/styles/themes/*.css`.

## Rules

- **Naming.** The HARDWARIO abbreviation is `hwio` (`HWio` in PascalCase), never `hw`. ENEROOO
  names use `er3o` / `ER3o`. Prefix component files and tags, exported types and functions,
  our CSS variables and classes (`--hwio-*`, `.hwio-*`), theme names, `data-hwio-*` attributes,
  globals and storage keys. Do not prefix props and slots. Kept as external contracts:
  `data-track` / `data-track-location`, `data-hs-*` form hooks, the dataLayer event names.
  Legacy `hw_` reads are allowed only on lines marked `legacy-ok`; `npm run lint` enforces it.
- **Components carry no copy.** Every visible string, aria label included, is a prop or slot.
  Sites own their dictionaries. Button labels follow the owner rule (imperative verb, no
  article) but that is the site's job.
- **Build-time CSS only.** No `style=` attributes, no `define:vars`, no inline `<style>` outside
  `HWioSeoHead` / `HWioFontGate`. Literal class strings selected from `as const` lookup maps,
  never template-literal class names (Tailwind must see them). The lint checks all of this.
- **Runtime behaviours** register through `hwioMount(name, { bind, cleanup })`, mark bound
  nodes with `data-hwio-<name>-bound`, and never touch `window` at import time. Anything that floats
  over the page (a panel, a drawer, a dropdown) announces itself with `hwioAnnouncePopup()` and closes
  on `hwioOnPopup()` (`popup.ts`), so only one is open at a time.
- **Motion is fail-safe.** Never hide content before paint for an animation: a runtime hides what it
  will animate only once it runs (the reveal's `html.hwio-reveal-on`, the scene's `hwio-iso-anim`),
  so a failed script leaves everything visible; every motion has a `prefers-reduced-motion` final
  state. Calm and short (Brand Guidelines chapter 10): ease-out, 200 to 400 ms, nothing bounces.
- **Inline bootstraps** (`packages/web-runtime/scripts/inline-scripts.mjs`) must stay static:
  anything per site is read from `data-hwio-*` attributes on `<html>` (see `hwioHtmlAttrs`).
- **The Brand Guidelines are the master** (HBG.261028.01 revision 10, issued 2026-12-15, in the private
  company/docs repo; revision 10 puts product cut-outs on white in the outer glow of the price-list thumbnails,
  `productGlow` in brand.json): the HARDWARIO themes carry their values (Blue `#016ad4` buttons and
  links, Ink text, Red kickers, Panel/Mist/Hairline neutrals, status Green/Amber/Red, the gradient,
  the web type scale, dark mode D35). Web-only rules on top of them (responsive sizes, breakpoints,
  states, motion) are the web layer in website-admin `DESIGN-SYSTEM.md`; a web need that would
  contradict the guidelines is a change request to the owner, never a local fix. Owner rulings
  still baked in: `font-display: block` plus the pre-paint font gate (R3); sentence-case buttons
  (R4); light default and remembered dark (R11); ENEROOO is a brand of its own on `er3o` and `er3o-dark`
  (R7: its palette and Poppins, since 2026-11-24 by the ENEROOO brand guidelines HBG.261029.01, footer on Noc). Changing any of these is a `brand.json` edit
  plus an owner ruling in `website-admin`. `npm test` computes every theme's contrast pairs
  (`packages/brand/scripts/contrast.mjs`); a pair below WCAG AA must be listed with its decision.
- **Paper shows the whole page.** Whatever waits for a scroll, moves or floats over the page needs its state in
  `@media print` as well: shown, still, or off the sheet (styles.css, "Paper and Save as PDF"; tests under `print` in
  `catalog/tests/behaviour.spec.ts`). A dark page prints in its light theme.
- **Theme variables, not literals, for anything the themes differ in.** Type sizes, weights and the
  secondary text colour come from `--hwio-type-*`, `--hwio-weight-*` and `--hwio-*` variables that
  each theme file sets (a theme that does not use one sets it to `initial`); components read them
  with the pre-guideline value as the fallback, so `er3o` keeps its look.

## Working here

- `npm ci`, then `npm run check` (lint, build, tests). `npm run dev -w catalog` for the catalog.
- Update VRT baselines after a deliberate visual change: push a commit whose message contains
  `[vrt-update]`; CI regenerates the screenshots in its Linux image and uploads them as the
  `vrt-baselines` artifact; download it into `catalog/tests/__screenshots__` and commit
  (`gh run download <run id> -n vrt-baselines -D catalog/tests/__screenshots__`). Never generate
  baselines on macOS. The `VRT baselines` workflow (manual dispatch)
  regenerates them on a branch and commits them there itself.
- Add a component: `packages/ui/src/components/HWioName.astro` + a fixture in
  `catalog/src/fixtures/` registered in `catalog/src/fixtures/index.ts`; run `astro check` in
  the catalog and the VRT before opening a PR. Behaviour the screenshots cannot see (keyboard,
  popups, motion) goes into `catalog/tests/behaviour.spec.ts` (`npm run test:behaviour -w catalog`,
  run in CI). Catalog images are exports from the artwork library (clearance public) in
  `catalog/public/images/`, named `<artwork slug>-<width>`; give fixtures `eager` images so
  full-page screenshots are complete.
- Add or change a token: edit `packages/brand/src/brand.json`, `npm run build`, commit the
  regenerated theme files with it.
- Release: `npm run changeset` (the four packages are a fixed version group), merge to `main`,
  merge the "Version Packages" PR; the release workflow publishes with npm trusted publishing.
- Every change goes through a pull request with a changeset; a green one may be merged. Merging to `main` rebuilds the
  catalog, and merging the "Version Packages" PR publishes, so merge that one once `main` is green (its branch gets no
  CI run of its own). A site takes a new version by its own bump, and its `main` waits for the owner's word.

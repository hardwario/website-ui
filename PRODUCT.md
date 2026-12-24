# PRODUCT.md: the HARDWARIO web design system

Durable product truth for `hardwario/website-ui`, for the people and agents who change the system. The system is a product whose users are the people and agents who build the HARDWARIO websites; the sites themselves carry their own `PRODUCT.md` with the division's audience.

## Platform

Web. Astro 7 static sites on Cloudflare Workers with static assets, Tailwind 4 and DaisyUI 5. Packages: `@hubpav/hwio-brand` (tokens, fonts, logos, sites registry, generated DESIGN.md), `@hubpav/hwio-ui` (Astro components and themes), `@hubpav/hwio-web-runtime` (consent, forms, theme, behaviours), `@hubpav/hwio-web-worker` (Worker handler and `_headers`). Component catalog at https://ui.hardwario.com (noindex).

## Users

Website administrators and coding agents working from the `hardwario/website-admin` control repository, and the HARDWARIO team reviewing the result. They build and maintain nine public sites in five languages (EN, CS, DE, SK, PL) from one shared vocabulary. They are engineers, not designers; the system has to make the good choice the default one.

## Product Purpose

One visual and behavioural system for every HARDWARIO-branded site, so a change is made once (a token or a component) and reaches the whole family, and so every site reads as the same company: industrial IoT hardware designed and built in Europe.

## Positioning

Not a generic UI kit. The components carry HARDWARIO's own compositions (hero, stats band, choice cards, process steps, contact with HubSpot and Turnstile) and its rules (font gate, consent, theme memory, security headers).

## Operating Context

Sites are read on the desk of a system integrator, a plant or facility manager, an engineering buyer, a teacher, mostly on desktop in daylight, often on mobile from a plant floor or a classroom. Reading, comparing and deciding whether to contact HARDWARIO are the tasks; forms are the conversion. Real-user Core Web Vitals are "good" on every site and must stay so.

## Capabilities and Constraints

- Identity: the Brand Guidelines HBG.261028.01 revision 10 (issued 2026-12-15) are the master: the HARDWARIO logo, Blue `#016ad4` for buttons and links, Ink `#252532` text, Red `#e30427` for kickers and the one highlight, the Red-to-Sky gradient as the signature, Inter in Regular, Semibold (web H2 and H3) and Bold, the 12-column 1 280 px grid. Web-only rules on top of them are the web layer in `website-admin/DESIGN-SYSTEM.md`; a token or component look changes only with the guidelines or an owner ruling recorded there.
- Binding rules: `font-display: block` with the pre-paint font gate (R3); sentence-case buttons (R4); secondary text in Gray (the light gray in dark mode), red never for small body text (R5); light is the default theme, dark by choice with `hwio_theme` memory (R11); WCAG AA contrast; the dash rule and brand naming in copy; analytics only on the four sites that have it.
- Copy belongs to the sites and is bound by `PRODUCT-CLAIMS.md`, `ENGINEERING-CLAIMS.md`, `BRAND-VOICE.md` and `GLOSSARY.md`; press releases are content-immutable; every EN change lands in all locales in the same commit.
- Naming: `hwio` / `HWio` prefixes on shared names, `er3o` for ENEROOO; no `hw-`; no inline styles or template-literal class names (`policy-lint`).
- ENEROOO (`er3o` theme) is a separate brand on the same components: palette and Poppins (R7) by the ENEROOO brand guidelines HBG.261029.01, footer on Noc; its changes need the owner's screenshot sign-off.

## Brand Commitments

Expert, clear, straight, enabling voice (`BRAND-VOICE.md`); serious register, warmth only on Academy; factual self-description, never self-awarded rank; no footer tagline (the former "Designed and built in Europe" was removed by the owner on 2026-11-28). Logo: the red H mark with the HARDWARIO wordmark; division sites add a spaced word (ENGINEERING, STUDIO, ACADEMY).

## Evidence on Hand

Live sites at www.hardwario.com, hardwario.engineering, hardwario.studio, hardwario.academy, energeticky.report, facility.report, factory.report, forestry.report; the catalog at ui.hardwario.com; the program record and owner rulings in `website-admin/DESIGN-SYSTEM.md`; the catalog's visual-regression baselines in `catalog/tests/__screenshots__`.

## Product Principles

- Structure over decoration: hairlines, surface shifts and type carry hierarchy.
- Copy is the product: components show the site's own words.
- One change, every site: tokens and components live here, never site-local.
- Nothing merges to a site's `main` without the owner's word.

## Accessibility & Inclusion

WCAG 2.2 AA contrast on every theme including dark; keyboard-complete header, forms and cookie settings; visible focus ring; reduced-motion respected; five languages with long CS/DE/PL strings tested in every component; touch targets 44 px or larger.

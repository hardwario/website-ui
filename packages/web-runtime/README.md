# @hubpav/hwio-web-runtime

Framework-free browser behaviours for the HARDWARIO websites, one ES module per concern
(`/consent`, `/forms`, `/turnstile`, `/attribution`, `/theme`, `/track`, `/reveal`,
`/counter`, `/nav`, `/dropdown`, `/iso`, `/accordion`) plus `/inline` (static bootstrap scripts with their
SHA-256 hashes for CSP). Every behaviour registers through `hwioMount()`, so it binds on
`astro:page-load` and cleans up on `astro:before-swap` when Astro's ClientRouter is present
and binds once otherwise. Pure logic lives in `*-core` modules and is unit-tested with
`node --test`. `/popup` is the one-popup-at-a-time protocol (`hwio:popupopen`) through which
`/nav` (mega panels, drawer) and `/dropdown` (`details[data-hwio-dropdown]`) close each other.

Motion is fail-safe: `/reveal` hides content waiting for its reveal only after it has started
(class `hwio-reveal-on` on `<html>`), `/counter` and `/iso` change nothing until they run, and all
three show the final state at once under `prefers-reduced-motion`.

## Forms and Turnstile

`/forms` submits every `form[data-hs-form]` to the forms Worker; `/turnstile` renders the Turnstile widget
lazily (first focus or pointer-enter of its form) with `appearance: 'interaction-only'`, so the box shows only
when Turnstile needs the visitor's tick (a container `data-appearance="always"` opts out). The widget's state
is kept on the form (`hwioTurnstileState`), so a submit without a token says why:

| Attribute | Shown when | Falls back to |
|---|---|---|
| `data-hs-turnstile-missing-msg` | the box is shown and not ticked, or the tick expired | `data-hs-turnstile-msg` |
| `data-hs-turnstile-msg` | the check could not run or finish (script blocked, unsupported browser, widget error) | `data-hs-error-msg` |

Copy is the site's (`labels.turnstileMissing` on `HWioHubSpotForm`). The wording of 2026-11-29, for a box
above the submit button (the `HWioHubSpotForm` grid layout); say "below" where the box sits under it:

- EN: Please confirm you are not a robot: tick the box above the button.
- CS: Potvrďte prosím, že nejste robot: zaškrtněte políčko nad tlačítkem.
- DE: Bitte bestätigen Sie, dass Sie kein Roboter sind: Setzen Sie das Häkchen über der Schaltfläche.
- SK: Potvrďte, prosím, že nie ste robot: začiarknite políčko nad tlačidlom.
- PL: Potwierdź, że nie jesteś robotem: zaznacz pole nad przyciskiem.

Every failed attempt pushes one event to `window.dataLayer` (not consent-gated; no field values):

```js
{ event: 'form_error', form_id, form_name, form_kind, trigger_location /* if set */, page_path,
  error_reason, error_status /* worker_4xx and worker_5xx only */ }
```

`error_reason` is `turnstile_missing`, `turnstile_pending` (the check was still running when the 4 s wait
ended), `turnstile_unavailable`, `worker_4xx`, `worker_5xx`, `network` or `config`. The form parameters are
those of the success event (`generate_lead` / `newsletter_signup`).

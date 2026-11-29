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

### Success panel

By default a successful submit writes `data-hs-success-msg` into the form's `[data-hs-status]` line under the
button (class `hs-status-success`). A form that sets `data-hs-success-title` replaces its content with a confirmation
panel in place instead (no modal), because a line under the button is easy to miss:

| Attribute (on the `<form>`) | `HWioHubSpotForm` label | What it does |
|---|---|---|
| `data-hs-success-title` | `labels.successTitle` | opts in; the panel's title |
| `data-hs-success-msg` | `labels.success` | the panel's text (the status line's message without the title) |
| `data-hs-again-label` | `labels.again` | optional; a button under the text that brings the form back |

On success the runtime sets `data-hs-state="success"` on the form and puts
`<div class="hwio-form-done" data-hs-done role="status" tabindex="-1">` in as its first child (an existing
`[data-hs-done]` child is reused): a decorative check disc (`aria-hidden`), the title, the text and, with
`data-hs-again-label`, a `<button type="button" class="btn btn-ghost">`. The panel is labelled by its title and
described by its text. The stylesheet hides every other child of the form while the state is set, the status line
stays empty, the panel takes the focus (`preventScroll`) and is scrolled to the middle of the viewport, smoothly
unless the visitor prefers reduced motion. The again button removes the state and the panel and puts the focus in the
first field; the form was reset on success, as before. The `generate_lead` / `newsletter_signup` event is pushed
either way. All text comes from the attributes through `textContent`. Forms without `data-hs-success-title` behave
as before. Sites with their own form markup add the attributes to the `<form>`; the panel's styles come with
`@hubpav/hwio-ui/styles.css`.

Copy is the site's. Suggested wording for a contact form (a newsletter form says what it signed up for):

| | `successTitle` | `again` |
|---|---|---|
| EN | Message sent | Send another message |
| CS | Zpráva odeslána | Poslat další zprávu |
| DE | Nachricht gesendet | Weitere Nachricht senden |
| SK | Správa odoslaná | Poslať ďalšiu správu |
| PL | Wiadomość wysłana | Wyślij kolejną wiadomość |

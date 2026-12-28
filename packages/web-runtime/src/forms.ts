import { hwioMount } from './mount.js';
import { hwioGetAttribution, hwioGetPageAttribution, hwioRememberLandingAttribution } from './attribution.js';
import {
  hwioBuildSubmitPayload,
  hwioFoldMessageContext,
  hwioFormDone,
  hwioFormDoneScrollBehavior,
  hwioFormErrorMessage,
  hwioFormErrorPayload,
  hwioFormEventPayload,
  hwioGaClientId,
  hwioLinkWithScheme,
  hwioPageUri,
  hwioSubmitAttribution,
  hwioSubmitErrorReason,
  hwioTurnstileErrorReason,
  type HWioFormDone,
  type HWioFormErrorReason,
  type HWioFormEvent,
} from './forms-core.js';
import { hwioEnsureTurnstileToken, hwioResetTurnstile, hwioTurnstileToken, type HWioTurnstileForm } from './turnstile.js';

export interface HWioSubmitResult { ok: boolean; status?: number; error?: string; reason?: HWioFormErrorReason }

/**
 * Self-describing form contract (attributes stay compatible with the current sites):
 *   <form data-hs-form="contact" data-hs-form-guid="<HubSpot GUID>" data-hs-endpoint="https://submit.hardwario.com/api/submit"
 *         data-hs-event="generate_lead|newsletter_signup" data-hs-enrich="true"
 *         data-hs-sending-msg data-hs-success-msg data-hs-error-msg data-hs-turnstile-msg data-hs-turnstile-missing-msg
 *         data-hs-success-title data-hs-again-label data-form-kind data-inquiry-source>
 *   inside: [data-hs-status] element, optional .cf-turnstile, optional [data-message-field data-message-label] controls.
 * A form with `data-hs-success-title` replaces its content with a success panel on a successful submit instead of
 * writing `data-hs-success-msg` into the status line (see `showFormDone`).
 * `data-hs-turnstile-missing-msg` is shown when the anti-spam check waits for the visitor's tick, `data-hs-turnstile-msg`
 * when it could not run or finish; each falls back to the more general message, ending at `data-hs-error-msg`.
 * Every failed attempt pushes a `form_error` dataLayer event (see `hwioFormErrorPayload`).
 * `data-hs-enrich="true"` sends the HubSpot cookie, the stored attribution and the GA4 client id,
 * each gated on the matching consent category. Click ids and UTM parameters of the visit (the
 * landing page's, remembered in memory across ClientRouter navigations, then the current URL's)
 * are sent on every form, but only with marketing consent (owner decision 2026-10-08).
 */
async function readHubspotCookie(): Promise<string | undefined> {
  const store = (window as Window & { cookieStore?: { get: (n: string) => Promise<{ value: string } | undefined> } }).cookieStore;
  if (store) {
    try { return (await store.get('hubspotutk'))?.value; } catch { /* fall through */ }
  }
  return document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)?.[1];
}

export async function hwioSubmitForm(form: HTMLFormElement, fields: Record<string, string>): Promise<HWioSubmitResult> {
  const endpoint = form.dataset.hsEndpoint;
  const formId = form.dataset.hsFormGuid;
  if (!endpoint || !formId) return { ok: false, reason: 'config', error: 'form is missing data-hs-endpoint or data-hs-form-guid' };
  const locale = fields.hs_language || document.documentElement.lang.slice(0, 2) || 'en';
  const turnstileToken = fields['cf-turnstile-response'];
  delete fields['cf-turnstile-response'];

  const enrich = form.dataset.hsEnrich === 'true';
  const marketing = window.hwioConsent?.allows('marketing') === true;
  const statistics = window.hwioConsent?.allows('statistics') === true;
  const canEnrich = enrich && marketing;
  const attribution = hwioSubmitAttribution({
    enrich,
    marketing,
    statistics,
    stored: canEnrich ? hwioGetAttribution() : undefined,
    page: marketing ? hwioGetPageAttribution() : undefined,
    gaClientId: enrich && statistics ? hwioGaClientId(document.cookie) : undefined,
  });
  const payload = hwioBuildSubmitPayload({
    formId,
    locale,
    turnstileToken,
    hutk: canEnrich ? await readHubspotCookie() : undefined,
    pageUri: hwioPageUri(window.location),
    pageName: document.title,
    fields,
    attribution,
  });
  try {
    const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      return { ok: false, status: res.status, reason: hwioSubmitErrorReason(res.status), error: detail || res.statusText };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: 'network', error: err instanceof Error ? err.message : 'Network error' };
  }
}

/**
 * One `form_error` event per failed attempt. Not consent-gated (owner, 2026-11-29): it carries no personal
 * data, and GTM, its only reader, loads only after consent.
 */
function pushFormError(form: HTMLFormElement, reason: HWioFormErrorReason, status?: number) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(hwioFormErrorPayload({
    formId: form.dataset.hsFormGuid ?? '',
    formName: form.dataset.hsForm ?? '',
    formKind: form.dataset.formKind,
    triggerLocation: form.dataset.inquirySource,
    pagePath: window.location.pathname,
    reason,
    status,
  }));
}

function pushFormEvent(form: HTMLFormElement) {
  const event = form.dataset.hsEvent as HWioFormEvent | undefined;
  if (!event || !window.hwioConsent?.canTrack()) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(hwioFormEventPayload({
    event,
    formId: form.dataset.hsFormGuid ?? '',
    formName: form.dataset.hsForm ?? '',
    formKind: form.dataset.formKind,
    triggerLocation: form.dataset.inquirySource,
    pagePath: window.location.pathname,
  }));
}

const SVG_NS = 'http://www.w3.org/2000/svg';
/** The first field a visitor fills in: not hidden, not disabled, not the honeypot (tabindex -1). */
const FIRST_FIELD = 'input:not([type="hidden"]):not([tabindex="-1"]):not(:disabled), select:not(:disabled):not([tabindex="-1"]), textarea:not(:disabled):not([tabindex="-1"])';
let formDoneCount = 0;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** The decorative check disc: the state colour's circle with the check in its content colour (CSS). */
function checkDisc(): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'hwio-form-done-disc');
  svg.setAttribute('viewBox', '0 0 36 36');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const circle = document.createElementNS(SVG_NS, 'circle');
  circle.setAttribute('cx', '18');
  circle.setAttribute('cy', '18');
  circle.setAttribute('r', '18');
  const check = document.createElementNS(SVG_NS, 'path');
  check.setAttribute('d', 'M10.5 18.5l5 5 10-10.5');
  svg.append(circle, check);
  return svg;
}

/**
 * Success in place of the form (opt-in with `data-hs-success-title`): the form gets `data-hs-state="success"`,
 * which hides every child but the panel (styles.css), and the panel becomes its first child (an existing
 * `[data-hs-done]` child is reused). The panel takes the focus without scrolling, then scrolls to the middle of the
 * viewport, smoothly unless the visitor prefers reduced motion. All text goes in through textContent.
 */
function showFormDone(form: HTMLFormElement, done: HWioFormDone) {
  const panel = form.querySelector<HTMLElement>(':scope > [data-hs-done]') ?? document.createElement('div');
  const id = panel.id || `hwio-form-done-${(formDoneCount += 1)}`;
  panel.id = id;
  panel.classList.add('hwio-form-done');
  panel.setAttribute('data-hs-done', '');
  panel.setAttribute('role', 'status');
  panel.tabIndex = -1;
  const title = el('p', 'hwio-form-done-title', done.title);
  title.id = `${id}-title`;
  panel.setAttribute('aria-labelledby', title.id);
  const children: Node[] = [checkDisc(), title];
  if (done.text) {
    const text = el('p', 'hwio-form-done-text', done.text);
    text.id = `${id}-text`;
    panel.setAttribute('aria-describedby', text.id);
    children.push(text);
  } else {
    panel.removeAttribute('aria-describedby');
  }
  if (done.again) {
    const again = el('button', 'btn btn-ghost hwio-form-done-again', done.again);
    again.type = 'button';
    again.addEventListener('click', () => clearFormDone(form));
    children.push(again);
  }
  panel.replaceChildren(...children);
  if (panel.parentElement !== form || form.firstElementChild !== panel) form.prepend(panel);
  form.dataset.hsState = 'success';
  panel.focus({ preventScroll: true });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  panel.scrollIntoView({ block: 'center', behavior: hwioFormDoneScrollBehavior(reducedMotion) });
}

/** The "again" button: the form comes back (already reset) with the focus in its first field. */
function clearFormDone(form: HTMLFormElement) {
  delete form.dataset.hsState;
  form.querySelector(':scope > [data-hs-done]')?.remove();
  form.querySelector<HTMLElement>(FIRST_FIELD)?.focus();
}

export function hwioFormsRuntime() {
  function bind() {
    hwioRememberLandingAttribution();
    document.querySelectorAll<HTMLFormElement>('form[data-hs-form]').forEach((form) => {
      if (form.dataset.hsBound === 'true') return;
      form.dataset.hsBound = 'true';
      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (submitBtn && !submitBtn.dataset.originalText) submitBtn.dataset.originalText = submitBtn.textContent ?? '';

      // A link without its scheme is completed when the visitor leaves the field (or presses Enter in it).
      form.addEventListener('change', ({ target }) => {
        if (target instanceof HTMLInputElement && target.type === 'url') target.value = hwioLinkWithScheme(target.value);
      });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = form.querySelector<HTMLElement>('[data-hs-status]');
        const sending = form.dataset.hsSendingMsg ?? '';
        const success = form.dataset.hsSuccessMsg ?? '';
        const error = form.dataset.hsErrorMsg ?? '';
        const labels = { error, turnstile: form.dataset.hsTurnstileMsg, turnstileMissing: form.dataset.hsTurnstileMissingMsg };
        const original = submitBtn?.dataset.originalText ?? submitBtn?.textContent ?? '';
        if (submitBtn) { submitBtn.disabled = true; if (sending) submitBtn.textContent = sending; }
        if (status) { status.textContent = ''; status.classList.remove('hs-status-success', 'hs-status-error'); status.hidden = true; }
        const fail = (reason: HWioFormErrorReason, httpStatus?: number) => {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = original; }
          if (status) { status.hidden = false; status.textContent = hwioFormErrorMessage(reason, labels); status.classList.add('hs-status-error'); }
          pushFormError(form, reason, httpStatus);
        };

        const turnstileForm = form as HWioTurnstileForm;
        await hwioEnsureTurnstileToken(turnstileForm);
        if (form.querySelector('.cf-turnstile') && !hwioTurnstileToken(turnstileForm)) {
          // No token: say why instead of sending a request the endpoint has to reject. A widget that waits for
          // the visitor's tick keeps its box (a reset would replace it); one that failed is reset to retry.
          const reason = hwioTurnstileErrorReason(turnstileForm.hwioTurnstileState);
          if (reason === 'turnstile_unavailable') hwioResetTurnstile(turnstileForm);
          fail(reason);
          console.error('form submission blocked: no Turnstile token', reason);
          return;
        }
        let fields: Record<string, string> = {};
        for (const [name, value] of new FormData(form).entries()) if (typeof value === 'string') fields[name] = value;
        const context = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[data-message-field]')).map((el) => ({
          name: el.name,
          label: el.dataset.messageLabel?.trim() ?? '',
          value: el.value,
        }));
        fields = hwioFoldMessageContext(fields, context);

        const result = await hwioSubmitForm(form, fields);
        hwioResetTurnstile(turnstileForm);
        if (!result.ok) {
          fail(result.reason ?? hwioSubmitErrorReason(result.status), result.status);
          console.error('form submission failed', result);
          return;
        }
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = original; }
        const done = hwioFormDone(form.dataset);
        if (done) showFormDone(form, done);
        else if (status) { status.hidden = false; status.textContent = success; status.classList.add('hs-status-success'); }
        pushFormEvent(form);
        form.reset();
      });
    });
  }
  return hwioMount('forms', { bind, cleanup: () => {} });
}

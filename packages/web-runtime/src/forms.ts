import { hwioMount } from './mount.js';
import { hwioGetAttribution, hwioGetPageAttribution, hwioRememberLandingAttribution } from './attribution.js';
import {
  hwioBuildSubmitPayload,
  hwioFoldMessageContext,
  hwioFormErrorMessage,
  hwioFormErrorPayload,
  hwioFormEventPayload,
  hwioGaClientId,
  hwioPageUri,
  hwioSubmitAttribution,
  hwioSubmitErrorReason,
  hwioTurnstileErrorReason,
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
 *         data-form-kind data-inquiry-source>
 *   inside: [data-hs-status] element, optional .cf-turnstile, optional [data-message-field data-message-label] controls.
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

export function hwioFormsRuntime() {
  function bind() {
    hwioRememberLandingAttribution();
    document.querySelectorAll<HTMLFormElement>('form[data-hs-form]').forEach((form) => {
      if (form.dataset.hsBound === 'true') return;
      form.dataset.hsBound = 'true';
      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (submitBtn && !submitBtn.dataset.originalText) submitBtn.dataset.originalText = submitBtn.textContent ?? '';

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
        if (status) { status.hidden = false; status.textContent = success; status.classList.add('hs-status-success'); }
        pushFormEvent(form);
        form.reset();
      });
    });
  }
  return hwioMount('forms', { bind, cleanup: () => {} });
}

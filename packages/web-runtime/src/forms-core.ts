export interface HWioSubmitInput {
  formId: string;
  locale: string;
  turnstileToken?: string;
  hutk?: string;
  pageUri: string;
  pageName: string;
  fields: Record<string, string>;
  attribution?: Record<string, string>;
}

/** The JSON body accepted by the website-forms Worker (submit.hardwario.com / submit.enerooo.cz). */
export function hwioBuildSubmitPayload(input: HWioSubmitInput) {
  const attribution = input.attribution && Object.keys(input.attribution).length ? input.attribution : undefined;
  return {
    formId: input.formId,
    locale: input.locale,
    turnstileToken: input.turnstileToken,
    hutk: input.hutk,
    pageUri: input.pageUri,
    pageName: input.pageName,
    fields: input.fields,
    attribution,
  };
}

export interface HWioAttributionInput {
  /** The form opted into enrichment (`data-hs-enrich="true"`). */
  enrich: boolean;
  /** Marketing consent is granted. */
  marketing: boolean;
  /** Statistics consent is granted. */
  statistics: boolean;
  /** The session copy of the first-touch attribution (`hwio_attribution`). */
  stored?: Record<string, string>;
  /** Click ids and UTM parameters in the current page URL. */
  page?: Record<string, string>;
  /** GA4 client id from the `_ga` cookie. */
  gaClientId?: string;
}

/**
 * The attribution sent with a submission (owner decision 2026-10-08). Click ids and UTM
 * parameters travel only with marketing consent, whether they come from the current URL or
 * from the stored session copy (the latter on enriched forms only; the URL wins on a clash).
 * The GA4 client id travels only with statistics consent, on enriched forms.
 */
export function hwioSubmitAttribution(input: HWioAttributionInput): Record<string, string> {
  const out: Record<string, string> = {};
  if (input.marketing) Object.assign(out, input.enrich ? input.stored : undefined, input.page);
  if (input.enrich && input.statistics && input.gaClientId) out.ga_client_id = input.gaClientId;
  return out;
}

/** Origin + pathname only: keeps raw query-string click ids out of HubSpot's hs_context. */
export function hwioPageUri(location: { origin: string; pathname: string }): string {
  return location.origin + location.pathname;
}

/** GA4 client id from the _ga cookie value (GA1.1.<client id> -> last two dot groups). */
export function hwioGaClientId(cookieHeader: string): string | undefined {
  const ga = cookieHeader.match(/(?:^|;\s*)_ga=([^;]+)/)?.[1];
  const clientId = ga ? ga.split('.').slice(-2).join('.') : '';
  return /^\d+\.\d+$/.test(clientId) ? clientId : undefined;
}

/**
 * Folds UI-only qualification fields into the message field ("Label: value" lines) so small
 * HubSpot forms need no extra properties. Returns the new fields object.
 */
export function hwioFoldMessageContext(fields: Record<string, string>, context: { name: string; label: string; value: string }[]): Record<string, string> {
  const out = { ...fields };
  const lines: string[] = [];
  for (const item of context) {
    if (item.value.trim()) lines.push(`${item.label || item.name}: ${item.value.trim()}`);
    if (item.name) delete out[item.name];
  }
  if (lines.length) {
    const original = out.message?.trim();
    out.message = `${lines.join('\n')}${original ? `\n\n${original}` : ''}`.slice(0, 5000);
  }
  return out;
}

export type HWioFormEvent = 'generate_lead' | 'newsletter_signup';

interface HWioFormParamsInput { formId: string; formName: string; formKind?: string; triggerLocation?: string; pagePath: string }

/** The form parameters every form event carries, under the GTM parameter names. */
function formParams(input: HWioFormParamsInput) {
  return {
    form_id: input.formId,
    form_name: input.formName,
    form_kind: input.formKind ?? input.formName,
    ...(input.triggerLocation ? { trigger_location: input.triggerLocation } : {}),
    page_path: input.pagePath,
  };
}

export function hwioFormEventPayload(input: HWioFormParamsInput & { event: HWioFormEvent }) {
  return { event: input.event, ...formParams(input) };
}

/**
 * Why a submit attempt failed, as pushed in the `form_error` event:
 * - `turnstile_missing`: the anti-spam check waits for the visitor (the box is shown and not ticked,
 *   or the tick expired or timed out);
 * - `turnstile_pending`: the check was still running when the submit gave up waiting for it;
 * - `turnstile_unavailable`: the check could not run (script blocked or failed, unsupported browser,
 *   a widget error);
 * - `worker_4xx` / `worker_5xx`: the forms Worker refused the submission (the status travels as
 *   `error_status`);
 * - `network`: no answer from the Worker (offline, blocked, CORS);
 * - `config`: the form lacks `data-hs-endpoint` or `data-hs-form-guid`.
 */
export type HWioFormErrorReason =
  | 'turnstile_missing'
  | 'turnstile_pending'
  | 'turnstile_unavailable'
  | 'worker_4xx'
  | 'worker_5xx'
  | 'network'
  | 'config';

/**
 * Turnstile widget states the turnstile runtime records on the form (`hwioTurnstileState`):
 * `loading` (script loading), `pending` (rendered, checking), `interactive` (the box asks for a tick),
 * `solved` (a token is in the form), `expired` (the token expired), `timeout` (the box was not ticked
 * in time), `error` (a widget error), `unsupported` (browser not supported), `failed` (the script did not
 * load or the widget did not render).
 */
export type HWioTurnstileState = 'loading' | 'pending' | 'interactive' | 'solved' | 'expired' | 'timeout' | 'error' | 'unsupported' | 'failed';

/** The failure reason for a submit that found no Turnstile token, from the widget's state. */
export function hwioTurnstileErrorReason(state: HWioTurnstileState | undefined): HWioFormErrorReason {
  switch (state) {
    case 'interactive':
    case 'expired':
    case 'timeout':
      return 'turnstile_missing';
    case 'loading':
    case 'pending':
      return 'turnstile_pending';
    default:
      return 'turnstile_unavailable';
  }
}

/**
 * The failure reason for a Worker request: `network` when no response arrived (no status), otherwise
 * the status class. fetch follows redirects, so a failed response is 400 or higher in practice.
 */
export function hwioSubmitErrorReason(status: number | undefined): HWioFormErrorReason {
  if (!status) return 'network';
  return status >= 500 ? 'worker_5xx' : 'worker_4xx';
}

export interface HWioFormErrorLabels {
  /** The generic error (`data-hs-error-msg`). */
  error: string;
  /** The check could not run or finish (`data-hs-turnstile-msg`). */
  turnstile?: string;
  /** The check waits for the visitor's tick (`data-hs-turnstile-missing-msg`). */
  turnstileMissing?: string;
}

/**
 * The status line for a failed submit. Each Turnstile message falls back to the more general one, so a
 * site that sets neither keeps its generic error.
 */
export function hwioFormErrorMessage(reason: HWioFormErrorReason, labels: HWioFormErrorLabels): string {
  if (reason === 'turnstile_missing') return labels.turnstileMissing || labels.turnstile || labels.error;
  if (reason === 'turnstile_pending' || reason === 'turnstile_unavailable') return labels.turnstile || labels.error;
  return labels.error;
}

/**
 * The `form_error` dataLayer event: the form parameters of `generate_lead` plus the reason and, for a
 * Worker answer, its HTTP status. Never field values, e-mail addresses or the Worker's error text (a
 * HubSpot error can quote a field).
 */
export function hwioFormErrorPayload(input: HWioFormParamsInput & { reason: HWioFormErrorReason; status?: number }) {
  return {
    event: 'form_error' as const,
    ...formParams(input),
    error_reason: input.reason,
    ...(input.status ? { error_status: input.status } : {}),
  };
}

/** What the success panel shows (`hwioFormDone`). */
export interface HWioFormDone {
  /** The panel's title (`data-hs-success-title`). */
  title: string;
  /** The text under it (`data-hs-success-msg`); empty when the form sets none. */
  text: string;
  /** The label of the button that brings the form back (`data-hs-again-label`); no button without it. */
  again?: string;
}

/**
 * The success panel of a form, read from its data attributes (pass `form.dataset`). A form opts in with a
 * non-empty `data-hs-success-title`; without it this returns null and a successful submit keeps the inline
 * status line.
 */
export function hwioFormDone(data: { hsSuccessTitle?: string; hsSuccessMsg?: string; hsAgainLabel?: string }): HWioFormDone | null {
  const title = data.hsSuccessTitle?.trim();
  if (!title) return null;
  const again = data.hsAgainLabel?.trim();
  return { title, text: data.hsSuccessMsg?.trim() ?? '', ...(again ? { again } : {}) };
}

/**
 * How the success panel is scrolled into view: smoothly, or at once when the visitor prefers reduced motion.
 * `instant` rather than `auto`, because `auto` follows the page's `scroll-behavior`, which the design system's
 * base stylesheet sets to `smooth` on `<html>`.
 */
export function hwioFormDoneScrollBehavior(reducedMotion: boolean): 'smooth' | 'instant' {
  return reducedMotion ? 'instant' : 'smooth';
}

/**
 * A link as people write it ("drive.google.com/…", "www.example.com") with the scheme the browser's check of a
 * `type="url"` field asks for. Anything else comes back as it is, for the browser to judge.
 */
export function hwioLinkWithScheme(value: string): string {
  const link = value.trim();
  return /^[^\s/:?#@]+\.[^\s/:?#@.]{2,}(?:[:/?#]\S*)?$/.test(link) ? `https://${link}` : link;
}

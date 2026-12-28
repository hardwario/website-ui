import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hwioBuildSubmitPayload, hwioPageUri, hwioGaClientId, hwioFoldMessageContext, hwioFormEventPayload, hwioSubmitAttribution,
  hwioFormErrorPayload, hwioFormErrorMessage, hwioSubmitErrorReason, hwioTurnstileErrorReason,
  hwioFormDone, hwioFormDoneScrollBehavior, hwioLinkWithScheme,
} from '../dist/forms-core.js';
import { hwioAttributionFromSearch } from '../dist/attribution.js';

test('submit payload matches the website-forms Worker contract', () => {
  const payload = hwioBuildSubmitPayload({
    formId: '1506fb62-d786-423f-acf0-9b6cdc55cb91', locale: 'en', turnstileToken: 'tok', hutk: undefined,
    pageUri: 'https://www.hardwario.com/contact/', pageName: 'Contact', fields: { email: 'a@b.c', hwio_hp: '' }, attribution: {},
  });
  assert.deepEqual(Object.keys(payload), ['formId', 'locale', 'turnstileToken', 'hutk', 'pageUri', 'pageName', 'fields', 'attribution']);
  assert.equal(payload.attribution, undefined);
  assert.equal(payload.fields.hwio_hp, '');
});

test('page URI drops the query string', () => {
  assert.equal(hwioPageUri({ origin: 'https://x.y', pathname: '/p/' }), 'https://x.y/p/');
});

test('attribution reads only the allowlisted params and clamps to 512 chars', () => {
  const out = hwioAttributionFromSearch('?utm_source=li&gclid=' + 'x'.repeat(600) + '&evil=1');
  assert.deepEqual(Object.keys(out), ['utm_source', 'gclid']);
  assert.equal(out.gclid.length, 512);
});

test('without marketing consent no click id or UTM parameter is sent, not even from the current URL', () => {
  const page = hwioAttributionFromSearch('?gclid=g1&gbraid=gb&wbraid=wb&fbclid=f1&msclkid=m1&li_fat_id=l1&utm_source=google&utm_medium=cpc&utm_campaign=c&utm_term=t&utm_content=x');
  const stored = { utm_source: 'linkedin', referrer: 'https://example.com/' };
  for (const enrich of [true, false]) {
    assert.deepEqual(hwioSubmitAttribution({ enrich, marketing: false, statistics: false, stored, page }), {});
    assert.deepEqual(hwioSubmitAttribution({ enrich, marketing: false, statistics: true, stored, page, gaClientId: '1.2' }), enrich ? { ga_client_id: '1.2' } : {});
  }
});

test('with marketing consent the URL ids are sent on every form, the stored copy on enriched forms only', () => {
  const page = { gclid: 'g1', utm_source: 'google' };
  const stored = { utm_source: 'linkedin', referrer: 'https://example.com/' };
  assert.deepEqual(hwioSubmitAttribution({ enrich: true, marketing: true, statistics: false, stored, page }), { utm_source: 'google', referrer: 'https://example.com/', gclid: 'g1' });
  assert.deepEqual(hwioSubmitAttribution({ enrich: false, marketing: true, statistics: false, stored, page }), { gclid: 'g1', utm_source: 'google' });
});

test('the GA4 client id needs statistics consent and an enriched form', () => {
  assert.deepEqual(hwioSubmitAttribution({ enrich: true, marketing: false, statistics: true, gaClientId: '123.456' }), { ga_client_id: '123.456' });
  assert.deepEqual(hwioSubmitAttribution({ enrich: true, marketing: true, statistics: false, gaClientId: '123.456' }), {});
  assert.deepEqual(hwioSubmitAttribution({ enrich: false, marketing: true, statistics: true, gaClientId: '123.456' }), {});
});

test('GA client id extraction', () => {
  assert.equal(hwioGaClientId('_ga=GA1.1.123456.789012; other=1'), '123456.789012');
  assert.equal(hwioGaClientId('other=1'), undefined);
});

test('message context folds into the message field and removes UI-only fields', () => {
  const fields = hwioFoldMessageContext({ message: 'Hi', budget: '10k', team: '' }, [{ name: 'budget', label: 'Budget', value: '10k' }, { name: 'team', label: 'Team', value: '' }]);
  assert.equal(fields.message, 'Budget: 10k\n\nHi');
  assert.equal('budget' in fields, false);
});

test('form event payload keeps the GTM parameter names', () => {
  assert.deepEqual(hwioFormEventPayload({ event: 'generate_lead', formId: 'g', formName: 'contact', pagePath: '/contact/' }), { event: 'generate_lead', form_id: 'g', form_name: 'contact', form_kind: 'contact', page_path: '/contact/' });
});

test('a Turnstile state maps to the reason the visitor is told about', () => {
  for (const state of ['interactive', 'expired', 'timeout']) assert.equal(hwioTurnstileErrorReason(state), 'turnstile_missing', state);
  for (const state of ['loading', 'pending']) assert.equal(hwioTurnstileErrorReason(state), 'turnstile_pending', state);
  for (const state of ['error', 'unsupported', 'failed', 'solved', undefined]) assert.equal(hwioTurnstileErrorReason(state), 'turnstile_unavailable', String(state));
});

test('a Worker answer maps to its status class, no answer to network', () => {
  assert.equal(hwioSubmitErrorReason(undefined), 'network');
  assert.equal(hwioSubmitErrorReason(0), 'network');
  for (const status of [400, 403, 429]) assert.equal(hwioSubmitErrorReason(status), 'worker_4xx', String(status));
  for (const status of [500, 502, 503]) assert.equal(hwioSubmitErrorReason(status), 'worker_5xx', String(status));
});

test('the missing-tick message falls back to the Turnstile message, then to the generic error', () => {
  const all = { error: 'E', turnstile: 'T', turnstileMissing: 'M' };
  assert.equal(hwioFormErrorMessage('turnstile_missing', all), 'M');
  assert.equal(hwioFormErrorMessage('turnstile_missing', { error: 'E', turnstile: 'T' }), 'T');
  assert.equal(hwioFormErrorMessage('turnstile_missing', { error: 'E' }), 'E');
  assert.equal(hwioFormErrorMessage('turnstile_missing', { error: 'E', turnstile: '', turnstileMissing: '' }), 'E');
  for (const reason of ['turnstile_pending', 'turnstile_unavailable']) {
    assert.equal(hwioFormErrorMessage(reason, all), 'T', reason);
    assert.equal(hwioFormErrorMessage(reason, { error: 'E', turnstileMissing: 'M' }), 'E', reason);
  }
  for (const reason of ['worker_4xx', 'worker_5xx', 'network', 'config']) assert.equal(hwioFormErrorMessage(reason, all), 'E', reason);
});

test('form_error carries the generate_lead form parameters, the reason and the status only', () => {
  const base = { formId: 'g', formName: 'contact', formKind: 'studio-brief', triggerLocation: 'studio-form', pagePath: '/cs/' };
  const lead = hwioFormEventPayload({ event: 'generate_lead', ...base });
  const error = hwioFormErrorPayload({ ...base, reason: 'worker_5xx', status: 502 });
  assert.deepEqual(error, { ...lead, event: 'form_error', error_reason: 'worker_5xx', error_status: 502 });
  assert.deepEqual(Object.keys(error), ['event', 'form_id', 'form_name', 'form_kind', 'trigger_location', 'page_path', 'error_reason', 'error_status']);
  assert.deepEqual(hwioFormErrorPayload({ formId: 'g', formName: 'contact', pagePath: '/contact/', reason: 'turnstile_missing' }), {
    event: 'form_error', form_id: 'g', form_name: 'contact', form_kind: 'contact', page_path: '/contact/', error_reason: 'turnstile_missing',
  });
});

test('first touch: the earliest source wins per key, empty values never count', async () => {
  const { hwioFirstTouch } = await import('../dist/attribution.js');
  const landing = { gclid: 'landing', utm_source: 'google' };
  const later = { gclid: 'later', utm_campaign: 'spring', utm_source: '' };
  assert.deepEqual(hwioFirstTouch(undefined, landing, later), { gclid: 'landing', utm_source: 'google', utm_campaign: 'spring' });
  assert.deepEqual(hwioFirstTouch(undefined, {}), {});
});

test('landing click ids survive a client-side navigation in memory and nothing is stored', async () => {
  const storage = new Map();
  const location = { search: '?gclid=abc&utm_source=google', host: 'www.example.com' };
  globalThis.window = { location };
  globalThis.document = { referrer: '' };
  globalThis.sessionStorage = { getItem: (k) => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v), removeItem: (k) => storage.delete(k) };
  const { hwioRememberLandingAttribution, hwioGetPageAttribution, hwioCaptureAttribution } = await import('../dist/attribution.js?memory');
  hwioRememberLandingAttribution();
  location.search = '';                      // ClientRouter navigation drops the query
  hwioRememberLandingAttribution();
  assert.equal(storage.size, 0);             // nothing written before consent
  assert.deepEqual(hwioGetPageAttribution(), { gclid: 'abc', utm_source: 'google' });
  hwioCaptureAttribution();                  // marketing consent granted on the later page
  assert.deepEqual(JSON.parse(storage.get('hwio_attribution')), { gclid: 'abc', utm_source: 'google' });
  delete globalThis.window; delete globalThis.document; delete globalThis.sessionStorage;
});

test('the success panel is opt-in: only a non-empty data-hs-success-title turns it on', () => {
  assert.equal(hwioFormDone({ hsSuccessMsg: 'Thanks, we received your message.' }), null);
  assert.equal(hwioFormDone({ hsSuccessTitle: '', hsSuccessMsg: 'Thanks.' }), null);
  assert.equal(hwioFormDone({ hsSuccessTitle: '   ', hsSuccessMsg: 'Thanks.' }), null);
  assert.deepEqual(hwioFormDone({ hsSuccessTitle: 'Message sent', hsSuccessMsg: 'Thanks, we received your message.' }), {
    title: 'Message sent', text: 'Thanks, we received your message.',
  });
});

test('the success panel trims its copy, takes no text when there is none, and a button only with a label', () => {
  assert.deepEqual(hwioFormDone({ hsSuccessTitle: ' Zpráva odeslána ', hsAgainLabel: ' Poslat další zprávu ' }), {
    title: 'Zpráva odeslána', text: '', again: 'Poslat další zprávu',
  });
  assert.equal('again' in hwioFormDone({ hsSuccessTitle: 'Message sent', hsAgainLabel: ' ' }), false);
  // Markup in an attribute stays text: the runtime puts it in with textContent.
  assert.equal(hwioFormDone({ hsSuccessTitle: '<img src=x onerror=alert(1)>' }).title, '<img src=x onerror=alert(1)>');
});

test('the success panel scrolls smoothly, and at once under reduced motion (not auto, which follows scroll-behavior)', () => {
  assert.equal(hwioFormDoneScrollBehavior(false), 'smooth');
  assert.equal(hwioFormDoneScrollBehavior(true), 'instant');
});

test('a link typed without its scheme gets https://, anything else stays as it is', () => {
  assert.equal(hwioLinkWithScheme(' drive.google.com/file/d/1 '), 'https://drive.google.com/file/d/1');
  assert.equal(hwioLinkWithScheme('www.example.com'), 'https://www.example.com');
  assert.equal(hwioLinkWithScheme('example.com?x=1'), 'https://example.com?x=1');
  for (const same of ['', 'https://example.com/a', 'http://example.com', 'ftp://example.com', 'mailto:a@example.com', 'a@example.com', 'drawings', 'I will send them.', 'e.g. later']) {
    assert.equal(hwioLinkWithScheme(same), same);
  }
});

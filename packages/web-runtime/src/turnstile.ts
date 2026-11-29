import { hwioMount } from './mount.js';
import { hwioResolvedScheme } from './theme.js';
import type { HWioTurnstileState } from './forms-core.js';

export type { HWioTurnstileState };

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface TurnstileRenderOptions {
  sitekey: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: HWioTurnstileSize;
  appearance?: HWioTurnstileAppearance;
  callback?: (token: string) => void;
  'error-callback'?: (code: string) => boolean | void;
  'expired-callback'?: () => void;
  'timeout-callback'?: () => void;
  'before-interactive-callback'?: () => void;
  'after-interactive-callback'?: () => void;
  'unsupported-callback'?: () => void;
}

interface TurnstileApi {
  render: (el: HTMLElement, opts: TurnstileRenderOptions) => string | undefined;
  reset: (id?: string) => void;
  remove: (id: string) => void;
}

type HWioTurnstileSize = 'normal' | 'compact' | 'flexible';
type HWioTurnstileAppearance = 'always' | 'execute' | 'interaction-only';

/**
 * The widget has a fixed width (normal 300 px, compact 150 x 140 px), so a phone-width card or
 * column narrower than 300 px gets the compact one instead of a widget that runs past the screen.
 * A `data-size` on the container wins.
 */
function widgetSize(container: HTMLElement): HWioTurnstileSize {
  const requested = container.dataset.size;
  if (requested === 'normal' || requested === 'compact' || requested === 'flexible') return requested;
  const slot = container.parentElement;
  if (!slot) return 'normal';
  const style = getComputedStyle(slot);
  const width = slot.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  return width < 300 ? 'compact' : 'normal';
}

/**
 * Managed mode passes almost every visitor without a box (99.93 % non-interactive solves on the
 * HARDWARIO widget, 2026-11-08), so the widget stays out of sight unless Turnstile needs the tick
 * (`interaction-only`). A `data-appearance` on the container wins.
 */
function widgetAppearance(container: HTMLElement): HWioTurnstileAppearance {
  const requested = container.dataset.appearance;
  return requested === 'always' || requested === 'execute' ? requested : 'interaction-only';
}

export type HWioTurnstileForm = HTMLFormElement & {
  hwioLoadTurnstile?: () => void;
  hwioTurnstileWidgetId?: string;
  /** What the widget is doing; the submit handler reads it to tell the visitor why nothing was sent. */
  hwioTurnstileState?: HWioTurnstileState;
  hwLoadTurnstile?: () => void; // legacy-ok
  hwTurnstileWidgetId?: string; // legacy-ok
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    __hwioTurnstileLoader?: Promise<TurnstileApi>;
  }
}

function loadApi(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (window.__hwioTurnstileLoader) return window.__hwioTurnstileLoader;
  window.__hwioTurnstileLoader = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    const script = existing ?? document.createElement('script');
    script.addEventListener('load', () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile loaded without its API'))), { once: true });
    // The failed element goes too, so the next attempt loads a new one instead of waiting on this one.
    script.addEventListener('error', () => { delete window.__hwioTurnstileLoader; script.remove(); reject(new Error('Turnstile failed to load')); }, { once: true });
    if (!existing) {
      script.src = SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return window.__hwioTurnstileLoader;
}

interface HWioTurnstileWidget { container: HTMLElement; form: HWioTurnstileForm; id: string }

function draw(api: TurnstileApi, container: HTMLElement, form: HWioTurnstileForm): string | undefined {
  const set = (state: HWioTurnstileState) => () => { form.hwioTurnstileState = state; };
  form.hwioTurnstileState = 'pending';
  const id = api.render(container, {
    sitekey: container.dataset.sitekey ?? '',
    theme: hwioResolvedScheme(),
    size: widgetSize(container),
    appearance: widgetAppearance(container),
    callback: set('solved'),
    'expired-callback': set('expired'),
    'timeout-callback': set('timeout'),
    'before-interactive-callback': set('interactive'),
    'after-interactive-callback': () => { if (form.hwioTurnstileState === 'interactive') form.hwioTurnstileState = 'pending'; },
    // Returns nothing, so Turnstile keeps its own retry.
    'error-callback': () => { form.hwioTurnstileState = 'error'; },
    'unsupported-callback': set('unsupported'),
  });
  if (id === undefined) form.hwioTurnstileState = 'failed';
  return id;
}

function storeId(form: HWioTurnstileForm, id: string) {
  form.hwioTurnstileWidgetId = id;
  form.hwTurnstileWidgetId = id; // legacy-ok
}

/**
 * Lazy explicit Turnstile: the third-party script loads on first form interaction (focus or
 * pointer-enter) and the widget id is stored on its form so the submit handler resets exactly
 * the token it consumed. Markup: <div class="cf-turnstile" data-sitekey="..."> inside a <form>.
 *
 * The widget takes the page's scheme when it renders, and Turnstile cannot change the theme of a
 * rendered widget, so a switch of the site theme (hwio:themechange) redraws every widget in the
 * new scheme; the redrawn widget issues a fresh token.
 */
export function hwioTurnstileRuntime() {
  let controller: AbortController | null = null;
  let widgets: HWioTurnstileWidget[] = [];
  let themeBound = false;

  function cleanup() {
    controller?.abort();
    controller = null;
    themeBound = false;
    widgets.forEach(({ id }) => { try { window.turnstile?.remove(id); } catch { /* gone */ } });
    widgets = [];
  }

  function redraw() {
    const api = window.turnstile;
    if (!api) return;
    widgets = widgets.filter((w) => w.container.isConnected).map((w) => {
      try { api.remove(w.id); } catch { /* gone */ }
      const id = draw(api, w.container, w.form);
      if (id === undefined) return w;
      storeId(w.form, id);
      return { ...w, id };
    });
  }

  function bind() {
    const containers = Array.from(document.querySelectorAll<HTMLElement>('.cf-turnstile:not([data-hwio-turnstile-bound])'));
    if (!containers.length) return;
    controller ??= new AbortController();
    const { signal } = controller;
    if (!themeBound) {
      themeBound = true;
      window.addEventListener('hwio:themechange', redraw, { signal });
    }
    containers.forEach((container) => {
      const form = container.closest('form') as HWioTurnstileForm | null;
      if (!form) return;
      container.dataset.hwioTurnstileBound = 'true';
      let state: 'idle' | 'loading' | 'rendered' = 'idle';
      const render = (api: TurnstileApi) => {
        if (signal.aborted || !container.isConnected || state === 'rendered') return;
        state = 'rendered';
        const id = draw(api, container, form);
        if (id !== undefined) {
          widgets.push({ container, form, id });
          storeId(form, id);
        }
      };
      const load = () => {
        if (state !== 'idle') return;
        state = 'loading';
        form.hwioTurnstileState = 'loading';
        loadApi().then(render).catch(() => {
          if (signal.aborted) return;
          state = 'idle';
          form.hwioTurnstileState = 'failed';
        });
      };
      form.hwioLoadTurnstile = load;
      form.hwLoadTurnstile = load; // legacy-ok
      form.addEventListener('focusin', load, { once: true, signal });
      form.addEventListener('pointerenter', load, { once: true, signal });
    });
  }

  return hwioMount('turnstile', { bind, cleanup });
}

/** The form's current Turnstile token, or '' (none yet, or the last one expired). */
export function hwioTurnstileToken(form: HWioTurnstileForm): string {
  if (form.hwioTurnstileState === 'expired') return '';
  return form.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]')?.value ?? '';
}

/** States in which waiting longer brings no token: the visitor has to act, or the check cannot run. */
const SETTLED: ReadonlySet<HWioTurnstileState> = new Set(['interactive', 'timeout', 'error', 'unsupported', 'failed']);

/**
 * Waits (bounded) for the lazily rendered widget to produce a token before the form is snapshotted.
 * Stops early when no token can come without the visitor (the box is shown) or at all (the check failed).
 */
export async function hwioEnsureTurnstileToken(form: HWioTurnstileForm, timeoutMs = 4000): Promise<void> {
  if (!form.querySelector('.cf-turnstile') || hwioTurnstileToken(form)) return;
  form.hwioLoadTurnstile?.();
  const start = performance.now();
  while (!hwioTurnstileToken(form) && !(form.hwioTurnstileState && SETTLED.has(form.hwioTurnstileState)) && performance.now() - start < timeoutMs) {
    await new Promise((r) => setTimeout(r, 100));
  }
}

export function hwioResetTurnstile(form: HWioTurnstileForm): void {
  const id = form.hwioTurnstileWidgetId;
  if (!id) return;
  form.hwioTurnstileState = 'pending';
  window.turnstile?.reset(id);
}

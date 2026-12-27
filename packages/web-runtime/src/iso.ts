import { hwioMount } from './mount.js';

/** Timing of a scene build (ms): objects settle one after another, then the traces draw. */
const STEP = 90;
const SETTLE = 300;
const DRAW = 700;
const LINK_GAP = 250;
/** From this width a drawing that comes from a file (`data-hwio-iso-src`) is shown and fetched. */
const WIDE = '(min-width: 64rem)';

/**
 * Isometric scenes drawn with the Brand Guidelines' kit (the artwork library's `make isometric`;
 * HWioIsoScene inlines one): when a `[data-hwio-iso]` scene enters the viewport it builds itself
 * once. The kit's class names are the contract:
 * - `.iso-object` groups fade in and settle 4 px, in drawing order (300 ms, 90 ms apart);
 * - `g.iso-radio` links fade in after the objects;
 * - each `g.iso-link` draws its `.iso-trace` path from pad to pad (700 ms, ease-out; the kit gives
 *   every trace `pathLength="1"`), and its `.iso-pad` ends appear as the trace leaves and arrives
 *   (`data-end="end"` marks the far pad).
 * The runtime only sets transition delays (CSSOM, allowed by a strict style-src) and two classes:
 * `hwio-iso-anim` hides the parts, `hwio-iso-play` plays them. Without this runtime, under
 * prefers-reduced-motion or without IntersectionObserver the scene shows complete at once.
 * Transforms, opacity and stroke-dashoffset only, so the layout never moves.
 *
 * A scene with `data-hwio-iso-src` (HWioIsoScene `file`, a drawing hidden below 1 024 px) comes as an empty
 * `<svg>` of its final size. From 1 024 px its parts are fetched, one request per file and visit (this module
 * outlives ClientRouter navigation), and put into that `<svg>` before the scene is armed, so it builds like an
 * inlined one and nothing moves. Below 1 024 px nothing is requested.
 */
export function hwioIsoRuntime() {
  let observer: IntersectionObserver | null = null;
  const files = new Map<string, Promise<string>>();
  const wide = window.matchMedia(WIDE);
  const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);

  function arm(scenes: HTMLElement[]) {
    if (!scenes.length || still()) return;
    // Hide every part first and let the browser compute that state, then give the parts their delays. A delay set
    // first also delays the hiding: a part with one kept its visible value until the delay ran out, so a scene already
    // in view at load (a hero) played before its later parts were ever hidden.
    scenes.forEach((scene) => scene.classList.add('hwio-iso-anim'));
    void document.body.offsetHeight;
    scenes.forEach((scene) => {
      const objects = Array.from(scene.querySelectorAll<SVGGElement>('.iso-object'));
      objects.forEach((g, i) => (g.style.transitionDelay = `${i * STEP}ms`));
      const objectsDone = Math.max(0, objects.length - 1) * STEP + SETTLE;
      scene.querySelectorAll<SVGGElement>('g.iso-radio').forEach((g) => (g.style.transitionDelay = `${objectsDone}ms`));
      const links = Array.from(scene.querySelectorAll<SVGGElement>('g.iso-link:not(.iso-radio)'));
      links.forEach((link, k) => {
        const start = objectsDone + 100 + k * LINK_GAP;
        const trace = link.querySelector<SVGPathElement>('.iso-trace');
        if (trace) trace.style.transitionDelay = `${start}ms`;
        link.querySelectorAll<SVGPathElement>('.iso-pad').forEach((pad) => {
          pad.style.transitionDelay = `${pad.dataset.end === 'end' ? start + DRAW - 100 : start}ms`;
        });
      });
    });
    observer ??= new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer?.unobserve(entry.target);
        requestAnimationFrame(() => entry.target.classList.add('hwio-iso-play'));
      });
    }, { threshold: 0.3 });
    scenes.forEach((scene) => observer!.observe(scene));
  }

  function fill(scene: HTMLElement) {
    const src = scene.dataset.hwioIsoSrc as string;
    scene.dataset.hwioIsoFilled = 'true';
    let file = files.get(src);
    if (!file) {
      file = fetch(src, { priority: 'low' } as RequestInit).then((response) => {
        if (!response.ok) throw new Error(`${src}: HTTP ${response.status}`);
        return response.text();
      });
      files.set(src, file);
    }
    file
      .then((text) => {
        const shell = scene.querySelector('svg');
        if (!shell || !scene.isConnected) return;
        shell.append(...Array.from(new DOMParser().parseFromString(text, 'image/svg+xml').documentElement.childNodes));
        if (scene.dataset.hwioIso === 'true') arm([scene]);
      })
      .catch(() => {
        // The frame keeps its size and stays empty; the next page asks for the file again.
        files.delete(src);
        delete scene.dataset.hwioIsoFilled;
      });
  }
  const fillShown = () => {
    if (wide.matches) document.querySelectorAll<HTMLElement>('[data-hwio-iso-src]:not([data-hwio-iso-filled])').forEach(fill);
  };
  // A window widened past 1 024 px shows the frame: fetch then.
  wide.addEventListener('change', fillShown);

  function bind() {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-hwio-iso]:not([data-hwio-iso-bound], [data-hwio-iso-src])'));
    scenes.forEach((scene) => (scene.dataset.hwioIsoBound = 'true'));
    arm(scenes);
    fillShown();
  }
  return hwioMount('iso', { bind, cleanup: () => { observer?.disconnect(); observer = null; } });
}

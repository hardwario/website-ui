/** Class on <html> while something holds the page (styles.css: overflow hidden, the scrollbar's width kept as padding). */
export const HWIO_LOCK_CLASS = 'hwio-scroll-lock';

const holders = new Set<Element>();

/**
 * Holds the page still behind a layer that covers it (HWioHeader's small-screen menu, the cookie settings), without
 * moving it: the scrollbar's width stays as padding. Each layer holds and releases under its own element, so the page
 * moves again only when the last one lets go.
 */
export function hwioScrollLock(holder: Element, on: boolean): void {
  const root = document.documentElement;
  if (on) {
    if (!holders.size) {
      root.style.setProperty('--hwio-scrollbar', `${Math.max(0, window.innerWidth - root.clientWidth)}px`);
      root.classList.add(HWIO_LOCK_CLASS);
    }
    holders.add(holder);
  } else if (holders.delete(holder) && !holders.size) {
    root.classList.remove(HWIO_LOCK_CLASS);
    root.style.removeProperty('--hwio-scrollbar');
  }
}

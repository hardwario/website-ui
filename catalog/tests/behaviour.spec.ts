import { test, expect, type Locator, type Page } from '@playwright/test';

// Behaviour the screenshots cannot see: the header's popups close the way a menu is expected to
// close (owner, 2026-10-30: "every dropdown closes on an outside click, on Escape and when another
// opens"), and motion is fail-safe (content hides for a reveal only after the reveal runtime has
// started) and plays only when the visitor allows motion.

const dropdown = (page: Page) => page.locator('.catalog-stage header details[data-hwio-dropdown]').first();
const isOpen = (page: Page) => dropdown(page).evaluate((el) => (el as HTMLDetailsElement).open);
const trigger = (page: Page) => page.locator('.catalog-stage [data-hwio-mega-trigger="products"]');

test.describe('language pills', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('each pill is named by its visible code first, then the language (WCAG 2.5.3)', async ({ page }) => {
    await page.goto('/hwio/header/');
    await page.locator('.catalog-stage [data-hwio-menu-toggle]').evaluate((el) => (el as HTMLElement).click());
    const pills = page.locator('.catalog-stage [data-hwio-menu-panel] nav a');
    await expect(pills.first()).toBeVisible();
    const languages: Record<string, string> = { en: 'English', cs: 'Čeština', de: 'Deutsch', sk: 'Slovenčina', pl: 'Polski' };
    expect(await pills.count()).toBe(Object.keys(languages).length);
    for (const pill of await pills.all()) {
      const code = (await pill.locator('.uppercase').textContent())!.trim();
      await expect(pill).not.toHaveAttribute('aria-label');
      await expect(pill).toHaveAccessibleName(`${code} ${languages[code]}`);
    }
  });
});

test.describe('header popups', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/hwio/header/');
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(5, 800);
  });

  test('the language dropdown closes on a click outside', async ({ page }) => {
    await dropdown(page).locator('summary').click();
    expect(await isOpen(page)).toBe(true);
    await page.mouse.click(640, 800);
    expect(await isOpen(page)).toBe(false);
  });

  test('Escape closes the language dropdown and returns focus to its summary', async ({ page }) => {
    await dropdown(page).locator('summary').focus();
    await page.keyboard.press('Enter');
    expect(await isOpen(page)).toBe(true);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Escape');
    expect(await isOpen(page)).toBe(false);
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('SUMMARY');
  });

  test('focus leaving the language dropdown closes it', async ({ page }) => {
    await dropdown(page).locator('summary').focus();
    await page.keyboard.press('Enter');
    for (let i = 0; i < 6; i += 1) await page.keyboard.press('Tab');
    expect(await isOpen(page)).toBe(false);
  });

  test('a mega panel opening closes the dropdown, and the dropdown opening closes the panel', async ({ page }) => {
    await dropdown(page).locator('summary').click();
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    expect(await isOpen(page)).toBe(false);
    await dropdown(page).locator('summary').click();
    expect(await isOpen(page)).toBe(true);
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false');
  });

  test('Tab goes from an open trigger through its panel and on to the next item of the bar, and back', async ({ page }) => {
    const links = page.locator('.catalog-stage [data-hwio-mega-panel="products"] a');
    const next = page.locator('.catalog-stage .hwio-nav > li').nth(1).locator('a');
    await trigger(page).focus();
    await page.keyboard.press('Enter');
    for (const link of await links.all()) {
      await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
    }
    await page.keyboard.press('Tab');
    await expect(next).toBeFocused();
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false');
    // With the panel closed Tab stays in the bar; from the first link of an open one Shift+Tab returns to the trigger.
    await page.keyboard.press('Shift+Tab');
    await expect(trigger(page)).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(next).toBeFocused();
    await trigger(page).focus();
    await page.keyboard.press('ArrowDown');
    await expect(links.first()).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(trigger(page)).toBeFocused();
  });

  test('a click after hovering a mega trigger keeps its panel open; the next click closes it', async ({ page }) => {
    const box = (await trigger(page).boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    await page.mouse.down();
    await page.mouse.up();
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    await page.mouse.down();
    await page.mouse.up();
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false');
  });

  test('a slow move from a trigger down into its panel keeps the panel open', async ({ page }) => {
    const box = (await trigger(page).boundingBox())!;
    const x = box.x + box.width / 2;
    await page.mouse.move(x, box.y + box.height / 2, { steps: 4 });
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    const panelTop = await page.locator('.catalog-stage [data-hwio-mega-panel="products"]').evaluate((el) => el.getBoundingClientRect().top);
    // About 30 px down to the panel in 600 ms, slower than any grace period on the empty strip under the label.
    for (let y = box.y + box.height / 2; y <= panelTop + 12; y += 2) {
      await page.mouse.move(x, y);
      await page.waitForTimeout(40);
    }
    await page.waitForTimeout(400);
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
  });

  test('moving along the nav from one mega item to the next switches the panel without closing it', async ({ page }) => {
    // The fixture has one mega item: clone it (and its panel) beside it, then re-bind the nav runtime.
    await page.evaluate(() => {
      const li = document.querySelector('.catalog-stage [data-hwio-mega-trigger="products"]')!.closest('li')!;
      const copy = li.cloneNode(true) as HTMLElement;
      copy.querySelector('[data-hwio-mega-trigger]')!.setAttribute('data-hwio-mega-trigger', 'second');
      li.after(copy);
      const panel = document.querySelector('.catalog-stage [data-hwio-mega-panel="products"]')!;
      const panelCopy = panel.cloneNode(true) as HTMLElement;
      panelCopy.setAttribute('data-hwio-mega-panel', 'second');
      panelCopy.removeAttribute('id');
      panel.after(panelCopy);
      document.dispatchEvent(new Event('astro:page-load'));
    });
    const next = page.locator('.catalog-stage .hwio-nav > li').nth(1);
    const second = page.locator('.catalog-stage [data-hwio-mega-trigger="second"]');
    const box = (await trigger(page).boundingBox())!;
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width / 2, y, { steps: 4 });
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    // Count the moments no panel is open while the pointer crosses into the next item.
    await page.evaluate(() => {
      const w = window as unknown as { __closed: number };
      w.__closed = 0;
      const panels = Array.from(document.querySelectorAll<HTMLElement>('.catalog-stage [data-hwio-mega-panel]'));
      new MutationObserver(() => { if (panels.every((p) => p.hidden)) w.__closed += 1; }).observe(document.querySelector('.catalog-stage header')!, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    });
    const nb = (await next.boundingBox())!;
    for (let x = box.x + box.width / 2; x <= nb.x + nb.width / 2; x += 3) {
      await page.mouse.move(x, y);
      await page.waitForTimeout(15);
    }
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => (window as unknown as { __closed: number }).__closed)).toBe(0);
    await expect(second).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false');
  });

  test('hover in the bar and in a panel ends at once, with no fade left behind the pointer', async ({ page }) => {
    // A 200 ms fade-out kept the item just passed glowing while the pointer was already on the next one.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const bg = (el: Element) => getComputedStyle(el).backgroundColor;
    const links = page.locator('.catalog-stage [data-hwio-mega-panel="products"] ul a');
    const centre = async (l: ReturnType<Page['locator']>) => { const b = (await l.boundingBox())!; return [b.x + b.width / 2, b.y + b.height / 2] as const; };
    const triggerRest = await trigger(page).evaluate(bg);
    await page.mouse.move(...(await centre(trigger(page))), { steps: 4 });
    await expect.poll(() => trigger(page).evaluate(bg)).not.toBe(triggerRest);
    // Fully lit first: a fade that was cut short also ends early, and the test would pass with it.
    await page.waitForTimeout(250);
    const linkRest = await links.first().evaluate(bg);
    await page.mouse.move(...(await centre(links.first())), { steps: 3 });
    await page.waitForTimeout(50);
    expect(await trigger(page).evaluate(bg)).toBe(triggerRest);
    expect(await links.first().evaluate(bg)).not.toBe(linkRest);
    await page.waitForTimeout(250);
    await page.mouse.move(...(await centre(links.nth(1))), { steps: 3 });
    await page.waitForTimeout(50);
    expect(await links.first().evaluate(bg)).toBe(linkRest);
  });

  test('Escape closes a mega panel and focus returns to its trigger', async ({ page }) => {
    await trigger(page).focus();
    await page.keyboard.press('ArrowDown');
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(trigger(page)).toHaveAttribute('aria-expanded', 'false');
    expect(await page.evaluate(() => document.activeElement?.getAttribute('data-hwio-mega-trigger'))).toBe('products');
  });
});

// The small-screen menu (owner, 2026-11-02: the drawer's close sat elsewhere than the hamburger, and the page
// jumped sideways and to the top when it opened): one toggle that turns into the close in place, a sheet
// under the bar, the page locked where it is.
test.describe('small-screen menu', () => {
  // A phone-wide window in the desktop project (the one CI runs), so a classic scrollbar is present too.
  test.use({ viewport: { width: 390, height: 844 } });
  test.beforeEach(async ({ page }) => {
    await page.goto('/hwio/header/');
    await page.evaluate(() => document.fonts.ready);
  });
  const toggle = (page: Page) => page.locator('.catalog-stage [data-hwio-menu-toggle]');
  const panel = (page: Page) => page.locator('.catalog-stage [data-hwio-menu-panel]');
  const layout = (page: Page) => page.evaluate(() => ({ y: Math.round(scrollY), width: Math.round(document.body.getBoundingClientRect().width) }));

  test('the toggle turns into the close in place, the sheet opens under the bar, the page does not move', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 120));
    const before = await layout(page);
    const box = await toggle(page).boundingBox();
    await toggle(page).evaluate((el) => (el as HTMLElement).click());
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle(page)).toHaveAttribute('aria-label', 'Close menu');
    await expect(panel(page)).toBeVisible();
    expect(await toggle(page).boundingBox()).toEqual(box);
    expect(await layout(page)).toEqual(before);
    const bar = await page.locator('.catalog-stage header').evaluate((el) => Math.round(el.getBoundingClientRect().bottom));
    // The sheet starts at the bar's bottom edge (it covers the bar's 1 px border with its own).
    expect(Math.abs(await panel(page).evaluate((el) => Math.round(el.getBoundingClientRect().top)) - bar)).toBeLessThanOrEqual(1);
    expect(await page.evaluate(() => document.documentElement.classList.contains('hwio-scroll-lock'))).toBe(true);
  });

  test('Escape closes the menu, focus returns to the toggle and nothing stays locked or inert', async ({ page }) => {
    await toggle(page).focus();
    await page.keyboard.press('Enter');
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-hwio-menu-panel]'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle(page)).toHaveAttribute('aria-label', 'Open menu');
    await expect(panel(page)).toBeHidden();
    expect(await page.evaluate(() => document.activeElement?.hasAttribute('data-hwio-menu-toggle'))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.classList.contains('hwio-scroll-lock') || !!document.querySelector('[inert]'))).toBe(false);
  });

  test('a fixed layer outside the header (a cookie banner) stays clickable while the menu is open', async ({ page }) => {
    await page.evaluate(() => {
      document.body.insertAdjacentHTML('beforeend', '<div id="t-layer" style="position:fixed;inset-inline:0;bottom:0;z-index:120;background:#fff;padding:1rem"><button type="button" id="t-accept">Accept all</button></div>');
      document.getElementById('t-accept')!.addEventListener('click', () => document.getElementById('t-layer')!.remove());
    });
    await toggle(page).evaluate((el) => (el as HTMLElement).click());
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
    expect(await page.locator('#t-layer').evaluate((el) => (el as HTMLElement).inert)).toBe(false);
    await page.locator('#t-accept').click();
    await expect(page.locator('#t-layer')).toHaveCount(0);
  });

  test('a followed link closes the menu', async ({ page }) => {
    await toggle(page).evaluate((el) => (el as HTMLElement).click());
    await panel(page).locator('a[href="#why"]').click();
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
    expect(await page.evaluate(() => document.documentElement.classList.contains('hwio-scroll-lock'))).toBe(false);
  });
});

test.describe('motion with motion allowed', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('reveals hide only after the runtime has started, then show once in view', async ({ page }) => {
    await page.goto('/hwio/motion/');
    await expect(page.locator('html')).toHaveClass(/hwio-reveal-on/);
    const cards = page.locator('[data-catalog-motion] li[data-hwio-reveal]');
    await cards.last().scrollIntoViewIfNeeded();
    await expect(cards.last()).toHaveAttribute('data-hwio-revealed', 'true');
    await expect.poll(() => cards.last().evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
    expect(await cards.nth(1).evaluate((el) => (el as HTMLElement).style.transitionDelay)).toBe('60ms');
  });

  test('without the runtime (scripts blocked) every revealable element shows', async ({ page }) => {
    await page.route('**/_astro/*.js', (route) => route.abort());
    await page.goto('/hwio/motion/');
    await expect(page.locator('html')).toHaveClass(/\bjs\b/);
    await expect(page.locator('html')).not.toHaveClass(/hwio-reveal-on/);
    const opacities = await page.locator('[data-hwio-reveal]').evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
    expect(opacities.length).toBeGreaterThan(0);
    expect(new Set(opacities)).toEqual(new Set(['1']));
    expect(await page.locator('[data-hwio-iso]').evaluate((el) => el.classList.contains('hwio-iso-anim'))).toBe(false);
  });

  test('a key figure counts up once and ends on its exact server text', async ({ page }) => {
    // Record every text the figure shows, from the moment the document is parsed.
    await page.addInitScript(() => {
      const seen: string[] = [];
      (window as unknown as { __counts: string[] }).__counts = seen;
      document.addEventListener('DOMContentLoaded', () => {
        new MutationObserver(() => {
          const el = document.querySelector('[data-hwio-count="7000"]');
          if (el?.textContent) seen.push(el.textContent);
        }).observe(document.body, { subtree: true, childList: true, characterData: true });
      });
    });
    await page.goto('/hwio/figures/');
    const figure = page.locator('[data-hwio-count="7000"]');
    await page.waitForTimeout(1500);
    const seen = await page.evaluate(() => (window as unknown as { __counts: string[] }).__counts);
    expect(seen.length).toBeGreaterThan(2);
    expect(seen.some((t) => t !== '7\u00a0000+')).toBe(true);
    expect(seen[seen.length - 1]).toBe('7\u00a0000+');
    expect(await figure.textContent()).toBe('7\u00a0000+');
    await expect(page.locator('[data-hwio-count="2016"]')).toHaveText('Since 2016');
  });

  test('an isometric scene builds itself once in view', async ({ page }) => {
    await page.goto('/hwio/motion/');
    const scene = page.locator('[data-hwio-iso]');
    await expect(scene).toHaveClass(/hwio-iso-anim/);
    await scene.scrollIntoViewIfNeeded();
    await expect(scene).toHaveClass(/hwio-iso-play/);
  });

  test('a scene in view at load hides every part before it plays', async ({ page }) => {
    // A transition delay set before the hidden state also delays the hiding: the later parts of a hero scene then
    // stood there from the start and nothing was built. The observer runs right after the runtime has armed the scene.
    await page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        const scene = document.querySelector('[data-hwio-iso]');
        if (!scene) return;
        new MutationObserver((_, observer) => {
          if (!scene.classList.contains('hwio-iso-anim')) return;
          observer.disconnect();
          (window as unknown as { __opacities: string[] }).__opacities = Array.from(scene.querySelectorAll('.iso-object')).map((el) => getComputedStyle(el).opacity);
        }).observe(scene, { attributes: true, attributeFilter: ['class'] });
      });
    });
    await page.goto('/hwio/motion/');
    await expect(page.locator('[data-hwio-iso]')).toHaveClass(/hwio-iso-play/);
    const opacities = await page.evaluate(() => (window as unknown as { __opacities: string[] }).__opacities);
    expect(opacities.length).toBeGreaterThan(2);
    expect(new Set(opacities)).toEqual(new Set(['0']));
  });

  test('a drawing kept in its file is fetched from 1024 px only, once, and fills the empty frame', async ({ page }) => {
    let requests = 0;
    page.on('request', (request) => { if (/iso-site-online[^/]*\.svg/.test(request.url())) requests += 1; });
    await page.setViewportSize({ width: 800, height: 900 });
    await page.goto('/hwio/contact/');
    const scene = page.locator('[data-hwio-iso-src]');
    await page.waitForTimeout(400);
    expect(requests).toBe(0);
    expect(await scene.locator('.iso-object').count()).toBe(0);
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(scene.locator('.iso-object').first()).toBeAttached();
    expect(requests).toBe(1);
    await scene.scrollIntoViewIfNeeded();
    await expect(scene).toHaveClass(/hwio-iso-play/);
  });
});

test.describe('touch targets on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("the bar of the phone's browser follows the page, not the phone's own setting", async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/hwio/header/');
    const bar = () => page.evaluate(() => {
      const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
      const probe = document.body.appendChild(document.createElement('i'));
      probe.style.color = metas[0]!.content;
      const color = getComputedStyle(probe).color;
      probe.remove();
      return [metas.length, metas[0]!.media, color];
    });
    expect(await bar()).toEqual([1, '', 'rgb(255, 255, 255)']);
    await page.locator('[data-hwio-theme-toggle]:visible').first().click();
    expect(await bar()).toEqual([1, '', 'rgb(22, 22, 29)']);
  });

  test('the theme toggle takes a finger 44 px wide and high, clear of the menu button', async ({ page }) => {
    await page.goto('/hwio/header/');
    const hit = await page.locator('.catalog-stage header').evaluate((header) => {
      const toggle = header.querySelector('.hwio-theme-toggle')!;
      const menu = header.querySelector('.hwio-menu-toggle')!;
      const box = toggle.getBoundingClientRect();
      const y = box.top + box.height / 2;
      const x = box.left + box.width / 2;
      const on = (px: number, py: number, el: Element) => { const at = document.elementFromPoint(px, py); return !!at && el.contains(at); };
      return { left: on(x - 22, y, toggle), right: on(x + 22, y, toggle), top: on(x, y - 22, toggle), bottom: on(x, y + 22, toggle), menu: on(menu.getBoundingClientRect().left + 1, y, menu) };
    });
    expect(hit).toEqual({ left: true, right: true, top: true, bottom: true, menu: true });
  });

  test('a link that ends with the arrow takes a finger 44 px high; a covering link takes its card', async ({ page }) => {
    await page.goto('/hwio/diagram/');
    const link = page.locator('a', { hasText: 'See the wiring' });
    expect(await link.evaluate((el) => el.getBoundingClientRect().height)).toBeLessThan(30);
    const hit = (selector: string, dx: number, dy: number) => page.locator(selector).evaluate((el, [x, y]) => {
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      const box = el.getBoundingClientRect();
      const at = document.elementFromPoint(box.left + (x < 1 ? box.width * x : x), box.top + box.height / 2 + y);
      return at?.closest('a')?.textContent?.trim() ?? '';
    }, [dx, dy] as const);
    for (const dy of [-21, 21]) expect(await hit('a:has-text("See the wiring")', 0.5, dy)).toContain('See the wiring');
    expect(await hit('[data-catalog-cover]', 0.95, -40)).toContain('Read the guide');
    await page.goto('/hwio/stories/');
    expect(await hit('[data-catalog-photo-cover]', 0.5, -80)).toContain('Read the story');
  });

  test("the footer's links are rows of 40 px, its icons and its logo take a finger 44 px high", async ({ page }) => {
    await page.goto('/hwio/footer/');
    const footer = page.locator('[data-hwio-footer]').first();
    const rows = await footer.locator('ul a, ul button').evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    expect(rows.length).toBeGreaterThan(8);
    for (const height of rows) expect(height).toBeGreaterThanOrEqual(40);
    for (const selector of ['a[aria-label="LinkedIn"]', '[data-hwio-footer-brand] a']) {
      const hit = await footer.locator(selector).first().evaluate((el) => {
        el.scrollIntoView({ block: 'center', behavior: 'instant' });
        const box = el.getBoundingClientRect();
        const on = (dy: number) => el.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2 + dy));
        return [on(-21), on(21)];
      });
      expect(hit).toEqual([true, true]);
    }
  });

  test('every site name of the closing bar is 44 px high and none overlaps another', async ({ page }) => {
    await page.goto('/hwio/footer/');
    const boxes = await page.locator('[data-hwio-footer-bar] nav a').evaluateAll((links) => links.map((a) => { const r = a.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right }; }));
    expect(boxes.length).toBeGreaterThan(3);
    for (const box of boxes) expect(box.bottom - box.top).toBeGreaterThanOrEqual(44);
    boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => {
      const overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5;
      expect(overlap).toBe(false);
    }));
  });
});

test.describe('forms and diagrams', () => {
  test('the message field takes the free height of the card, so nothing stands empty under the button', async ({ page }) => {
    await page.goto('/hwio/contact/');
    await expect(page.locator('[data-hwio-iso-src] .iso-object').first()).toBeAttached();
    const size = await page.locator('form[data-hs-form="contact"]').evaluate((form) => {
      const body = form.closest('.card-body')!;
      const inner = body.getBoundingClientRect().bottom - parseFloat(getComputedStyle(body).paddingBottom);
      const button = form.querySelector('button[type="submit"]')!.getBoundingClientRect();
      const heights = Array.from(form.querySelectorAll('.input, .select')).map((el) => Math.round(el.getBoundingClientRect().height));
      return { gap: inner - button.bottom, textarea: form.querySelector('textarea')!.getBoundingClientRect().height, heights };
    });
    expect(Math.abs(size.gap)).toBeLessThan(2);
    expect(size.textarea).toBeGreaterThan(160);
    expect(new Set(size.heights).size).toBe(1);
    // The consent line keeps its own height: DaisyUI lets every paragraph of a card grow.
    expect(await page.locator('form[data-hs-form="contact"] p', { hasText: 'We use your details' }).evaluate((el) => el.getBoundingClientRect().height)).toBeLessThan(30);
  });

  test('a link typed without https:// passes the check of its field', async ({ page }) => {
    await page.goto('/hwio/contact/');
    const form = page.locator('form[data-hs-form="contact"][data-hs-bound="true"]');
    await form.evaluate((el) => el.insertAdjacentHTML('afterbegin', '<input type="url" name="files" class="input">'));
    const field = form.locator('input[name="files"]');
    await field.fill('drive.google.com/drawings');
    await field.press('Tab');
    await expect(field).toHaveValue('https://drive.google.com/drawings');
    expect(await field.evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(true);
  });

  test('a hint is read with its field, and the field stops at its length', async ({ page }) => {
    await page.goto('/hwio/contact/');
    const message = page.locator('form[data-hs-form="contact"] textarea[name="message"]');
    await expect(message).toHaveAccessibleDescription('What you measure, where, and by when.');
    await expect(message).toHaveAttribute('maxlength', '5000');
  });

  test('a short hyphenated term never breaks at its hyphen', async ({ page }) => {
    await page.goto('/hwio/diagram/');
    const lines = await page.locator('p:has-text("Readings travel over") > span').evaluateAll((spans) => spans.map((el) => el.getClientRects().length));
    expect(lines).toEqual([1, 1]);
  });

  test('a headline of a phone keeps a word that fits a line whole', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/hwio/');
    const lines = await page.locator('h1').first().evaluate((h1) => {
      h1.lang = 'cs';
      h1.style.cssText = 'font-size: 36px; width: 342px';
      h1.innerHTML = 'Linuxový hub pro drátová čidla i <span>bezdrátové</span> senzory';
      return h1.querySelector('span')!.getClientRects().length;
    });
    expect(lines).toBe(1);
    const limits = () => page.locator('h1').first().evaluate((h1) => getComputedStyle(h1).getPropertyValue('hyphenate-limit-chars'));
    expect(await limits()).toBe('15 6 6');
    await page.setViewportSize({ width: 360, height: 740 });
    expect(await limits()).toBe('13 6 6');
    await page.setViewportSize({ width: 320, height: 700 });
    expect(await limits()).toBe('11 4 4');
  });

  test('the header fits a phone with enlarged text', async ({ page }) => {
    // 390 px with the browser's text at 150 % is as wide as 260 px at 100 %.
    await page.setViewportSize({ width: 260, height: 700 });
    await page.goto('/hwio/header/');
    const bars = await page.locator('header[data-hwio-font-exempt] > .container').evaluateAll((els) => els.map((el) => {
      const last = [...el.querySelectorAll('a, button')].filter((b) => b.getClientRects().length > 0).map((b) => b.getBoundingClientRect().right);
      return Math.max(...last);
    }));
    expect(bars.length).toBeGreaterThan(0);
    for (const right of bars) expect(right).toBeLessThanOrEqual(260);
  });

  test('a link to a section glides there only where motion is welcome', async ({ page }) => {
    const behaviour = () => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    await page.goto('/hwio/faq/');
    expect(await behaviour()).toBe('auto');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    expect(await behaviour()).toBe('smooth');
  });

  test('the cookie bar leaves most of a phone readable, upright and on its side', async ({ page }) => {
    for (const [width, height] of [[390, 844], [844, 390]]) {
      await page.setViewportSize({ width, height });
      await page.goto('/hwio/consent/');
      const top = await page.locator('[data-hwio-consent] .card').evaluate((el) => el.getBoundingClientRect().top);
      expect(1 - top / height).toBeLessThanOrEqual(0.35);
    }
  });

  test('the text beside a checkbox wraps inside its card', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/hwio/contact/');
    const label = page.locator('label:has(> input[type="checkbox"][name="consent"])').first();
    const { text, card } = await label.evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const form = el.closest('form')!;
      return { text: range.getBoundingClientRect().right, card: form.getBoundingClientRect().right };
    });
    expect(text).toBeLessThanOrEqual(card + 0.5);
  });

  test('every box and wire of a row stands on one axis, inside the frame and outside it', async ({ page }) => {
    await page.goto('/hwio/diagram/');
    const axes = await page.locator('.hwio-bd:not(.hwio-bd-narrow)').evaluateAll((figures) => figures.map((figure) =>
      Array.from(figure.querySelectorAll('.hwio-bd-node, .hwio-bd-wire')).map((el) => { const r = el.getBoundingClientRect(); return Math.round((r.top + r.height / 2) * 2) / 2; })));
    expect(axes.length).toBe(2);
    for (const row of axes) expect(Math.max(...row) - Math.min(...row)).toBeLessThanOrEqual(0.5);
    // Every label stands clear above its wire, one line or two.
    const gaps = await page.locator('.hwio-bd:not(.hwio-bd-narrow) .hwio-bd-wire').evaluateAll((wires) => wires.map((wire) => {
      const box = wire.getBoundingClientRect();
      return box.top + box.height / 2 - wire.querySelector('.hwio-bd-label')!.getBoundingClientRect().bottom;
    }));
    for (const gap of gaps) expect(Math.abs(gap - 6)).toBeLessThanOrEqual(1);
  });

  test('a checkbox is a square, not a circle', async ({ page }) => {
    for (const theme of ['hwio', 'hwio-dark', 'er3o', 'er3o-dark']) {
      await page.goto(`/${theme}/primitives/`);
      expect(await page.locator('.checkbox').first().evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe('4px');
    }
  });

  test('a mega item marks the section the page belongs to', async ({ page }) => {
    await page.goto('/hwio/header/');
    const item = page.locator('.catalog-stage [data-hwio-mega-trigger="products"]');
    await expect(item).toHaveAttribute('aria-current', 'true');
    const plain = page.locator('.catalog-stage .hwio-nav a[aria-current="page"]');
    expect(await item.evaluate((el) => getComputedStyle(el).color)).toBe(await plain.evaluate((el) => getComputedStyle(el).color));
  });
});

// Owner ruling R3: nothing of the page paints before its faces have decoded. The gate script runs
// in <head> before the styles, so it must wait for the @font-face rules instead of asking for a
// family nobody has declared yet (which resolves at once and opened the gate early).
test.describe('font gate', () => {
  test('the page stays behind the gate until its faces have arrived', async ({ page }) => {
    let release: () => void = () => {};
    const held = new Promise<void>((resolve) => { release = resolve; });
    await page.route('**/fonts/inter-*.woff2', async (route) => { await held; await route.continue(); });
    await page.goto('/hwio/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    await expect(page.locator('html')).toHaveClass(/fonts-loading/);
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('body > :not([data-hwio-font-exempt])')!).visibility)).toBe('hidden');
    release();
    await expect(page.locator('html')).toHaveClass(/fonts-ready/);
    await expect(page.locator('html')).not.toHaveClass(/fonts-loading|fonts-failed/);
  });
});

test.describe('motion under reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('nothing hides, counts or builds: the final state shows at once', async ({ page }) => {
    await page.goto('/hwio/motion/');
    await expect(page.locator('html')).not.toHaveClass(/hwio-reveal-on/);
    await expect(page.locator('[data-catalog-motion] li[data-hwio-reveal]').first()).toHaveAttribute('data-hwio-revealed', 'true');
    expect(await page.locator('[data-hwio-iso]').evaluate((el) => el.classList.contains('hwio-iso-anim'))).toBe(false);
    await page.goto('/hwio/figures/');
    await expect(page.locator('[data-hwio-count="7000"]')).toHaveText('7\u00a0000+');
  });
});

// The consent banner is part of the first paint on a visit without a stored choice: the inline
// bootstrap behind its markup shows it, not the consent runtime (which would add its module
// requests to the banner's paint; on a phone the banner is the page's largest text block).
test.describe('consent banner', () => {
  const banner = (page: Page) => page.locator('[data-hwio-consent]');
  // With every script file held back, only the inline bootstrap can have changed the banner.
  const withoutScriptFiles = (page: Page) => page.route('**/*.js', (route) => route.abort());
  const receipt = (version: string) => encodeURIComponent(JSON.stringify({ version, method: 'reject_all', locale: 'en', timestamp: '2026-11-10T00:00:00.000Z', categories: { necessary: true, preferences: false, statistics: false, marketing: false } }));

  test('a first visit has the banner before the consent runtime runs', async ({ page }) => {
    await withoutScriptFiles(page);
    await page.goto('/hwio/consent/');
    await expect(banner(page)).toBeVisible();
    expect(await page.evaluate(() => 'hwioConsent' in window)).toBe(false);
  });

  test('a stored choice keeps the banner out of the first paint', async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: 'hwio_cookie_consent', value: receipt('2026-09-05'), url: baseURL! }]);
    await withoutScriptFiles(page);
    await page.goto('/hwio/consent/');
    await expect(banner(page)).toBeHidden();
  });

  test('a choice stored under an older version is asked again by the runtime', async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: 'hwio_cookie_consent', value: receipt('2020-01-01'), url: baseURL! }]);
    await page.goto('/hwio/consent/');
    await expect(banner(page)).toBeVisible();
  });

  test('rejecting hides the banner, and the next visit starts without it', async ({ page }) => {
    await page.goto('/hwio/consent/');
    await banner(page).locator('[data-hwio-consent-reject]').click();
    await expect(banner(page)).toBeHidden();
    await withoutScriptFiles(page);
    await page.reload();
    await expect(banner(page)).toBeHidden();
  });
});

// The banner on a small screen leaves the page readable, and refusing is as easy as accepting: the two buttons
// stand side by side in boxes of the same size (until 2026-12-24 the banner covered 61 % of a phone).
test.describe('consent banner on small screens', () => {
  const labels = {
    english: null,
    // The longest labels in use; the accept button wraps onto a second line at 390 px.
    polish: { reject: 'Odrzuć wszystkie', customize: 'Dostosuj', accept: 'Zaakceptuj wszystkie' },
  };
  for (const [language, texts] of Object.entries(labels)) {
    for (const [width, height] of [[390, 664], [320, 568]]) {
      test(`reject equals accept and the page stays readable at ${width} x ${height} (${language})`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto('/hwio/consent/');
        const banner = page.locator('[data-hwio-consent]');
        const button = (name: string) => banner.locator(`[data-hwio-consent-${name}]`);
        await expect(banner).toBeVisible();
        for (const [name, text] of Object.entries(texts ?? {})) await button(name).evaluate((el, value) => { el.textContent = value; }, text);
        const box = async (target: Locator) => (await target.boundingBox())!;
        const [bar, reject, accept, customize] = await Promise.all([box(banner), box(button('reject')), box(button('accept')), box(button('customize'))]);
        expect(bar.height / height).toBeLessThan(0.45);
        expect(bar.y + bar.height).toBeCloseTo(height, 0);
        expect(reject.y).toBeCloseTo(accept.y, 0);
        expect(reject.width).toBeCloseTo(accept.width, 0);
        expect(reject.height).toBeCloseTo(accept.height, 0);
        expect(reject.height).toBeGreaterThanOrEqual(44);
        expect(customize.height).toBeGreaterThanOrEqual(24);
        expect(customize.y).toBeGreaterThanOrEqual(accept.y + accept.height);
        for (const name of ['reject', 'accept', 'customize']) {
          expect(await button(name).evaluate((el) => el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight), `${name} is cut off`).toBe(true);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
      });
    }
  }

  test('from 1024 px the title, the text and the three buttons share one row', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/hwio/consent/');
    const banner = page.locator('[data-hwio-consent]');
    await expect(banner.getByText('Cookie preferences')).toBeVisible();
    const boxes = await banner.locator('button').evaluateAll((els) => els.map((el) => el.getBoundingClientRect()).map(({ x, y }) => ({ x, y })));
    expect(boxes).toHaveLength(3);
    expect(new Set(boxes.map(({ y }) => y)).size).toBe(1);
    const text = (await banner.locator('p').last().boundingBox())!;
    expect(text.x + text.width).toBeLessThanOrEqual(boxes[0].x);
  });
});

// Form errors: a submit without a Turnstile token says why, and every failed attempt pushes one
// `form_error` dataLayer event with the form's generate_lead parameters, the reason and the HTTP status.
// The Turnstile script is replaced by a stub that plays one widget state (no Cloudflare in CI), and the
// Worker by a route.
test.describe('form errors', () => {
  type StubMode = 'pass' | 'interactive' | 'expired' | 'error' | 'unsupported';
  const TURNSTILE = /^https:\/\/challenges\.cloudflare\.com\/turnstile\/v0\/api\.js/;
  const ENDPOINT = 'https://submit.hardwario.com/api/submit';
  const GUID = '00000000-0000-0000-0000-000000000000';
  const MSG = {
    missing: 'Please confirm you are not a robot: tick the box above the button.',
    turnstile: 'The anti-spam check could not run in this browser. Please try again or write to ask@hardwario.com.',
    error: 'Something went wrong. Please try again or write to ask@hardwario.com.',
    success: 'Thank you. We will get back to you within two working days.',
  };
  const stub = (mode: StubMode) => `
    window.__turnstileStub = { renders: [] };
    window.turnstile = {
      render(el, opts) {
        window.__turnstileStub.renders.push({ appearance: opts.appearance });
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = 'cf-turnstile-response';
        el.appendChild(input);
        setTimeout(() => {
          const mode = ${JSON.stringify(mode)};
          if (mode === 'pass') { input.value = 'stub-token'; opts.callback('stub-token'); }
          if (mode === 'interactive') opts['before-interactive-callback']();
          if (mode === 'expired') { input.value = 'stale-token'; opts.callback('stale-token'); opts['expired-callback'](); }
          if (mode === 'error') opts['error-callback']('300030');
          if (mode === 'unsupported') opts['unsupported-callback']();
        }, 50);
        return String(window.__turnstileStub.renders.length);
      },
      reset() {},
      remove() {},
    };`;
  const form = (page: Page) => page.locator('form[data-hs-form="contact"]');
  const status = (page: Page) => form(page).locator('[data-hs-status]');
  const formErrors = (page: Page) => page.evaluate(() => ((window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer ?? []).filter((e) => e.event === 'form_error'));

  /** Stubs Turnstile (or blocks it), answers the Worker with `worker`, counts the POSTs that reach it. */
  async function open(page: Page, turnstile: StubMode | 'blocked', worker: number | 'abort' = 200) {
    const posts: string[] = [];
    await page.route(TURNSTILE, (route) => (turnstile === 'blocked' ? route.abort() : route.fulfill({ contentType: 'text/javascript', body: stub(turnstile) })));
    await page.route(ENDPOINT, async (route) => {
      const request = route.request();
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' };
      if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      posts.push(request.postData() ?? '');
      if (worker === 'abort') return route.abort();
      return route.fulfill({ status: worker, headers: cors, contentType: 'application/json', body: JSON.stringify(worker === 200 ? { ok: true } : { ok: false, error: 'stub' }) });
    });
    await page.goto('/hwio/form-errors/');
    return posts;
  }

  async function submit(page: Page) {
    await form(page).locator('[name="firstName"]').fill('Ada');
    await form(page).locator('[name="email"]').fill('ada@example.com');
    await form(page).locator('[name="message"]').fill('Hello');
    await form(page).getByRole('button', { name: 'Send request' }).click();
  }

  test('sent too early: every missed field is marked, not only the one the browser points at', async ({ page }) => {
    const posts = await open(page, 'pass');
    /** The names of the fields drawn with the error colour as their border. */
    const marked = () => form(page).evaluate((el) => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--color-error)';
      el.append(probe);
      const error = getComputedStyle(probe).color;
      probe.remove();
      return [...el.querySelectorAll<HTMLInputElement>('.input, .select, .textarea, .checkbox')].filter((field) => getComputedStyle(field).borderTopColor === error).map((field) => field.name);
    });
    const required = await form(page).evaluate((el) => [...el.querySelectorAll<HTMLInputElement>(':is(.input, .select, .textarea, .checkbox):required')].map((field) => field.name));
    expect(required.length).toBeGreaterThan(1);
    expect(await marked(), 'a fresh form shows no errors').toEqual([]);
    await form(page).getByRole('button', { name: 'Send request' }).click();
    await expect.poll(marked).toEqual(required);
    await form(page).locator('[name="email"]').fill('ada@example.com');
    await expect.poll(marked, 'a field put right loses its mark').toEqual(required.filter((name) => name !== 'email'));
    expect(posts).toEqual([]);
  });

  test('the widget is drawn with appearance interaction-only', async ({ page }) => {
    await open(page, 'pass');
    await form(page).locator('[name="firstName"]').focus();
    await expect.poll(() => page.evaluate(() => (window as unknown as { __turnstileStub?: { renders: { appearance: string }[] } }).__turnstileStub?.renders)).toEqual([{ appearance: 'interaction-only' }]);
  });

  test('a box shown and not ticked: the visitor is asked to tick it at once, nothing is sent, each attempt is counted', async ({ page }) => {
    const posts = await open(page, 'interactive');
    await submit(page);
    // Well under the 4 s token wait: a box waiting for the visitor ends the wait.
    await expect(status(page)).toHaveText(MSG.missing, { timeout: 2000 });
    await expect(form(page).getByRole('button', { name: 'Send request' })).toBeEnabled();
    await form(page).getByRole('button', { name: 'Send request' }).click();
    await expect.poll(async () => (await formErrors(page)).length).toBe(2);
    const events = await formErrors(page);
    expect(events[0]).toEqual({
      event: 'form_error', form_id: GUID, form_name: 'contact', form_kind: 'catalog-contact', trigger_location: 'catalog-form-errors',
      page_path: '/hwio/form-errors/', error_reason: 'turnstile_missing',
    });
    expect(JSON.stringify(events)).not.toContain('ada@example.com');
    expect(posts).toEqual([]);
  });

  test('an expired token counts as missing', async ({ page }) => {
    const posts = await open(page, 'expired');
    await submit(page);
    await expect(status(page)).toHaveText(MSG.missing, { timeout: 8000 });
    expect((await formErrors(page)).map((e) => e.error_reason)).toEqual(['turnstile_missing']);
    expect(posts).toEqual([]);
  });

  for (const turnstile of ['blocked', 'error', 'unsupported'] as const) {
    test(`a check that cannot run (${turnstile}): the could-not-run message and turnstile_unavailable`, async ({ page }) => {
      const posts = await open(page, turnstile);
      await submit(page);
      await expect(status(page)).toHaveText(MSG.turnstile, { timeout: 3000 });
      expect((await formErrors(page)).map((e) => e.error_reason)).toEqual(['turnstile_unavailable']);
      expect(posts).toEqual([]);
    });
  }

  for (const [answer, reason] of [[403, 'worker_4xx'], [503, 'worker_5xx']] as const) {
    test(`the Worker answers ${answer}: the generic error and ${reason} with the status`, async ({ page }) => {
      const posts = await open(page, 'pass', answer);
      await submit(page);
      await expect(status(page)).toHaveText(MSG.error);
      const events = await formErrors(page);
      expect(events.map((e) => [e.error_reason, e.error_status])).toEqual([[reason, answer]]);
      expect(posts).toHaveLength(1);
      expect(JSON.parse(posts[0]).turnstileToken).toBe('stub-token');
    });
  }

  test('no answer from the Worker: the generic error and network', async ({ page }) => {
    await open(page, 'pass', 'abort');
    await submit(page);
    await expect(status(page)).toHaveText(MSG.error);
    const events = await formErrors(page);
    expect(events.map((e) => e.error_reason)).toEqual(['network']);
    expect(events[0]).not.toHaveProperty('error_status');
  });

  test('a successful submit pushes no form_error', async ({ page }) => {
    const posts = await open(page, 'pass', 200);
    await submit(page);
    await expect(status(page)).toHaveText(MSG.success);
    expect(posts).toHaveLength(1);
    expect(await formErrors(page)).toEqual([]);
  });
});

// Form success: a form with data-hs-success-title (labels.successTitle) replaces its content with a confirmation
// panel, scrolled into view and focused; the again button brings the reset form back. A form without the title keeps
// the status line. The Worker is a route; consent is stubbed so the generate_lead push can be checked.
test.describe('form success', () => {
  const ENDPOINT = 'https://submit.hardwario.com/api/submit';
  const GUID = '00000000-0000-0000-0000-000000000000';
  const TITLE = 'Message sent';
  const TEXT = 'Thanks, we received your message. We will get back to you within two working days.';
  const contact = (page: Page) => page.locator('form[data-hs-form="contact"]');
  const newsletter = (page: Page) => page.locator('form[data-hs-form="newsletter"]');
  const panel = (page: Page) => contact(page).locator('[data-hs-done]');
  type Window2 = Window & { dataLayer?: Record<string, unknown>[]; __scrolls?: { panel: boolean; arg: unknown }[]; __xss?: number };

  async function open(page: Page) {
    const posts: string[] = [];
    await page.addInitScript(() => {
      const w = window as unknown as Window2 & { hwioConsent: unknown };
      w.hwioConsent = { allows: () => false, canTrack: () => true };
      w.__scrolls = [];
      const scrollIntoView = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (this: Element, arg?: boolean | ScrollIntoViewOptions) {
        w.__scrolls!.push({ panel: this.hasAttribute('data-hs-done'), arg });
        return scrollIntoView.call(this, arg);
      };
    });
    await page.route(ENDPOINT, async (route) => {
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' };
      if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      posts.push(route.request().postData() ?? '');
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
    });
    await page.goto('/hwio/form-success/');
    return posts;
  }

  async function fill(page: Page) {
    await contact(page).locator('[name="firstName"]').fill('Ada');
    await contact(page).locator('[name="email"]').fill('ada@example.com');
    await contact(page).locator('[name="message"]').fill('Hello');
  }
  const leads = (page: Page) => page.evaluate(() => ((window as unknown as Window2).dataLayer ?? []).filter((e) => e.event === 'generate_lead'));
  const panelScrolls = (page: Page) => page.evaluate(() => ((window as unknown as Window2).__scrolls ?? []).filter((s) => s.panel).map((s) => s.arg));

  test('a successful submit replaces the form with the panel, scrolled into view and focused', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 420 });
    const posts = await open(page);
    await fill(page);
    // Scroll to the end of the page and submit without Playwright scrolling: the form's top is out of view.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(await contact(page).evaluate((form) => form.getBoundingClientRect().top)).toBeLessThan(0);
    await contact(page).evaluate((form) => (form as HTMLFormElement).requestSubmit());

    await expect(panel(page)).toBeVisible();
    await expect(contact(page)).toHaveAttribute('data-hs-state', 'success');
    expect(await contact(page).evaluate((form) => form.firstElementChild?.hasAttribute('data-hs-done'))).toBe(true);
    await expect(panel(page)).toHaveAttribute('role', 'status');
    await expect(panel(page)).toHaveAttribute('tabindex', '-1');
    await expect(panel(page)).toHaveAccessibleName(TITLE);
    await expect(panel(page)).toHaveAccessibleDescription(TEXT);
    await expect(panel(page).locator('.hwio-form-done-title')).toHaveText(TITLE);
    await expect(panel(page).locator('.hwio-form-done-text')).toHaveText(TEXT);
    await expect(panel(page).locator('svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(panel(page).getByRole('button', { name: 'Send another message' })).toHaveAttribute('type', 'button');
    await expect(panel(page)).toBeFocused();
    await expect(panel(page)).toBeInViewport({ ratio: 1 });
    // Every other child is hidden; the status line stays empty.
    for (const name of ['firstName', 'email', 'message']) await expect(contact(page).locator(`[name="${name}"]`)).toBeHidden();
    await expect(contact(page).getByRole('button', { name: 'Send message' })).toBeHidden();
    await expect(contact(page).locator('[data-hs-status]')).toBeHidden();
    await expect(contact(page).locator('[data-hs-status]')).toHaveText('');
    // The submission and the success event are unchanged.
    expect(posts).toHaveLength(1);
    expect(await leads(page)).toEqual([{ event: 'generate_lead', form_id: GUID, form_name: 'contact', form_kind: 'catalog-contact', trigger_location: 'catalog-form-success', page_path: '/hwio/form-success/' }]);
  });

  test('the panel scrolls to the middle at once under reduced motion, and smoothly otherwise', async ({ page }) => {
    await open(page);
    await fill(page);
    await contact(page).getByRole('button', { name: 'Send message' }).click();
    await expect(panel(page)).toBeVisible();
    expect(await panelScrolls(page)).toEqual([{ block: 'center', behavior: 'instant' }]);

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await panel(page).getByRole('button', { name: 'Send another message' }).click();
    await fill(page);
    await contact(page).getByRole('button', { name: 'Send message' }).click();
    await expect(panel(page)).toBeVisible();
    expect(await panelScrolls(page)).toEqual([{ block: 'center', behavior: 'instant' }, { block: 'center', behavior: 'smooth' }]);
  });

  test('the again button brings the reset form back with the focus in its first field, ready for another message', async ({ page }) => {
    const posts = await open(page);
    await fill(page);
    await contact(page).getByRole('button', { name: 'Send message' }).click();
    await panel(page).getByRole('button', { name: 'Send another message' }).click();

    await expect(panel(page)).toHaveCount(0);
    await expect(contact(page)).not.toHaveAttribute('data-hs-state');
    await expect(contact(page).locator('[name="firstName"]')).toBeVisible();
    await expect(contact(page).locator('[name="firstName"]')).toBeFocused();
    for (const name of ['firstName', 'email', 'message']) await expect(contact(page).locator(`[name="${name}"]`)).toHaveValue('');
    await expect(contact(page).getByRole('button', { name: 'Send message' })).toBeEnabled();
    await expect(contact(page).locator('[data-hs-status]')).toBeHidden();

    await fill(page);
    await contact(page).getByRole('button', { name: 'Send message' }).click();
    await expect(panel(page)).toBeFocused();
    await expect(panel(page)).toHaveCount(1);
    expect(posts).toHaveLength(2);
    expect(await leads(page)).toHaveLength(2);
  });

  test('a form without a success title keeps the status line under the button', async ({ page }) => {
    const posts = await open(page);
    await newsletter(page).locator('[name="email"]').fill('ada@example.com');
    await newsletter(page).getByRole('button', { name: 'Subscribe' }).click();
    await expect(newsletter(page).locator('[data-hs-status]')).toHaveText('Thank you. You are subscribed.');
    await expect(newsletter(page).locator('[data-hs-status]')).toHaveClass(/hs-status-success/);
    await expect(newsletter(page).locator('[data-hs-done]')).toHaveCount(0);
    await expect(newsletter(page)).not.toHaveAttribute('data-hs-state');
    await expect(newsletter(page).locator('[name="email"]')).toBeVisible();
    expect(posts).toHaveLength(1);
  });

  test('copy from the attributes goes in as text, never as markup', async ({ page }) => {
    await open(page);
    const markup = '<img src="x" onerror="window.__xss = 1">';
    await contact(page).evaluate((form, value) => {
      form.setAttribute('data-hs-success-title', value);
      form.setAttribute('data-hs-again-label', value);
    }, markup);
    await fill(page);
    await contact(page).getByRole('button', { name: 'Send message' }).click();
    await expect(panel(page).locator('.hwio-form-done-title')).toHaveText(markup);
    await expect(panel(page).getByRole('button')).toHaveText(markup);
    await expect(panel(page).locator('img')).toHaveCount(0);
    expect(await page.evaluate(() => (window as unknown as Window2).__xss)).toBeUndefined();
  });

  test('at 320 px the panel fits without a sideways scroll', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page);
    await fill(page);
    await contact(page).getByRole('button', { name: 'Send message' }).click();
    await expect(panel(page)).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const box = (await panel(page).boundingBox())!;
    const again = (await panel(page).getByRole('button').boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
    expect(again.x).toBeGreaterThanOrEqual(box.x);
    expect(again.x + again.width).toBeLessThanOrEqual(box.x + box.width);
    expect(again.height).toBeGreaterThanOrEqual(44);
  });
});

// Form status line: shown, it is a compact status message of the Brand Guidelines (status messages, D53/D54), the
// state's disc with its glyph and Ink text on a 12 % tint, drawn by CSS on the runtime's textContent and state class.
// The form-success fixture's contact form gets a 503 (inline error), its newsletter form a 200 (inline success, no
// success title); the fixture's static specimens include an 18 rem column with www's header-menu text classes.
test.describe('form status line', () => {
  const ENDPOINT = 'https://submit.hardwario.com/api/submit';
  const ERROR = 'Something went wrong. Please try again or write to ask@hardwario.com.';
  const SUCCESS = 'Thank you. You are subscribed.';
  const THEMES = ['hwio', 'hwio-dark', 'er3o', 'er3o-dark'];
  const contact = (page: Page) => page.locator('form[data-hs-form="contact"]');
  const newsletter = (page: Page) => page.locator('form[data-hs-form="newsletter"]');
  interface Look { display: string; color: string; ink: string; background: string; tint: string; disc: string; discColor: string; glyph: string; glyphColor: string; mask: string; discSize: string; before: string; after: string }

  async function open(page: Page, theme = 'hwio') {
    await page.route(ENDPOINT, (route) => {
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' };
      if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      const fromContact = (route.request().postData() ?? '').includes('firstName');
      return route.fulfill({ status: fromContact ? 503 : 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ ok: !fromContact }) });
    });
    await page.goto(`/${theme}/form-success/`);
  }
  async function showError(page: Page) {
    await contact(page).locator('[name="firstName"]').fill('Ada');
    await contact(page).locator('[name="email"]').fill('ada@example.com');
    await contact(page).locator('[name="message"]').fill('Hello');
    await contact(page).getByRole('button', { name: 'Send message' }).click();
    await expect(contact(page).locator('[data-hs-status]')).toHaveText(ERROR);
  }
  async function showSuccess(page: Page) {
    await newsletter(page).locator('[name="email"]').fill('ada@example.com');
    await newsletter(page).getByRole('button', { name: 'Subscribe' }).click();
    await expect(newsletter(page).locator('[data-hs-status]')).toHaveText(SUCCESS);
  }
  /** The computed look of a status line, with the theme's role colours resolved the same way for comparison. */
  function look(status: Locator, state: 'success' | 'error') {
    return status.evaluate((el, s): Look => {
      const scope = el.closest('[data-theme]') ?? document.body;
      const probe = document.createElement('span');
      scope.appendChild(probe);
      const resolve = (prop: 'color' | 'backgroundColor', value: string) => { probe.style[prop] = value; const v = getComputedStyle(probe)[prop]; probe.style[prop] = ''; return v; };
      const cs = getComputedStyle(el), before = getComputedStyle(el, '::before'), after = getComputedStyle(el, '::after');
      const result = {
        display: cs.display, color: cs.color, ink: resolve('color', 'var(--color-base-content)'),
        background: cs.backgroundColor, tint: resolve('backgroundColor', `color-mix(in oklab, var(--color-${s}) 12%, transparent)`),
        disc: before.backgroundColor, discColor: resolve('backgroundColor', `var(--color-${s})`),
        glyph: after.backgroundColor, glyphColor: resolve('backgroundColor', `var(--color-${s}-content)`),
        mask: after.maskImage, discSize: `${before.width} ${before.height} ${before.borderRadius}`, before: before.content, after: after.content,
      };
      probe.remove();
      return result;
    }, state);
  }
  function expectStatusLook(l: Look, glyphPath: string) {
    expect(l.display).toBe('flex');
    expect(l.color).toBe(l.ink);
    expect(l.background).toBe(l.tint);
    expect(l.disc).toBe(l.discColor);
    expect(l.glyph).toBe(l.glyphColor);
    expect(l.mask).toContain(glyphPath);
    expect(l.discSize).toBe('18px 18px 50%');
    // Empty generated content: the disc puts no text into the page or the accessibility tree.
    expect([l.before, l.after]).toEqual(['""', '""']);
  }

  test('before a submit the status line is hidden and takes no space', async ({ page }) => {
    await open(page);
    for (const form of [contact(page), newsletter(page)]) {
      const status = form.locator('[data-hs-status]');
      await expect(status).toBeHidden();
      expect(await status.evaluate((el) => [getComputedStyle(el).display, el.getBoundingClientRect().height])).toEqual(['none', 0]);
    }
  });

  for (const theme of THEMES) {
    test(`the inline error and the inline success are status messages under ${theme}`, async ({ page }) => {
      await open(page, theme);
      await showError(page);
      await showSuccess(page);
      const error = contact(page).locator('[data-hs-status]');
      const success = newsletter(page).locator('[data-hs-status]');
      // A cross on the error disc, a check on the success disc (the glyphs of the guidelines' status discs).
      expectStatusLook(await look(error, 'error'), 'M7.68 7.68l8.64 8.64');
      expectStatusLook(await look(success, 'success'), 'M6.72 12.72l3.84 3.6');
      await expect(error).toHaveAttribute('role', 'status');
      expect(await error.evaluate((el) => (el as HTMLElement).innerText)).toBe(ERROR);
      expect(await error.ariaSnapshot()).toBe(`- status: ${ERROR}`);
      expect(await success.ariaSnapshot()).toBe(`- status: ${SUCCESS}`);
    });
  }

  test('a site class that sets a lighter text colour does not reach the message (www header menu)', async ({ page }) => {
    await open(page);
    const narrow = page.locator('[data-catalog-status-narrow] [data-hs-status]');
    await expect(narrow).toHaveCount(2);
    expectStatusLook(await look(narrow.nth(0), 'success'), 'M6.72 12.72l3.84 3.6');
    expectStatusLook(await look(narrow.nth(1), 'error'), 'M7.68 7.68l8.64 8.64');
    // The site's own size and line height still apply: 14 px at 1.45.
    expect(await narrow.nth(1).evaluate((el) => [getComputedStyle(el).fontSize, getComputedStyle(el).lineHeight])).toEqual(['14px', '20.3px']);
  });

  test('at 320 px and in an 18 rem column the disc sits beside the first line and every line clears it', async ({ page }) => {
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await open(page);
      await showError(page);
      await showSuccess(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const all = page.locator('[data-hs-status]:not([hidden])');
      await expect(all).toHaveCount(6);
      for (const status of await all.all()) {
        const m = await status.evaluate((el) => {
          const box = el.getBoundingClientRect();
          const cs = getComputedStyle(el), before = getComputedStyle(el, '::before');
          const range = document.createRange();
          range.selectNodeContents(el);
          const lines = Array.from(range.getClientRects());
          const discTop = box.top + parseFloat(cs.paddingTop) + parseFloat(before.marginTop);
          const textStart = box.left + parseFloat(cs.paddingLeft) + parseFloat(before.width) + parseFloat(cs.columnGap);
          return { left: box.left, right: box.right, discCentre: discTop + parseFloat(before.height) / 2, firstLineCentre: lines[0].top + lines[0].height / 2, textStart, lineLefts: lines.map((r) => r.left), lineRights: lines.map((r) => r.right) };
        });
        expect(m.left).toBeGreaterThanOrEqual(0);
        expect(m.right).toBeLessThanOrEqual(width);
        expect(Math.abs(m.discCentre - m.firstLineCentre)).toBeLessThanOrEqual(1.5);
        for (const left of m.lineLefts) expect(left).toBeGreaterThanOrEqual(m.textStart - 0.5);
        for (const right of m.lineRights) expect(right).toBeLessThanOrEqual(m.right);
      }
      await page.unrouteAll();
    }
  });
});

// The product glow's lengths are cqi of its frame (brand.json productGlow): a glowing cut-out outside a size container
// would take the viewport's width instead and grow with the window, and one whose nearest container is a whole panel
// would glow as if it filled the panel. Every component that draws one gives it its own frame: the nearest size
// container of each rendered glow is at most four times as wide as the glowing picture.
for (const width of [390, 1280]) {
  test(`White type reads on a white photograph, however long it is (${width} px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/hwio/');
    const cards = page.locator('.hwio-card-link:has(> .hwio-photo-words)');
    expect(await cards.count()).toBe(3);
    await page.addStyleTag({ content: '.hwio-card-link img { filter: brightness(0) invert(1); } .hwio-photo-words * { color: transparent !important; }' });
    for (const card of await cards.all()) {
      const lines = await card.evaluate((el) => {
        const frame = el.getBoundingClientRect();
        return [...el.querySelectorAll('.hwio-photo-words > *')].flatMap((line) => {
          const range = document.createRange();
          range.selectNodeContents(line);
          return [...range.getClientRects()].map((r) => r.top - frame.top);
        });
      });
      const shot = (await card.screenshot()).toString('base64');
      const contrast = await page.evaluate(async ({ shot, top }) => {
        const image = new Image();
        image.src = `data:image/png;base64,${shot}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d')!;
        context.drawImage(image, 0, 0);
        const [r] = context.getImageData(Math.round(image.width / 2), Math.max(0, Math.round(top) + 2), 1, 1).data;
        const c = r! / 255;
        const luminance = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        return 1.05 / (luminance + 0.05);
      }, { shot, top: Math.min(...lines) });
      expect(contrast).toBeGreaterThan(4.5);
    }
  });
}

test('an arrow or an icon never stands alone on the next line', async ({ page }) => {
  // Every width from a word to the whole label: the mark shares its line with the end of the last word.
  const orphans = (selector: string, mark: string) => page.locator(selector).first().evaluate((link, sel) => {
    const el = link.querySelector(sel)!;
    const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
    let last: Text | undefined;
    for (let node = walker.nextNode() as Text | null; node && !el.contains(node); node = walker.nextNode() as Text | null) if (node.data.trim()) last = node;
    const at = last!.data.trimEnd().length - 1;
    const box = link.parentElement!;
    const full = link.getBoundingClientRect().width;
    const lines = new Set<number>();
    let alone = 0;
    for (let width = Math.ceil(full) + 4; width > 40; width -= 1) {
      box.style.width = `${width}px`;
      const range = document.createRange();
      range.setStart(last!, at);
      range.setEnd(last!, at + 1);
      const letter = range.getBoundingClientRect();
      const box2 = el.getBoundingClientRect();
      lines.add(Math.round(link.getBoundingClientRect().height));
      if (box2.top >= letter.bottom - 2) alone += 1;
    }
    return { alone, wrapped: lines.size > 1 };
  }, mark);
  await page.goto('/hwio/');
  await page.evaluate(() => { document.body.style.hyphens = 'manual'; });
  expect(await orphans('[data-hwio-footer] ul a:has(svg):has-text("Visit Store")', 'svg')).toEqual({ alone: 0, wrapped: true });
  await page.goto('/hwio/diagram/');
  expect(await orphans('a:has-text("See the wiring")', '.hwio-arrow')).toEqual({ alone: 0, wrapped: true });
});

test('every product glow sits inside its own size container', async ({ page }) => {
  for (const theme of ['hwio', 'hwio-dark']) {
    await page.goto(`/${theme}/`);
    const glows = page.locator('.hwio-product-glow');
    expect(await glows.count()).toBeGreaterThan(5);
    const problems = await glows.evaluateAll((els) =>
      els.flatMap((el) => {
        const width = el.getBoundingClientRect().width;
        if (width === 0) return [];
        let p = el.parentElement;
        while (p && !['inline-size', 'size'].includes(getComputedStyle(p).containerType)) p = p.parentElement;
        if (!p) return [`no container: ${el.outerHTML.slice(0, 100)}`];
        const ratio = p.getBoundingClientRect().width / width;
        return ratio > 4 ? [`container ${ratio.toFixed(1)}x as wide: ${el.outerHTML.slice(0, 100)}`] : [];
      }),
    );
    expect(problems, `${theme}: glows without their own size container`).toEqual([]);
  }
});

// Cookie settings: a modal dialog. The page behind it stands still, the focus stays inside and goes back to the
// control that opened it (until 2026-12-24 it fell to the start of the page), and Escape on a page whose dialog is
// closed leaves the focus alone.
test.describe('cookie settings', () => {
  const dialog = (page: Page) => page.locator('[data-hwio-consent-modal]');
  const customize = (page: Page) => page.locator('[data-hwio-consent-customize]');
  const locked = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).overflowY === 'hidden');

  test('closing gives the focus back to the button that opened it', async ({ page }) => {
    await page.goto('/hwio/consent/');
    for (const close of [() => page.keyboard.press('Escape'), () => page.locator('[data-hwio-consent-close]').click()]) {
      await customize(page).click();
      await expect(dialog(page)).toBeVisible();
      expect(await dialog(page).evaluate((el) => el.contains(document.activeElement))).toBe(true);
      await close();
      await expect(dialog(page)).toBeHidden();
      await expect(customize(page)).toBeFocused();
    }
  });

  test('the page behind stands still while the dialog is open', async ({ page }) => {
    await page.goto('/hwio/consent/');
    const width = await page.evaluate(() => document.body.getBoundingClientRect().width);
    await customize(page).click();
    expect(await locked(page)).toBe(true);
    expect(await page.evaluate(() => document.body.getBoundingClientRect().width)).toBe(width);
    await page.keyboard.press('Escape');
    expect(await locked(page)).toBe(false);
  });

  test('Tab brings a focus that left the dialog back into it, and a choice frees the page', async ({ page }) => {
    await page.goto('/hwio/consent/');
    await customize(page).click();
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    await page.keyboard.press('Tab');
    expect(await dialog(page).evaluate((el) => el.contains(document.activeElement))).toBe(true);
    await dialog(page).locator('[data-hwio-consent-save]').click();
    await expect(dialog(page)).toBeHidden();
    await expect(page.locator('[data-hwio-consent]')).toBeHidden();
    expect(await locked(page)).toBe(false);
  });

  test('Escape without an open dialog leaves the focus where it is', async ({ page }) => {
    await page.goto('/hwio/consent/');
    const accept = page.locator('[data-hwio-consent] [data-hwio-consent-accept]');
    await accept.focus();
    await page.keyboard.press('Escape');
    await expect(accept).toBeFocused();
  });
});

// The banner with two buttons has no dialog: until 2027-01-02 "Cookie settings" did nothing there, so a visitor of
// www.enerooo.com could not take a consent back.
test.describe('cookie settings of the simple banner', () => {
  const banner = (page: Page) => page.locator('[data-hwio-consent]');
  const settings = (page: Page) => page.locator('[data-hwio-cookie-settings]');
  const marketing = (page: Page) => page.evaluate(() => (window as unknown as { hwioConsent: { allows(c: string): boolean } }).hwioConsent.allows('marketing'));

  test('the button shows the banner again and the new choice counts', async ({ page }) => {
    await page.goto('/er3o/consent-simple/');
    await banner(page).locator('[data-hwio-consent-accept]').click();
    await expect(banner(page)).toBeHidden();
    expect(await marketing(page)).toBe(true);
    await settings(page).click();
    await expect(banner(page)).toBeVisible();
    await expect(banner(page).locator('[data-hwio-consent-reject]')).toBeFocused();
    await banner(page).locator('[data-hwio-consent-reject]').click();
    await expect(banner(page)).toBeHidden();
    await expect(settings(page)).toBeFocused();
    expect(await marketing(page)).toBe(false);
  });

  test('Escape closes it and keeps the old choice; a first visit cannot escape the question', async ({ page }) => {
    await page.goto('/er3o/consent-simple/');
    await page.keyboard.press('Escape');
    await expect(banner(page)).toBeVisible();
    await banner(page).locator('[data-hwio-consent-accept]').click();
    await settings(page).click();
    await page.keyboard.press('Escape');
    await expect(banner(page)).toBeHidden();
    await expect(settings(page)).toBeFocused();
    expect(await marketing(page)).toBe(true);
  });
});

// Form fields: every visible control has a <label> of its own, so a click on the words puts the cursor in the field.
test.describe('form labels', () => {
  for (const theme of ['hwio', 'er3o']) {
    test(`a click on a label focuses its own field (${theme})`, async ({ page }) => {
      // Two forms on one page, both with an e-mail field.
      await page.goto(`/${theme}/form-success/`);
      const fields = page.locator('form[data-hs-form] .hwio-field');
      expect(await fields.count()).toBeGreaterThanOrEqual(4);
      for (const field of await fields.all()) {
        await field.locator('label').click();
        await expect(field.locator('input, select, textarea')).toBeFocused();
      }
      const ids = await page.locator('form[data-hs-form] [id]').evaluateAll((els) => els.map((el) => el.id));
      expect(new Set(ids).size).toBe(ids.length);
    });
  }
});

// On a phone a label longer than its button takes a second line and the button grows with it, on every theme and at
// every size; a label of one line leaves the button at the height of its size, and an icon button stays square.
test.describe('button labels on a phone', () => {
  test.use({ viewport: { width: 320, height: 640 } });
  const long = 'Rechnung in Odoo erstellen und anschließend verbindlich buchen';
  const sizes = ['btn-xs', 'btn-sm', 'btn-md', 'btn-lg'];

  // Buttons of one kind in a column of 240 px: their box, the box of their words, and the height of their size.
  const measure = (page: Page, label: string, classes: string[]) =>
    page.evaluate(({ label, classes }) => {
      const column = document.createElement('div');
      column.style.width = '240px';
      const buttons = classes.map((name, i) => {
        const button = document.createElement(i % 2 ? 'a' : 'button');
        button.className = `btn btn-primary ${name}`;
        button.textContent = label;
        column.append(button);
        return button;
      });
      document.querySelector('.catalog-stage')!.prepend(column);
      const measured = buttons.map((button, i) => {
        const words = document.createRange();
        words.selectNodeContents(button);
        const ruler = document.createElement('div');
        ruler.style.height = 'var(--size)';
        button.append(ruler);
        const size = parseFloat(getComputedStyle(ruler).height);
        ruler.remove();
        const box = button.getBoundingClientRect();
        const text = words.getBoundingClientRect();
        return {
          name: classes[i], size, width: box.width, height: box.height, lines: words.getClientRects().length,
          above: text.top - box.top, below: box.bottom - text.bottom, before: text.left - box.left, after: box.right - text.right,
        };
      });
      column.remove();
      return measured;
    }, { label, classes });

  for (const theme of ['hwio', 'er3o']) {
    test(`a long label stays inside its button (${theme})`, async ({ page }) => {
      await page.goto(`/${theme}/primitives/`);
      await page.evaluate(() => document.fonts.ready);
      for (const button of await measure(page, long, sizes)) {
        expect(button.lines, button.name).toBeGreaterThan(1);
        expect(button.width, button.name).toBeLessThanOrEqual(240);
        expect(button.height, button.name).toBeGreaterThan(button.size);
        for (const side of ['above', 'below', 'before', 'after'] as const) {
          expect(button[side], `${button.name} ${side}`).toBeGreaterThanOrEqual(3);
        }
      }
    });

    test(`a label of one line and an icon leave the button at its size (${theme})`, async ({ page }) => {
      await page.goto(`/${theme}/primitives/`);
      await page.evaluate(() => document.fonts.ready);
      for (const button of await measure(page, 'Buchen', sizes)) {
        expect(button.lines, button.name).toBe(1);
        expect(button.height, button.name).toBeCloseTo(button.size, 1);
      }
      for (const button of await measure(page, '+', ['btn-square btn-sm', 'btn-square'])) {
        expect(button.height, button.name).toBeCloseTo(button.size, 1);
        expect(button.width, button.name).toBeCloseTo(button.size, 1);
      }
    });
  }

  test('a small button beside a larger one keeps its height', async ({ page }) => {
    await page.goto('/hwio/primitives/');
    const [small, large] = await page.evaluate(() => {
      const row = document.createElement('div');
      row.style.display = 'flex';
      for (const size of ['btn-sm', 'btn-lg']) {
        const button = document.createElement('button');
        button.className = `btn btn-primary ${size}`;
        button.textContent = 'Buchen';
        row.append(button);
      }
      document.querySelector('.catalog-stage')!.prepend(row);
      return [...row.children].map((button) => button.getBoundingClientRect().height);
    });
    // Whole pixels, so the edges are sharp on an ordinary screen: 40 px small, 48 px large (the button height).
    expect([small, large]).toEqual([40, 48]);
  });

  test('a utility class on a button still has the last word', async ({ page }) => {
    await page.goto('/hwio/primitives/');
    const height = await page.evaluate(() => {
      const button = document.createElement('button');
      button.className = 'btn btn-primary';
      button.textContent = 'Buchen';
      const rule = new CSSStyleSheet();
      rule.replaceSync('@layer utilities { .probe-tall { min-height: 100px; } }');
      document.adoptedStyleSheets.push(rule);
      button.classList.add('probe-tall');
      document.querySelector('.catalog-stage')!.prepend(button);
      return button.getBoundingClientRect().height;
    });
    expect(height).toBe(100);
  });
});

// Paper and "Save as PDF" show the whole page: nothing waits for a scroll, and no fixed layer repeats on every sheet.
test.describe('print', () => {
  test.use({ reducedMotion: 'no-preference' });
  // What the browser does around printing, in its order.
  async function print(page: Page) {
    await page.evaluate(() => { window.dispatchEvent(new Event('beforeprint')); });
    await page.emulateMedia({ media: 'print' });
  }
  async function done(page: Page) {
    await page.emulateMedia({ media: 'screen' });
    await page.evaluate(() => { window.dispatchEvent(new Event('afterprint')); });
  }

  test('content that nobody has scrolled to is on the sheet', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 300 });
    await page.goto('/hwio/motion/');
    await expect(page.locator('html')).toHaveClass(/hwio-reveal-on/);
    const waiting = page.locator('[data-hwio-reveal]:not([data-hwio-revealed])');
    expect(await waiting.count()).toBeGreaterThan(0);
    await expect(waiting.last()).toHaveCSS('opacity', '0');
    await print(page);
    for (const el of await page.locator('[data-hwio-reveal]').all()) {
      expect(await el.evaluate((node) => [getComputedStyle(node).opacity, getComputedStyle(node).transform])).toEqual(['1', 'none']);
    }
    const hidden = await page.locator('.hwio-iso-frame').evaluateAll((frames) => frames.flatMap((f) => Array.from(f.querySelectorAll('.iso-object, .iso-pad, g.iso-radio'))).filter((el) => getComputedStyle(el).opacity !== '1').length);
    expect(hidden).toBe(0);
    await done(page);
    await expect(waiting.last()).toHaveCSS('opacity', '0');
  });

  test('the cookie banner and its settings stay off the paper', async ({ page }) => {
    await page.goto('/hwio/consent/');
    await expect(page.locator('[data-hwio-consent]')).toBeVisible();
    await print(page);
    await expect(page.locator('[data-hwio-consent]')).toBeHidden();
    await done(page);
    await page.locator('[data-hwio-consent-customize]').click();
    await print(page);
    await expect(page.locator('[data-hwio-consent-modal]')).toBeHidden();
  });

  test('gradient words and figures print as text, figures with their final value', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 200 });
    await page.goto('/hwio/figures/');
    const figure = page.locator('.hwio-key-figure');
    const other = page.locator('[data-hwio-count]').nth(1);
    await expect(other).toHaveAttribute('data-hwio-count-bound', 'true');
    await print(page);
    await expect(figure).toHaveText('7\u00a0000+');
    await expect(other).toHaveText('30+');
    expect(await figure.evaluate((el) => { const cs = getComputedStyle(el); return [cs.backgroundImage, cs.webkitTextFillColor === cs.color]; })).toEqual(['none', true]);
  });

  test('every logo of the moving row stands on the sheet once', async ({ page }) => {
    await page.goto('/hwio/logos/');
    await print(page);
    const track = page.locator('.hwio-marquee-track').first();
    await expect(track.locator('> [aria-hidden="true"]').first()).toBeHidden();
    const inside = await track.evaluate((el) => Array.from(el.querySelectorAll('img')).filter((img) => img.getClientRects().length).every((img) => { const r = img.getBoundingClientRect(); return r.left >= 0 && r.right <= document.documentElement.clientWidth; }));
    expect(inside).toBe(true);
  });

  test('a photograph under White type keeps its scrim', async ({ page }) => {
    await page.goto('/hwio/stories/');
    await print(page);
    const card = page.locator(':has(> .hwio-photo-words)').first();
    expect(await card.evaluate((el) => [getComputedStyle(el).printColorAdjust, getComputedStyle(el.querySelector('h3, p')!).printColorAdjust])).toEqual(['exact', 'exact']);
  });

  test('a dark page prints in the light theme and is dark again afterwards', async ({ page }) => {
    await page.goto('/hwio/header/');
    const html = page.locator('html');
    await page.evaluate(() => { document.documentElement.dataset.theme = 'hwio-dark'; });
    await print(page);
    await expect(html).toHaveAttribute('data-theme', 'hwio');
    await done(page);
    await expect(html).toHaveAttribute('data-theme', 'hwio-dark');
    expect(await page.evaluate(() => localStorage.getItem('hwio_theme'))).toBeNull();
  });
});

// A face that cannot load: the page and every themed part of it keep their own theme's fallback.
test('without its fonts each theme shows its own fallback face', async ({ page }) => {
  await page.route('**/*.woff2', (route) => route.abort());
  await page.goto('/er3o/hero/');
  await expect(page.locator('html')).toHaveClass(/fonts-failed/);
  const stack = (selector: string) => page.locator(selector).first().evaluate((el) => getComputedStyle(el).fontFamily.replace(/"/g, ''));
  expect(await stack('body')).toMatch(/^Inter Fallback, /);
  expect(await stack('.catalog-stage[data-theme="er3o"]')).toMatch(/^Poppins Fallback, /);
});

// Without JavaScript nothing stamps data-theme. The page still has its light theme, whichever one the site imports
// (the catalog's last light import is er3o; www.enerooo.com showed unthemed buttons until 2026-12-24).
test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a page without data-theme has the theme of its light import', async ({ page }) => {
    await page.route('**/er3o/primitives/', async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, body: (await response.text()).replace(/ data-theme="[^"]*"/g, '') });
    });
    await page.goto('/er3o/primitives/');
    await expect(page.locator('[data-theme]')).toHaveCount(0);
    await expect(page.locator('.catalog-stage .btn-primary').first()).toHaveCSS('background-color', 'rgb(41, 110, 167)');
    await expect(page.locator('body')).toHaveCSS('color', 'rgb(0, 23, 31)');
  });
});

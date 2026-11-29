import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { AXE_EXCEPTIONS } from './a11y-exceptions';

// Accessibility gate over the per-theme "all components" pages: WCAG 2.x A/AA rules, failing on
// serious and critical violations. Moderate and minor findings are attached to the report only, and so
// are the nodes excused in a11y-exceptions.ts (each tied to an owner decision or change request).
const THEMES = ['hwio', 'hwio-dark', 'hwio-forestry', 'hwio-forestry-dark', 'er3o', 'er3o-dark'];

for (const theme of THEMES) {
  test(`axe: no serious or critical violations under ${theme}`, async ({ page }, testInfo) => {
    await page.goto(`/${theme}/`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('[data-catalog-all]')).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    await testInfo.attach(`axe-${theme}.json`, { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    const blocking: typeof serious = [];
    for (const v of serious) {
      const selectors = AXE_EXCEPTIONS.filter((e) => e.rule === v.id && e.themes.includes(theme)).map((e) => e.selector);
      const nodes: typeof v.nodes = [];
      for (const n of v.nodes) {
        const excused = selectors.length > 0 && (await page.evaluate(([target, sel]) => document.querySelector(target)?.matches(sel) ?? false, [String(n.target[0]), selectors.join(', ')] as const));
        if (!excused) nodes.push(n);
      }
      if (nodes.length) blocking.push({ ...v, nodes });
    }
    const summary = blocking.map((v) => `${v.id} (${v.impact}, ${v.nodes.length} nodes): ${v.help}\n  ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join('\n  ')}`).join('\n');
    expect(blocking, summary).toEqual([]);
  });
}

// The forms success panel exists only after a submit, so it is checked on its own: the form-success fixture's contact
// form against a routed Worker, axe over the form in the success state.
for (const theme of THEMES) {
  test(`axe: no serious or critical violations in the form success panel under ${theme}`, async ({ page }, testInfo) => {
    await page.route('https://submit.hardwario.com/api/submit', (route) => {
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' };
      return route.fulfill({ status: route.request().method() === 'OPTIONS' ? 204 : 200, headers: cors, contentType: 'application/json', body: '{"ok":true}' });
    });
    await page.goto(`/${theme}/form-success/`);
    await page.evaluate(() => document.fonts.ready);
    const form = page.locator('form[data-hs-form="contact"]');
    await form.locator('[name="firstName"]').fill('Ada');
    await form.locator('[name="email"]').fill('ada@example.com');
    await form.locator('[name="message"]').fill('Hello');
    await form.getByRole('button', { name: 'Send message' }).click();
    await expect(form.locator('[data-hs-done]')).toBeFocused();
    // Contrast is measured on the settled panel, never during its (optional) fade.
    await page.waitForFunction(() => document.getAnimations().every((a) => a.playState === 'finished'));
    const results = await new AxeBuilder({ page }).include('form[data-hs-form="contact"]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    await testInfo.attach(`axe-form-success-${theme}.json`, { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    // The title, the text and the again button were measured and passed (not skipped or left incomplete).
    const measured = results.passes.filter((v) => v.id === 'color-contrast').flatMap((v) => v.nodes.map((n) => String(n.target[0])));
    expect(measured.filter((t) => t.includes('form-done'))).toEqual(['#hwio-form-done-1-title', '#hwio-form-done-1-text', '.hwio-form-done-again']);
  });
}

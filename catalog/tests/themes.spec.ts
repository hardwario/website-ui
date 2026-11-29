import { test, expect, type Page } from '@playwright/test';

const THEMES = ['hwio', 'hwio-dark', 'hwio-forestry', 'hwio-forestry-dark', 'er3o', 'er3o-dark'];

/** A full-page screenshot must not race image loading: load lazy images now and wait until every
    image has loaded (or failed) and decoded, so two consecutive captures are identical. */
async function settle(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const images = Array.from(document.images);
    images.forEach((img) => {
      if (img.loading === 'lazy') img.loading = 'eager';
    });
    await Promise.all(
      images.map(async (img) => {
        if (!img.complete) {
          await new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });
        }
        await img.decode().catch(() => undefined);
      }),
    );
  });
}

for (const theme of THEMES) {
  test(`all components render under ${theme}`, async ({ page }) => {
    await page.goto(`/${theme}/`);
    await settle(page);
    await expect(page.locator('[data-catalog-all]')).toBeVisible();
    await expect(page).toHaveScreenshot(`${theme}.png`, { fullPage: true });
  });
}

/** Submits the form-success fixture's contact form against a routed Worker; returns its success panel. */
async function formSuccessPanel(page: Page, theme: string) {
  await page.route('https://submit.hardwario.com/api/submit', (route) => {
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' };
    return route.fulfill({ status: route.request().method() === 'OPTIONS' ? 204 : 200, headers: cors, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto(`/${theme}/form-success/`);
  await settle(page);
  const form = page.locator('form[data-hs-form="contact"]');
  await form.locator('[name="firstName"]').fill('Ada');
  await form.locator('[name="email"]').fill('ada@example.com');
  await form.locator('[name="message"]').fill('Hello');
  await form.getByRole('button', { name: 'Send message' }).click();
  const panel = form.locator('[data-hs-done]');
  await expect(panel).toBeFocused();
  return panel;
}

for (const theme of THEMES) {
  test(`form success panel under ${theme}`, async ({ page }) => {
    const panel = await formSuccessPanel(page, theme);
    await expect(panel).toHaveScreenshot(`form-success-${theme}.png`);
  });
}

// The form status line as a status message: the form-success fixture's static specimens (success and error at full
// width and in an 18 rem column with www's header-menu text classes). The runtime path that sets the same state
// classes is covered by the behaviour and axe tests.
for (const theme of THEMES) {
  test(`form status line under ${theme}`, async ({ page }) => {
    await page.goto(`/${theme}/form-success/`);
    await settle(page);
    await expect(page.locator('[data-catalog-status]')).toHaveScreenshot(`form-status-${theme}.png`);
  });
}

test('consent banner shows on a fresh visit and hides after accept', async ({ page }) => {
  await page.goto('/hwio/consent/');
  const banner = page.locator('[data-hwio-consent]');
  await expect(banner).toBeVisible();
  await banner.locator('[data-hwio-consent-accept]').click();
  await expect(banner).toBeHidden();
  const cookie = (await page.context().cookies()).find((c) => c.name === 'hwio_cookie_consent');
  expect(cookie).toBeTruthy();
});

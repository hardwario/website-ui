import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ratio, over } from '../../brand/scripts/contrast.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const tokens = JSON.parse(read('../../brand/dist/tokens.json'));
const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

// The header stays over the page as it scrolls and lets a little of it through, so its text stands on
// the page's ground mixed with whatever is behind: the dark footer, a photo, a gradient. Black and
// white are the ends of all of it.
test('the header keeps its text readable over any page behind it, in every theme', () => {
  const header = read('../src/components/HWioHeader.astro').match(/<header class:list=\{\['([^']*)'/)[1];
  const alphas = [...header.matchAll(/bg-base-100(?:\/(\d+))?(?=\s|$)/g)].map((m) => Number(m[1] ?? 100) / 100);
  assert.ok(alphas.length > 0, 'the header names its ground');
  for (const theme of Object.values(tokens.themes)) {
    const { roles, extras } = theme;
    const extra = (name, fallback) => (isHex(extras[name]) ? extras[name] : fallback);
    for (const alpha of alphas) {
      for (const behind of ['#000000', '#ffffff', roles.neutral, extra('--hwio-footer-bar', roles.neutral)]) {
        const ground = over(roles['base-100'], behind, alpha);
        const texts = {
          'the current page': extra('--hwio-nav-active', roles.primary),
          'an entry under the pointer': extra('--hwio-nav-hover', roles.accent),
          'an entry': over(roles['base-content'], ground, 0.8),
        };
        for (const [what, colour] of Object.entries(texts)) {
          const got = ratio(colour, ground);
          assert.ok(got >= 4.5, `${theme.name}: ${what} on a ground of ${alpha * 100} % over ${behind} has ${got.toFixed(2)}:1`);
        }
      }
    }
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Product cut-outs (owner, 2026-12-15): white ground and the outer glow of the price-list thumbnails
// (company/docs scripts/product-thumbnails.py add_glow(): Ink, a wide blur of sigma 0.045 of the longer side at 30 %
// set 0.012 down, plus a tight blur of sigma 0.012 at 22 %). A CSS blur radius is twice the sigma, and on the web the
// product is about 80 % as wide as its frame, so in cqi of the frame: 1.9, 7.2 and 1.
const here = dirname(fileURLToPath(import.meta.url));
const brand = JSON.parse(readFileSync(join(here, '../src/brand.json'), 'utf8'));
const tokens = JSON.parse(readFileSync(join(here, '../dist/tokens.json'), 'utf8'));
const theme = (name) => readFileSync(join(here, `../../ui/src/styles/themes/${name}.css`), 'utf8');
const styles = readFileSync(join(here, '../../ui/src/styles/styles.css'), 'utf8');
const LIGHT = 'drop-shadow(0 0 1.9cqi rgb(37 37 50 / 0.22)) drop-shadow(0 1cqi 7.2cqi rgb(37 37 50 / 0.3))';

test('the glow token is the price-list recipe, scaled to the frame', () => {
  const g = brand.productGlow;
  assert.equal(brand.palette[g.color], '#252532', 'Ink');
  const cqi = (v) => parseFloat(v);
  const fill = 0.8;
  assert.ok(Math.abs(cqi(g.tight.blur) - 2 * 0.012 * fill * 100) < 0.05, 'tight blur');
  assert.ok(Math.abs(cqi(g.wide.blur) - 2 * 0.045 * fill * 100) < 0.05, 'wide blur');
  assert.ok(Math.abs(cqi(g.wide.y) - 0.012 * fill * 100) < 0.05, 'wide offset');
  assert.deepEqual([g.tight.opacity, g.wide.opacity], [0.22, 0.3]);
});

test('the HARDWARIO themes carry the glow: Ink on white, a weaker White on the dark ground', () => {
  assert.equal(tokens.themes.hwio.extras['--hwio-product-glow'], LIGHT);
  assert.match(theme('hwio'), new RegExp(`--hwio-product-glow: ${LIGHT.replace(/[()/.]/g, '\\$&')};`));
  const dark = tokens.themes['hwio-dark'].extras['--hwio-product-glow'];
  assert.match(dark, /^drop-shadow\(0 0 1\.9cqi rgb\(255 255 255 \/ ([\d.]+)\)\) drop-shadow\(0 1cqi 7\.2cqi rgb\(255 255 255 \/ ([\d.]+)\)\)$/);
  const [, tight, wide] = dark.match(/\/ ([\d.]+)\).*\/ ([\d.]+)\)/);
  assert.ok(Number(tight) < 0.22 && Number(wide) < 0.3, 'weaker than the light glow');
  assert.equal(tokens.themes['hwio-forestry'].extras['--hwio-product-glow'], LIGHT);
  assert.equal(tokens.themes['hwio-forestry-dark'].extras['--hwio-product-glow'], dark);
  // ENEROOO is outside the guidelines: no value, so the class falls back to the light recipe.
  assert.match(theme('er3o'), /--hwio-product-glow: initial;/);
});

test('styles.css: one glow class reading the token, a white frame that is a size container', () => {
  const rule = (sel) => styles.match(new RegExp(`\\n  ${sel.replace(/[.-]/g, '\\$&')} \\{([^}]*)\\}`))?.[1] ?? '';
  assert.equal(rule('.hwio-product-glow').trim(), `filter: var(--hwio-product-glow, ${LIGHT});`);
  const ground = rule('.hwio-cutout-ground');
  assert.match(ground, /background-color: var\(--color-base-100\);/);
  assert.match(ground, /container-type: inline-size;/);
  assert.doesNotMatch(styles, /hwio-cutout-ground[^{]*\{[^}]*base-200/, 'no gray ground behind a product');
});

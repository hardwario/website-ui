import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { hwioUi } from '../src/integration.mjs';

test('the 404 page of a language is written where Workers static assets look for it', () => {
  const out = mkdtempSync(join(tmpdir(), 'hwio-404-'));
  for (const dir of ['de/404', 'cs', 'products/404-guide']) mkdirSync(join(out, dir), { recursive: true });
  writeFileSync(join(out, '404.html'), 'en');
  writeFileSync(join(out, 'de/404/index.html'), 'de');
  writeFileSync(join(out, 'cs/index.html'), 'cs home');
  writeFileSync(join(out, 'products/404-guide/index.html'), 'a page');
  hwioUi({ assets: false }).hooks['astro:build:done']({ dir: pathToFileURL(`${out}/`) });
  assert.equal(readFileSync(join(out, 'de/404.html'), 'utf8'), 'de');
  assert.equal(existsSync(join(out, 'de/404')), false);
  assert.equal(readFileSync(join(out, '404.html'), 'utf8'), 'en');
  assert.equal(existsSync(join(out, 'cs/404.html')), false);
  assert.equal(existsSync(join(out, 'products/404-guide/index.html')), true);
});

test('one page file for every language writes the root page there, too', () => {
  const out = mkdtempSync(join(tmpdir(), 'hwio-404-'));
  mkdirSync(join(out, '404'));
  writeFileSync(join(out, '404/index.html'), 'en');
  hwioUi({ assets: false }).hooks['astro:build:done']({ dir: pathToFileURL(`${out}/`) });
  assert.equal(readFileSync(join(out, '404.html'), 'utf8'), 'en');
  assert.equal(existsSync(join(out, '404')), false);
});

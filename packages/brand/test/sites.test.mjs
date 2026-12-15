import test from 'node:test';
import assert from 'node:assert/strict';
import { hwioFooterSites, hwioSiteUrl } from '../dist/sites.js';

test('footer strip follows the owner rules', () => {
  // Engineering's 2026-07-19 exemption was lifted by the owner on 2026-09-06: full strip, self omitted.
  // Order Homepage · Engineering · Studio · Academy · Docs, STEM out of the strip (owner 2026-11-28); the store last
  // (owner 2026-12-15), except on www, whose footer links the store in its own column with campaign tags.
  assert.deepEqual(hwioFooterSites({ self: 'engineering', locale: 'en' }).map((s) => s.key), ['www', 'studio', 'academy', 'docs', 'store']);
  assert.deepEqual(hwioFooterSites({ self: 'studio', locale: 'en' }).map((s) => s.key), ['www', 'engineering', 'academy', 'docs', 'store']);
  assert.deepEqual(hwioFooterSites({ self: 'energy', locale: 'cs' }), []);
  assert.deepEqual(hwioFooterSites({ self: 'academy', locale: 'cs' }).map((s) => s.key), ['www', 'engineering', 'studio', 'store']);
  assert.deepEqual(hwioFooterSites({ self: 'www', locale: 'en' }).map((s) => s.key), ['engineering', 'studio', 'academy', 'docs']);
  assert.deepEqual(hwioFooterSites({ self: 'docs', locale: 'en' }).map((s) => s.key), ['www', 'engineering', 'studio', 'academy', 'store']);
  assert.deepEqual(hwioFooterSites({ self: 'stem', locale: 'en' }).map((s) => s.key), ['www', 'engineering', 'studio', 'academy', 'docs', 'store']);
  assert.deepEqual(hwioFooterSites({ self: 'store', locale: 'en' }).map((s) => s.key), ['www', 'engineering', 'studio', 'academy', 'docs']);
  assert.deepEqual(hwioFooterSites({ self: 'forestry', locale: 'en' }), []);
  assert.deepEqual(hwioFooterSites({ self: 'enerooo', locale: 'en' }), []);
});

test('the www entry is "Homepage" in the page\'s language', () => {
  const www = (locale) => hwioFooterSites({ self: 'studio', locale }).find((s) => s.key === 'www');
  assert.deepEqual([www('en').label, www('cs').label, www('sk').label, www('de').label, www('pl').label],
    ['Homepage', 'Hlavní stránka', 'Hlavná stránka', 'Startseite', 'Strona główna']);
  assert.equal(www('cs').href, 'https://www.hardwario.com/cs/');
  assert.equal(hwioFooterSites({ self: 'studio', locale: 'cs' }).find((s) => s.key === 'engineering').label, 'Engineering');
});

test('the store is "Store" in the page\'s language (GLOSSARY.md) and its language paths end without a slash', () => {
  const store = (locale) => hwioFooterSites({ self: 'studio', locale }).find((s) => s.key === 'store');
  assert.deepEqual([store('en').label, store('cs').label, store('sk').label, store('de').label, store('pl').label],
    ['Store', 'E-shop', 'E-shop', 'Shop', 'Sklep']);
  assert.deepEqual([store('en').href, store('cs').href, store('sk').href, store('de').href, store('pl').href], [
    'https://www.hardwario.store/',
    'https://www.hardwario.store/cs',
    'https://www.hardwario.store/sk',
    'https://www.hardwario.store/de',
    'https://www.hardwario.store/pl',
  ]);
  // The store's own strip names www "Homepage" in its language, like every other site's.
  assert.equal(hwioFooterSites({ self: 'store', locale: 'pl' }).find((s) => s.key === 'www').label, 'Strona główna');
});

test('family URLs are localised only where the site has the locale', () => {
  assert.equal(hwioSiteUrl('www', 'cs'), 'https://www.hardwario.com/cs/');
  assert.equal(hwioSiteUrl('docs', 'de'), 'https://docs.hardwario.com/');
  assert.equal(hwioSiteUrl('docs', 'cs'), 'https://docs.hardwario.com/cs/');
  assert.equal(hwioSiteUrl('engineering', 'en'), 'https://hardwario.engineering/');
  assert.equal(hwioSiteUrl('store', 'en'), 'https://www.hardwario.store/');
  assert.equal(hwioSiteUrl('store', 'cs'), 'https://www.hardwario.store/cs');
  assert.equal(hwioSiteUrl('store', 'hu'), 'https://www.hardwario.store/');
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hwioNoBreakSpaces } from '../src/typography.mjs';

const N = '\u00a0';
const page = (lang, body) => `<!doctype html><html class="a" lang="${lang}"><head><title>Dílna v Liberci</title></head><body>${body}</body></html>`;

test('a one-letter word holds the next one in Czech, Slovak and Polish, not in English or German', () => {
  assert.equal(hwioNoBreakSpaces('Dílna v Liberci a u vás', 'cs'), `Dílna v${N}Liberci a${N}u${N}vás`);
  assert.equal(hwioNoBreakSpaces('Praca w Libercu i z domu', 'pl-PL'), `Praca w${N}Libercu i${N}z${N}domu`);
  assert.equal(hwioNoBreakSpaces('A device, a cloud', 'en'), 'A device, a cloud');
  assert.equal(hwioNoBreakSpaces('Schritt a von b', 'de'), 'Schritt a von b');
  assert.equal(hwioNoBreakSpaces('mám dva psy', 'cs'), 'mám dva psy');
});

test('the word before an inline element holds it, the word before a block does not', () => {
  assert.equal(hwioNoBreakSpaces('<p>Více v <a href="/x">zásadách</a></p>', 'cs'), `<p>Více v${N}<a href="/x">zásadách</a></p>`);
  assert.equal(hwioNoBreakSpaces('<p>krok a <div>b</div>', 'cs'), '<p>krok a <div>b</div>');
});

test('a source line break after a one-letter word counts as its space', () => {
  assert.equal(hwioNoBreakSpaces('běží v\n      silech', 'cs'), `běží v${N}silech`);
});

test('a number holds its unit and its groups in every language', () => {
  assert.equal(hwioNoBreakSpaces('From 24 V to 65 °C, 20 % of 7 000 devices, 1 234 567 records', 'en'), `From 24${N}V to 65${N}°C, 20${N}% of 7${N}000 devices, 1${N}234${N}567 records`);
  assert.equal(hwioNoBreakSpaces('in 2025 100 Geräte, 4 Module, 3 mal', 'de'), 'in 2025 100 Geräte, 4 Module, 3 mal');
  assert.equal(hwioNoBreakSpaces('10 Mbit/s and 5 m²', 'en'), `10${N}Mbit/s and 5${N}m²`);
});

test('markup, scripts, code, titles and form options stay byte for byte', () => {
  const body = [
    '<script>const t = "a v b 24 V"</script><style>a > b { margin: 0 }</style>',
    '<pre><code>curl a v 24 V</code></pre><code>k v</code>',
    '<select><option>Doporučení v oboru</option></select><textarea>a v b</textarea>',
    '<svg><text>24 V</text></svg><!-- a v b -->',
    '<ul class="[&>li]:mt-2 a v b" data-text="v Liberci 24 V"></ul>',
  ].join('');
  assert.equal(hwioNoBreakSpaces(page('cs', body)), page('cs', body));
});

test('the page language comes from <html lang>, and a second pass changes nothing', () => {
  const once = hwioNoBreakSpaces(page('cs', '<p>Dílna v Liberci, 24 V</p>'));
  assert.equal(once, page('cs', `<p>Dílna v${N}Liberci, 24${N}V</p>`));
  assert.equal(hwioNoBreakSpaces(once), once);
});

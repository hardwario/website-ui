import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// A browser leaves backgrounds out of a print by default and paints a layer of gradients solid white. The fade at the
// edges of a product's frame lies over the product, so on paper every product was gone (found on store, 2026-12-31).
test('on paper no fade lies over a product', () => {
  const styles = readFileSync(new URL('../src/styles/styles.css', import.meta.url), 'utf8');
  const start = styles.indexOf('@media print {');
  assert.ok(start > 0, 'the styles for paper');
  let depth = 0;
  let end = start;
  do {
    if (styles[end] === '{') depth += 1;
    if (styles[end] === '}') depth -= 1;
    end += 1;
  } while (depth > 0 || !styles.slice(start, end).includes('{'));
  assert.match(styles.slice(start, end), /\.hwio-cutout-ground::after \{ display: none; \}/);
});

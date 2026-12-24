import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../src/styles/themes/', import.meta.url));
const themes = new Map(readdirSync(dir).map((f) => [f.replace('.css', ''), readFileSync(dir + f, 'utf8')]));
const declared = (css) => new Set([...css.matchAll(/^  (--(?:hwio|er3o)-[\w-]+):/gm)].map((m) => m[1]));

test('two theme pairs, a light and a dark one each', () => {
  assert.deepEqual([...themes.keys()].sort(), ['er3o', 'er3o-dark', 'hwio', 'hwio-dark']);
});

test('a light theme is its page default without a stamped data-theme, a dark one never', () => {
  for (const [name, css] of themes) {
    const light = !name.endsWith('-dark');
    assert.match(css, new RegExp(`\\n  default: ${light};\\n`), name);
    assert.equal(css.includes(`:where(:root), [data-theme="${name}"] {`), light, name);
    // A bare :root would weigh as much as [data-theme] and win over the other theme where both are imported.
    assert.doesNotMatch(css, /(^|[^(]):root(?!:not)/, name);
  }
});

test('every theme declares the same variables, so none reaches it from a theme around it', () => {
  const [first, ...rest] = [...themes].map(([name, css]) => ({ name, vars: [...declared(css)].sort() }));
  for (const t of rest) assert.deepEqual(t.vars, first.vars, `${t.name} against ${first.name}`);
});

test('the fallback stack is the theme font without its first family', () => {
  for (const [name, css] of themes) {
    const stack = css.match(/--hwio-font-sans: ([^;]+);/)[1];
    assert.equal(css.match(/--hwio-font-fallback: ([^;]+);/)[1], stack.split(', ').slice(1).join(', '), name);
  }
});

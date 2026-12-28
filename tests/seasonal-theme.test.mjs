import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../app.css', import.meta.url), 'utf8');

test('la période saisonnière est calculée automatiquement depuis le mois local', () => {
  assert.match(html, /new Date\(\)\.getMonth\(\) \+ 1/);
  assert.match(html, /setAttribute\('data-season', season\)/);
  assert.match(html, /'winter'/);
  assert.match(html, /'spring'/);
  assert.match(html, /'summer'/);
  assert.match(html, /'autumn'/);
});

test('chaque période dispose de son propre décor sur l’écran d’accueil', () => {
  for (const season of ['winter', 'spring', 'summer', 'autumn']) {
    assert.match(css, new RegExp('html\\[data-season="' + season + '"\\] \\.splash::after'));
  }
});

test('le décor reste non interactif et respecte la réduction des animations', () => {
  assert.match(css, /\.splash::after\s*\{[^}]*pointer-events:\s*none/s);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\.splash::after\s*\{\s*animation:\s*none/s);
});

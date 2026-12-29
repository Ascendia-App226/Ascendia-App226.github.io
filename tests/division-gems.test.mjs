import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const svg = await readFile(new URL('../division-gems.svg', import.meta.url), 'utf8');
const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../app.css', import.meta.url), 'utf8');

test('les cinq divisions possèdent une illustration dédiée dans le sprite partagé', () => {
  for (const id of ['ambre', 'jade', 'saphir', 'rubis', 'amethyste']) {
    assert.match(svg, new RegExp('id="gem-' + id + '"'));
  }
});

test('les illustrations partagent un viewBox carré et des facettes colorées', () => {
  assert.match(svg, /viewBox="0 0 128 128"/);
  assert.match(svg, /linearGradient/);
  assert.match(svg, /filter id="gemShadow"/);
});

test('le composant gemme référence le sprite unique, sans géométrie parallèle embarquée', () => {
  assert.match(app, /division-gems\.svg#gem-/);
  assert.doesNotMatch(app, /var GEMS =/);
});

test('les cinq couleurs de division restent distinctes et suffisamment affirmées', () => {
  for (const color of ['#D9A441', '#38A879', '#4C7FE0', '#D94A68', '#A078DC']) {
    assert.ok(css.includes(color), 'couleur manquante : ' + color);
  }
});

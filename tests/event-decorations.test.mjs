import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../app.css', import.meta.url), 'utf8');

test('les événements fixes sont détectés selon le calendrier', () => {
  assert.match(html, /setAttribute\('data-event', event \|\| 'default'\)/);
  for (const id of ['new-year', 'valentines', 'halloween', 'christmas']) {
    assert.ok(html.includes("id: '" + id + "'"));
    assert.ok(css.includes('html[data-event="' + id + '"]'));
  }
});

test('les plages d’événements peuvent traverser le changement d’année', () => {
  assert.match(html, /current >= first && current <= last[\s\S]*current >= first \|\| current <= last/);
});

test('les événements à dates mobiles peuvent être configurés avec leurs dates officielles', () => {
  assert.match(html, /var EVENT_OVERRIDES = \[\]/);
  assert.match(html, /new Date\(item\.start\)/);
  assert.match(html, /new Date\(item\.end\)/);
});

test('hors événement, aucun décor spécial ne reste affiché', () => {
  assert.match(css, /html\[data-event="default"\] \.splash::after \{ display: none; \}/);
});

test('le décor reste non interactif et respecte la réduction des animations', () => {
  assert.match(css, /\.splash::after\s*\{[^}]*pointer-events:\s*none/s);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\.splash::after\s*\{\s*animation:\s*none/s);
});

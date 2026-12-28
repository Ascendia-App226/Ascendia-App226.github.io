import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../app.css', import.meta.url), 'utf8');
const accessibilityStart = css.indexOf('/* ---------- Accessibilité tactile et clavier ---------- */');
const accessibility = css.slice(accessibilityStart);

test('les contrôles interactifs disposent d’un focus clavier visible', () => {
  assert.ok(accessibilityStart >= 0, 'bloc accessibilité absent');
  assert.match(accessibility, /:where\(button, a, input, select, textarea, \[tabindex\]\):focus-visible/);
  assert.match(accessibility, /outline: 3px solid #C9D3EF/);
});

test('les interactions tactiles évitent le délai de double-tap', () => {
  assert.match(accessibility, /button, a \{ touch-action: manipulation; \}/);
  assert.match(accessibility, /-webkit-tap-highlight-color: transparent/);
});

test('les contrôles désactivés restent visuellement identifiables', () => {
  assert.match(accessibility, /:where\(button, input, select, textarea\):disabled/);
  assert.match(accessibility, /cursor: not-allowed/);
});

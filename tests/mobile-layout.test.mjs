import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../app.css', import.meta.url), 'utf8');

test('la mise en page reste contenue et adaptée aux hauteurs mobiles', () => {
  assert.match(css, /\.screen\s*\{[^}]*max-width:\s*480px/s);
  assert.match(css, /body\s*\{[^}]*min-height:\s*100dvh/s);
  assert.match(css, /padding:\s*calc\(20px \+ env\(safe-area-inset-top, 0px\)\)[^;]*env\(safe-area-inset-bottom, 0px\)/s);
});

test('la navigation fixe laisse la place aux zones de sécurité Android et iOS', () => {
  assert.match(css, /\.tabs\s*\{[^}]*padding-bottom:\s*env\(safe-area-inset-bottom, 0px\)/s);
  assert.match(css, /\.app\s*\{[^}]*padding-bottom:\s*calc\(86px \+ env\(safe-area-inset-bottom, 0px\)\)/s);
});

test('les principaux contrôles tactiles ont une taille minimale confortable', () => {
  assert.match(css, /\.btn\s*\{[^}]*min-height:\s*52px/s);
  assert.match(css, /\.icon-btn\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px/s);
  assert.match(css, /\.tabs button\s*\{[^}]*min-height:\s*62px/s);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../app.css', import.meta.url), 'utf8');
const themeStart = css.indexOf('/* ---------- Identité visuelle Ascendia : indigo & perle ---------- */');
const theme = css.slice(themeStart);

test('la palette principale est indigo et perle', () => {
  assert.ok(themeStart >= 0, 'bloc de thème absent');
  assert.match(css, /--nuit: #11152F/);
  assert.match(css, /--nuit-2: #1B2144/);
  assert.match(css, /--perle: #ECEEF5/);
});

test('les éléments décoratifs multicolores sont remplacés par une gamme cohérente', () => {
  assert.match(theme, /body::before\s*\{[^}]*#727FAE[^}]*#C9D0E3/s);
  assert.match(theme, /\.stairs i\s*\{[^}]*linear-gradient\(180deg, #DDE2F0, #8794BD\)/s);
  assert.doesNotMatch(theme, /linear-gradient\(90deg, var\(--ambre\), var\(--jade\), var\(--saphir\), var\(--rubis\), var\(--amethyste\)\)/);
});

test('les animations respectent la préférence de réduction du mouvement', () => {
  assert.match(theme, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(theme, /transition-duration: \.01ms !important/);
});

test('les couleurs de lancement et de la PWA correspondent au thème', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const manifest = await readFile(new URL('../manifest.webmanifest', import.meta.url), 'utf8');
  assert.match(html, /name="theme-color" content="#11152F"/);
  assert.match(manifest, /"background_color": "#11152F"/);
  assert.match(manifest, /"theme_color": "#11152F"/);
});

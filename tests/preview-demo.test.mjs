import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../preview/ascendia-demo.html', import.meta.url), 'utf8');

test('la démonstration est explicitement en lecture seule et utilise des données fictives', () => {
  assert.match(html, /DÉMONSTRATION VISUELLE/);
  assert.match(html, /DONNÉES FICTIVES/);
  assert.match(html, /PROFIL FICTIF/);
  assert.match(html, /MODE LECTURE/);
});

test('la démonstration ne charge aucun client ni endpoint de production', () => {
  assert.doesNotMatch(html, /supabase\.co|auth\/v1|rest\/v1|app\.js/i);
  assert.doesNotMatch(html, /<form\b|<input\b/i);
});

test('les cinq illustrations partagées sont utilisées dans les écrans', () => {
  for (const id of ['ambre', 'jade', 'saphir', 'rubis', 'amethyste']) {
    assert.match(html, new RegExp('division-gems\\.svg#gem-' + id));
  }
});

test('le compte à rebours local simule une fenêtre de 48 heures et se met à jour', () => {
  assert.match(html, /48\*60\*60\*1000/);
  assert.match(html, /setInterval\(tick,1000\)/);
  assert.match(html, /home-countdown/);
  assert.match(html, /match-countdown/);
});

test('la navigation reste limitée aux cinq vues de démonstration', () => {
  for (const id of ['home', 'divisions', 'matches', 'ranking', 'profile']) {
    assert.match(html, new RegExp('id="' + id + '"'));
    assert.match(html, new RegExp('data-view="' + id + '"'));
  }
});

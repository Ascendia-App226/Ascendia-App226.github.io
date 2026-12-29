import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../beta.html', import.meta.url), 'utf8');
const scriptMatch = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)].at(-1);

test('le script embarqué de la bêta est syntaxiquement valide', () => {
  assert.ok(scriptMatch, 'script embarqué introuvable');
  assert.doesNotThrow(() => new vm.Script(scriptMatch[1]));
});

test('les décorations sont associées à des fêtes ou événements, pas aux saisons', () => {
  for (const event of ['christmas', 'ramadan', 'tabaski', 'easter', 'newyear', 'women', 'labour', 'heritage', 'national']) {
    assert.ok(html.includes(event), 'événement manquant : ' + event);
  }
  for (const season of ['winter', 'spring', 'summer', 'autumn']) {
    assert.ok(!html.includes('data-season="' + season + '"'), 'thème saisonnier détecté : ' + season);
  }
});

test('le calendrier garde une option neutre et un aperçu organisateur', () => {
  assert.match(html, /Calendrier automatique/);
  assert.match(html, /event-preview/);
  assert.match(html, /auto='event'/);
});

test('les dates de Pâques sont calculées et les dates lunaires restent à confirmer', () => {
  assert.match(html, /function easterDate\\(year\\)/);
  assert.match(html, /dates lunaires devront être confirmées chaque année/);
});

test('les animations respectent la préférence de mouvement réduit', () => {
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../beta.html', import.meta.url), 'utf8');
const open = html.lastIndexOf('<script>');
const close = html.indexOf('</script>', open);
const script = open >= 0 && close >= 0 ? html.slice(open + 8, close) : '';

test('la feuille de style ne contient pas de séparateur de ligne échappé invalide', () => {
  assert.ok(!html.includes('\\\\n.topbar'), 'séparateur CSS littéral détecté');
});

test('le script embarqué de la bêta est syntaxiquement valide', () => {
  assert.ok(script, 'script embarqué introuvable');
  assert.doesNotThrow(() => new vm.Script(script));
});

test('les décorations sont associées à des fêtes ou événements, pas aux saisons', () => {
  for (const event of ['christmas', 'ramadan', 'tabaski', 'easter', 'newyear', 'women', 'labour', 'heritage', 'national']) {
    assert.ok(html.includes(event), 'événement manquant : ' + event);
  }
  for (const season of ['winter', 'spring', 'summer', 'autumn']) {
    assert.ok(!html.includes('data-season="' + season + '"'), 'thème saisonnier détecté : ' + season);
  }
  assert.ok(html.includes('<body data-season="neutral">'), 'la bêta doit démarrer sur le thème neutre');
});

test('le calendrier garde une option automatique et un aperçu organisateur', () => {
  assert.ok(html.includes('Calendrier automatique'));
  assert.ok(html.includes('event-preview'));
  assert.ok(html.includes("auto='event'"));
});

test('les dates de Pâques sont calculées et les dates lunaires restent à confirmer', () => {
  assert.ok(html.includes('function easterDate(year)'));
  assert.ok(html.includes('dates lunaires devront être confirmées chaque année'));
});

test('les animations respectent la préférence de mouvement réduit', () => {
  assert.ok(html.includes('prefers-reduced-motion:reduce'));
});

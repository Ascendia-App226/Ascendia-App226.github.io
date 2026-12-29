import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = source.indexOf('  function matchCountdownLabel(');
const end = source.indexOf('\n  function competitionError', start);
assert.ok(start >= 0 && end > start, 'helper de compte à rebours introuvable');
const matchCountdownLabel = vm.runInNewContext(source.slice(start, end) + '\nmatchCountdownLabel');

test('formate les jours, heures, minutes et secondes restantes', () => {
  const now = Date.parse('2026-12-29T12:00:00.000Z');
  const deadline = '2026-12-30T13:01:01.000Z';
  assert.equal(
    matchCountdownLabel(deadline, now),
    'Temps restant : 1 j 01 h 01 min 01 s'
  );
});

test('omet les jours lorsque le délai est inférieur à 24 heures', () => {
  const now = Date.parse('2026-12-29T12:00:00.000Z');
  const deadline = '2026-12-29T14:05:09.000Z';
  assert.equal(
    matchCountdownLabel(deadline, now),
    'Temps restant : 02 h 05 min 09 s'
  );
});

test('signale une échéance absente ou invalide', () => {
  const now = Date.parse('2026-12-29T12:00:00.000Z');
  assert.equal(matchCountdownLabel(null, now), 'Temps restant : échéance indisponible');
  assert.equal(matchCountdownLabel('date-invalide', now), 'Temps restant : échéance indisponible');
});

test('signale un délai écoulé à la seconde de l’expiration', () => {
  const now = Date.parse('2026-12-29T12:00:00.000Z');
  assert.equal(
    matchCountdownLabel('2026-12-29T11:59:59.000Z', now),
    'Temps restant : délai écoulé'
  );
  assert.equal(
    matchCountdownLabel('2026-12-29T12:00:00.000Z', now),
    'Temps restant : délai écoulé'
  );
});

test('le centre de matchs actualise le compte à rebours chaque seconde', () => {
  assert.match(source, /window\.setInterval\(updateMatchCountdown, 1000\)/);
  assert.match(source, /window\.clearInterval\(countdownTimer\)/);
  assert.match(source, /role: 'timer'/);
});

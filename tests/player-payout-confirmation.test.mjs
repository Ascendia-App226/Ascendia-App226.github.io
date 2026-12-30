import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('player home exposes a dedicated payout screen', () => {
  assert.match(app, /text: 'Mes gains', onclick: function \(\) \{ goto\('\/gains'\); \}/);
  assert.match(app, /routes\['\/gains'\]/);
  assert.match(app, /SB\.select\('payouts'/);
  assert.match(app, /player_id=eq\.?' \+ encodeURIComponent\(SB\.user\(\)\.id\)/);
});

test('player can confirm receipt or report a missing payout', () => {
  assert.match(app, /SB\.rpc\('confirm_payout_received'/);
  assert.match(app, /SB\.rpc\('report_payout_missing'/);
  assert.match(app, /p_payout: payout\.id/);
});

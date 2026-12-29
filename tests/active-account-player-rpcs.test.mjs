import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sql = readFileSync(
  new URL('../docs/sql/patches/20261229_active_account_player_rpcs.sql', import.meta.url),
  'utf8'
);

const functions = [
  'choose_leftover_option',
  'confirm_payout_received',
  'declare_payment',
  'decline_promotion',
  'report_payout_missing'
];

for (const name of functions) {
  test(`${name} rejects accounts that are not active`, () => {
    const match = sql.match(new RegExp(
      `create or replace function public\\.${name}\\b([\\s\\S]*?)\\$function\\$;`,
      'i'
    ));
    assert.ok(match, `missing SQL definition for ${name}`);
    assert.match(match[1], /security definer/i);
    assert.match(match[1], /set search_path to 'public'/i);
    assert.match(match[1], /auth\.uid\(\)/i);
    assert.match(match[1], /status\s*=\s*'active'/i);
    assert.match(match[1], /raise exception 'ACCOUNT_NOT_ACTIVE'/i);
  });
}

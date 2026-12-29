import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sql = readFileSync(new URL('../docs/sql/patches/20261229_payment_window_concurrency.sql', import.meta.url), 'utf8');

test('reservation locks the season row before inserting a seat', () => {
  const match = sql.match(/create or replace function public\.reserve_seat\b[\s\S]*?as \$function\$([\s\S]*?)\$function\$;/i);
  assert.ok(match, 'missing reserve_seat');
  assert.match(match[1], /from public\.seasons where id = p_season for update/i);
});

test('payment declaration locks season then entry and checks account status', () => {
  const match = sql.match(/create or replace function public\.declare_payment\b[\s\S]*?as \$function\$([\s\S]*?)\$function\$;/i);
  assert.ok(match, 'missing declare_payment');
  assert.match(match[1], /status = 'active'/i);
  assert.match(match[1], /from public\.seasons where id = e\.season_id for update/i);
  assert.match(match[1], /from public\.season_entries where id = p_entry and player_id = me for update/i);
  assert.match(match[1], /REGISTRATION_CLOSED/);
});

test('payment window close and draw refuse unresolved declared payments', () => {
  for (const name of ['close_payment_window','run_draw']) {
    const match = sql.match(new RegExp(
      'create or replace function public\\\\.' + name + '\\\\b[\\\\s\\\\S]*?as \\\\$function\\\\$([\\\\s\\\\S]*?)\\\\$function\\\\$;',
      'i'
    ));
    assert.ok(match, 'missing ' + name);
    assert.match(match[1], /PENDING_PAYMENTS_REMAIN/);
    assert.match(match[1], /p\.status = 'pending'/);
  }
});

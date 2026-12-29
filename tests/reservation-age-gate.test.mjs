import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sql = readFileSync(
  new URL('../docs/sql/patches/20261229_reservation_age_gate.sql', import.meta.url),
  'utf8'
);

test('reserve_seat enforces the 18+ eligibility rule on the server', () => {
  const match = sql.match(/create or replace function public\.reserve_seat\b[\s\S]*?as \$function\$([\s\S]*?)\$function\$;/i);
  assert.ok(match, 'missing reserve_seat definition');
  assert.match(sql, /security definer/i);
  assert.match(sql, /set search_path to 'public'/i);
  assert.match(match[1], /auth\.uid\(\)/i);
  assert.match(match[1], /from public\.profile_private/i);
  assert.match(match[1], /birth_date is not null/i);
  assert.match(match[1], /birth_date <= \(current_date - interval '18 years'\)::date/i);
  assert.match(match[1], /raise exception 'AGE_MIN_18'/i);
});

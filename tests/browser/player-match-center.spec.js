import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const userId = '11111111-1111-4111-8111-111111111111';
const opponentId = '22222222-2222-4222-8222-222222222222';
const match = {
  id: 501,
  round: 1,
  deadline_at: '2027-01-03T12:00:00Z',
  status: 'scheduled',
  score_a: null,
  score_b: null,
  entered_by: null,
  proof_path: null,
  proof_path_b: null,
  player_a: userId,
  player_b: opponentId,
  playerA: { pseudo: 'Kaito' },
  playerB: { pseudo: 'MangaPro' },
  pool: { number: 2, division_id: 1 }
};

async function mockBackend(page, onRpc = () => {}) {
  await page.addInitScript(({ userId }) => {
    localStorage.setItem('asc.session', JSON.stringify({
      access_token: 'test-access-token',
      refresh_token: 'test-refresh-token',
      expires_at: 4102444800,
      user: { id: userId, email: 'player@example.test' }
    }));
  }, { userId });

  await page.route('https://dxhthvmubidybjlpjisb.supabase.co/**', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname;

    if (path === '/rest/v1/profiles') {
      return route.fulfill({ json: [{
        id: userId, pseudo: 'Kaito', status: 'active',
        role: 'player', division_id: 1, referral_code: 'KAITO01'
      }] });
    }
    if (path === '/rest/v1/profile_private') {
      return route.fulfill({ json: [{ id: userId, lang: 'fr', tutorial_done: true }] });
    }
    if (path === '/rest/v1/rpc/my_pools') {
      return route.fulfill({ json: [77] });
    }
    if (path === '/rest/v1/matches') {
      return route.fulfill({ json: [match] });
    }
    if (path === '/rest/v1/pools') {
      return route.fulfill({ json: [{ id: 77, number: 2, division_id: 1 }] });
    }
    if (path === '/rest/v1/rpc/match_opponent_info') {
      return route.fulfill({ json: { efootball_id: 'EF-OPPONENT-77' } });
    }
    if (path === '/rest/v1/rpc/pool_standings') {
      return route.fulfill({ json: [
        { player_id: userId, pseudo: 'Kaito', played: 1, wins: 1, draws: 0, losses: 0, goals_for: 2, goals_against: 1, goal_diff: 1, points: 3 },
        { player_id: opponentId, pseudo: 'MangaPro', played: 1, wins: 0, draws: 0, losses: 1, goals_for: 1, goals_against: 2, goal_diff: -1, points: 0 }
      ] });
    }
    if (path.startsWith('/storage/v1/object/proofs/')) {
      onRpc('upload', request);
      return route.fulfill({ status: 200, body: '{}' });
    }
    if (path === '/rest/v1/rpc/submit_score' ||
        path === '/rest/v1/rpc/confirm_score' ||
        path === '/rest/v1/rpc/dispute_score') {
      onRpc(path.split('/').pop(), request);
      return route.fulfill({ status: 200, body: '{}' });
    }
    return route.fulfill({ status: 404, json: { message: 'Unexpected mocked request: ' + path } });
  });
}

test('player can submit a match result only with a screenshot', async ({ page }) => {
  const calls = [];
  await mockBackend(page, (name, request) => {
    let body = null;
    try { body = request.postDataJSON(); } catch (_) { body = request.postData(); }
    calls.push({ name, body });
  });
  await page.goto('/#/matchs');

  await expect(page.getByRole('heading', { name: 'Mes matchs' })).toBeVisible();
  await expect(page.getByText('Journée 1 · MangaPro')).toBeVisible();
  await expect(page.getByText('ID eFootball adverse : EF-OPPONENT-77')).toBeVisible();

  await page.getByLabel('Tes buts').fill('2');
  await page.getByLabel('Buts adverses').fill('1');
  await page.getByRole('button', { name: 'Envoyer le résultat' }).click();
  await expect(page.getByText('Ajoute la capture du résultat avant l’envoi.')).toBeVisible();
  expect(calls.some(call => call.name === 'submit_score')).toBe(false);

  const logoPath = fileURLToPath(new URL('../../logo.png', import.meta.url));
  const screenshot = readFileSync(logoPath);
  await page.locator('input[type="file"]').setInputFiles({
    name: 'score.png', mimeType: 'image/png', buffer: screenshot
  });
  await page.getByRole('button', { name: 'Envoyer le résultat' }).click();
  await expect.poll(() => calls.some(call => call.name === 'submit_score')).toBe(true);
  const submission = calls.find(call => call.name === 'submit_score').body;
  expect(submission.p_match).toBe(501);
  expect(submission.p_score_a).toBe(2);
  expect(submission.p_score_b).toBe(1);
  expect(submission.p_proof).toContain(userId + '/matches/501-');
});

test('player can view their pool standings', async ({ page }) => {
  await mockBackend(page);
  await page.goto('/#/classement');

  await expect(page.getByRole('heading', { name: 'Classement de ma poule' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Poule #2 · Ambre' })).toBeVisible();
  await expect(page.getByText('Kaito')).toBeVisible();
  await expect(page.getByText('3 pts')).toBeVisible();
  await expect(page.getByText('1 MJ · 1 V · 0 N · 0 D · Diff. 1')).toBeVisible();
});

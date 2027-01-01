import { test, expect } from '@playwright/test';

const userId = '11111111-1111-4111-8111-111111111111';
const opponentId = '22222222-2222-4222-8222-222222222222';

test('player calendar loads real match deadlines from their pools', async ({ page }) => {
  await page.addInitScript(({ userId }) => {
    localStorage.setItem('asc.session', JSON.stringify({
      access_token: 'test-access-token',
      refresh_token: 'test-refresh-token',
      expires_at: 4102444800,
      user: { id: userId, email: 'player@example.test' }
    }));
  }, { userId });

  await page.route('https://dxhthvmubidybjlpjisb.supabase.co/**', async route => {
    const url = new URL(route.request().url());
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
    if (path === '/rest/v1/rpc/my_pools') return route.fulfill({ json: [77] });
    if (path === '/rest/v1/matches') {
      return route.fulfill({ json: [
        {
          id: 501, round: 1, deadline_at: '2027-01-02T12:00:00Z',
          status: 'scheduled', score_a: null, score_b: null,
          player_a: userId, player_b: opponentId,
          playerA: { pseudo: 'Kaito' }, playerB: { pseudo: 'MangaPro' },
          pool: { number: 2, division_id: 1 }
        },
        {
          id: 502, round: 2, deadline_at: '2027-01-03T12:00:00Z',
          status: 'confirmed', score_a: 2, score_b: 1,
          player_a: opponentId, player_b: userId,
          playerA: { pseudo: 'MangaPro' }, playerB: { pseudo: 'Kaito' },
          pool: { number: 2, division_id: 1 }
        },
        {
          id: 503, round: 3, deadline_at: null,
          status: 'scheduled', score_a: null, score_b: null,
          player_a: userId, player_b: opponentId,
          playerA: { pseudo: 'Kaito' }, playerB: { pseudo: 'MangaPro' },
          pool: { number: 2, division_id: 1 }
        }
      ] });
    }
    return route.fulfill({ status: 404, json: { message: 'Unexpected mocked request: ' + path } });
  });

  await page.goto('/#/calendrier');
  await expect(page.getByRole('heading', { name: 'Mon calendrier' })).toBeVisible();
  await expect(page.getByText('Matchs à venir')).toBeVisible();
  await expect(page.getByText('Journée 1 · MangaPro')).toBeVisible();
  await expect(page.getByText('Journée 2 · MangaPro')).toBeVisible();
  await expect(page.getByText('Sans échéance')).toBeVisible();
  await expect(page.getByText('Journée 3 · MangaPro')).toBeVisible();
});

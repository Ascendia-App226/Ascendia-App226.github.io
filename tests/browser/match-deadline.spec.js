import { test, expect } from '@playwright/test';

const userId = '11111111-1111-4111-8111-111111111111';
const opponentId = '22222222-2222-4222-8222-222222222222';

test('expired match exposes the 15-minute evidence window and submits proof', async ({ page }) => {
  const deadline = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  let claimed = false;

  await page.addInitScript(({ userId }) => {
    localStorage.setItem('asc.session', JSON.stringify({
      access_token: 'test-access-token',
      refresh_token: 'test-refresh-token',
      expires_at: 4102444800,
      user: { id: userId, email: 'player@example.test' }
    }));
    window.createImageBitmap = async () => ({ width: 1, height: 1 });
    HTMLCanvasElement.prototype.getContext = () => ({ drawImage() {} });
    HTMLCanvasElement.prototype.toBlob = function (callback) {
      callback(new Blob(['compressed-test-proof'], { type: 'image/jpeg' }));
    };
  }, { userId });

  await page.route('https://dxhthvmubidybjlpjisb.supabase.co/**', async route => {
    const url = new URL(route.request().url());
    const path = url.pathname;
    if (path === '/rest/v1/profiles') return route.fulfill({ json: [{
      id: userId, pseudo: 'Kaito', status: 'active', role: 'player',
      division_id: 1, referral_code: 'KAITO01'
    }] });
    if (path === '/rest/v1/profile_private') return route.fulfill({ json: [{
      id: userId, lang: 'fr', tutorial_done: true
    }] });
    if (path === '/rest/v1/rpc/my_pools') return route.fulfill({ json: [77] });
    if (path === '/rest/v1/rpc/match_opponent_info') return route.fulfill({ json: null });
    if (path === '/rest/v1/match_messages') return route.fulfill({ json: [] });
    if (path === '/rest/v1/matches') return route.fulfill({ json: [{
      id: 701, round: 1, deadline_at: deadline, status: claimed ? 'disputed' : 'scheduled',
      score_a: null, score_b: null, entered_by: null, proof_path: null, proof_path_b: null,
      extension_requested_by: null, extended_by: null, player_a: userId, player_b: opponentId,
      playerA: { pseudo: 'Kaito' }, playerB: { pseudo: 'Rival' },
      pool: { number: 1, division_id: 1 }
    }] });
    if (path.startsWith('/storage/v1/object/proofs/')) {
      return route.fulfill({ status: 200, json: { Key: 'proof' } });
    }
    if (path === '/rest/v1/rpc/claim_match_deadline') {
      claimed = true;
      return route.fulfill({ status: 204, body: '' });
    }
    return route.fulfill({ status: 404, json: { message: 'Unexpected mocked request: ' + path } });
  });

  await page.goto('/#/matchs');
  await expect(page.getByText('15 min pour déposer une preuve de refus')).toBeVisible();
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'preuve.png',
    mimeType: 'image/png',
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/xioAAAAASUVORK5CYII=', 'base64')
  });
  const claimResponse = page.waitForResponse(response =>
    response.url().includes('/rest/v1/rpc/claim_match_deadline')
  );
  await page.getByRole('button', { name: 'Déposer une preuve de refus' }).click();
  const response = await claimResponse;
  expect(response.status()).toBeLessThan(300);
});

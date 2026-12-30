import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/beta-evenements.html?e2e=1');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('player and organizer work, event creation persists, no uncaught JS errors', async ({ page }, testInfo) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await expect(page.getByRole('heading', { name: 'Espace joueur test' })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('player-home.png'), fullPage: true });

  await page.getByRole('button', { name: /Organisateur test/ }).click();
  await expect(page.getByRole('heading', { name: 'Créer un événement' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Événements créés' })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('organizer-empty.png'), fullPage: true });

  await page.getByLabel('Nom de l’événement').fill('Tournoi automatisé Ascendia');
  await page.getByLabel('Description').fill('Événement fictif créé par le test navigateur.');
  await page.getByRole('button', { name: 'Créer l’événement' }).click();

  await expect(page.getByRole('heading', { name: 'Tournoi automatisé Ascendia' })).toBeVisible();
  await expect(page.getByText(/1 événement\(s\) dans ce navigateur/)).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('organizer-created.png'), fullPage: true });

  await page.reload();
  await page.getByRole('button', { name: /Organisateur test/ }).click();
  await expect(page.getByRole('heading', { name: 'Tournoi automatisé Ascendia' })).toBeVisible();

  expect(pageErrors, 'Uncaught browser JavaScript errors').toEqual([]);
});

import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/beta-annonces.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('organizer can publish an announcement with a poster locally', async ({ page }, testInfo) => {
  await page.getByLabel('Titre de l\'annonce').fill('Ouverture du tournoi bêta');
  await page.getByLabel('Message').fill('Les inscriptions de démonstration sont ouvertes.');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lZ8AAAAASUVORK5CYII=', 'base64');
  await page.getByLabel('Affiche ou visuel (facultatif)').setInputFiles({ name: 'affiche-test.png', mimeType: 'image/png', buffer: png });
  await expect(page.getByAltText('Aperçu de l\'affiche')).toBeVisible();
  await page.getByRole('button', { name: 'Publier maintenant' }).click();
  await expect(page.getByText('Ouverture du tournoi bêta')).toBeVisible();
  await expect(page.getByText('Publié', { exact: true })).toBeVisible();
  await expect(page.locator('#posts img[alt^="Affiche :"]')).toHaveCount(1);
  await page.screenshot({ path: testInfo.outputPath('announcement-published.png'), fullPage: true });
});

test('organizer can schedule an announcement and reject a past date', async ({ page }) => {
  await page.getByLabel('Titre de l\'annonce').fill('Mise à jour de la plateforme');
  await page.getByLabel('Message').fill('Une nouvelle version arrive bientôt.');
  const past = new Date(Date.now() - 3600000).toISOString().slice(0, 16);
  await page.getByLabel('Date de publication (pour programmer)').fill(past);
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Programmer' }).click();
  await expect(page.locator('#posts')).toContainText('Aucune annonce');
  const future = new Date(Date.now() + 3600000).toISOString().slice(0, 16);
  await page.getByLabel('Date de publication (pour programmer)').fill(future);
  await page.getByRole('button', { name: 'Programmer' }).click();
  await expect(page.getByText('Mise à jour de la plateforme')).toBeVisible();
  await expect(page.getByText('Programmé', { exact: true })).toBeVisible();
});

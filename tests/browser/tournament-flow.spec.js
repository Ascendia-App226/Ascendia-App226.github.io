import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/beta-evenements.html?e2e=1');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

const identities = [
  { id: 'player-kaito', name: 'Kaito_09' },
  { id: 'player-manga', name: 'MangaPro' }
];

async function choosePlayer(page, id) {
  await page.getByLabel('Identité du joueur').selectOption(id);
}

async function createEvent(page, title, trophyMode = 'manual', trophyChoice = 'classic') {
  await page.getByRole('button', { name: /Organisateur test/ }).click();
  await page.getByLabel('Nom de l’événement').fill(title);
  await page.getByLabel('Description').fill('Parcours automatisé de validation Ascendia.');
  await page.getByLabel('Nombre de places').fill('8');
  await page.getByLabel('Attribution du trophée').selectOption(trophyMode);
  if (trophyMode === 'manual') {
    await page.getByLabel('Modèle de trophée').selectOption(trophyChoice);
  } else if (trophyMode === 'event') {
    await page.locator('label.field').filter({ hasText: /^Type d’événement/ }).locator('select').selectOption('championship');
  } else if (trophyMode === 'division') {
    await page.locator('label.field').filter({ hasText: /^Public concerné/ }).locator('select').selectOption('division');
    await page.locator('label.field').filter({ hasText: /^Division concernée/ }).locator('select').selectOption('Jade');
  }
  await page.getByRole('button', { name: 'Créer l’événement' }).click();
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
}

async function registerAndApprove(page, player) {
  await page.getByRole('button', { name: /Joueur test/ }).click();
  await choosePlayer(page, player.id);
  await page.getByRole('button', { name: 'Demander une inscription' }).click();
  await page.getByRole('button', { name: 'Générer et joindre la capture fictive' }).click();
  await expect(page.getByText('Preuve fictive envoyée · en attente de validation')).toBeVisible();

  await page.getByRole('button', { name: /Organisateur test/ }).click();
  const proofRow = page.locator('.card').filter({ hasText: player.name }).last();
  await expect(proofRow.getByRole('button', { name: 'Valider' })).toBeVisible();
  await proofRow.getByRole('button', { name: 'Valider' }).click();
  const eventCard = page.locator('.card').filter({ has: page.getByRole('heading', { name: 'Parcours complet Ascendia' }) }).last();
  await expect(eventCard.getByText(/1 \/ 8 places confirmées|2 \/ 8 places confirmées/)).toBeVisible();
}

test('trophies: all manual models render and event/division mapping is applied', async ({ page }, testInfo) => {
  await page.getByRole('button', { name: /Organisateur test/ }).click();

  const manualModels = ['classic', 'crown', 'star', 'orbital'];
  for (const [index, model] of manualModels.entries()) {
    const title = 'Trophée manuel ' + model;
    await page.getByLabel('Nom de l’événement').fill(title);
    await page.getByLabel('Attribution du trophée').selectOption('manual');
    await page.getByLabel('Modèle de trophée').selectOption(model);
    await page.getByRole('button', { name: 'Créer l’événement' }).click();
    const eventCard = page.locator('.card').filter({ hasText: title }).last();
    await expect(eventCard.locator('svg.poster-art')).toHaveCount(1);
    await page.screenshot({ path: testInfo.outputPath('trophy-' + model + '.png'), fullPage: true });
  }

  await createEvent(page, 'Trophée type championnat', 'event');
  const eventTrophy = page.locator('.card').filter({ hasText: 'Trophée type championnat' }).last();
  await expect(eventTrophy.locator('svg.poster-art')).toHaveCount(1);

  await createEvent(page, 'Trophée division Jade', 'division');
  const divisionTrophy = page.locator('.card').filter({ hasText: 'Trophée division Jade' }).last();
  await expect(divisionTrophy.locator('svg.poster-art')).toHaveCount(1);
  await expect(divisionTrophy.locator('.poster')).toHaveAttribute('style', /--event-color:\s*#00A878/i);
});

test('full tournament flow: two fictional players, approvals, draw, score, dispute and organizer review', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.getByRole('button', { name: /Organisateur test/ }).click();
  await page.getByLabel('Nom de l’événement').fill('Parcours complet Ascendia');
  await page.getByLabel('Description').fill('Test entièrement fictif.');
  await page.getByRole('button', { name: 'Créer l’événement' }).click();
  await expect(page.getByRole('heading', { name: 'Parcours complet Ascendia' })).toBeVisible();

  for (const player of identities) await registerAndApprove(page, player);

  await page.getByRole('button', { name: /Organisateur test/ }).click();
  const event = page.locator('.card').filter({ hasText: 'Parcours complet Ascendia' }).last();
  await event.getByRole('button', { name: 'Fermer les inscriptions' }).click();
  await expect(event.getByText('Inscriptions fermées')).toBeVisible();
  await event.getByRole('button', { name: 'Publier le tirage' }).click();
  await expect(event.getByRole('heading', { name: 'Tirage publié', exact: true })).toBeVisible();
  await expect(event.locator('.match-box')).toHaveCount(1);
  await page.screenshot({ path: testInfo.outputPath('draw-published.png'), fullPage: true });

  await page.getByRole('button', { name: /Joueur test/ }).click();
  await choosePlayer(page, identities[0].id);
  await expect(page.getByLabel('Score de ' + identities[0].name)).toBeVisible();
  await page.getByLabel(/^Score de /).first().fill('3');
  await page.getByLabel(/^Score de /).nth(1).fill('1');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lZ8AAAAASUVORK5CYII=', 'base64');
  await page.getByLabel('Capture du résultat (image)').setInputFiles({ name: 'resultat-test.png', mimeType: 'image/png', buffer: png });
  await page.getByRole('button', { name: 'Soumettre le résultat' }).click();
  await expect(page.getByText('Résultat soumis', { exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('score-submitted.png'), fullPage: true });

  await choosePlayer(page, identities[1].id);
  await expect(page.getByRole('button', { name: 'Contester' })).toBeVisible();
  page.once('dialog', dialog => dialog.accept('Le score de démonstration doit être vérifié.'));
  await page.getByRole('button', { name: 'Contester' }).click();
  await expect(page.getByText('Contesté')).toBeVisible();

  await page.getByRole('button', { name: /Organisateur test/ }).click();
  await expect(page.getByRole('button', { name: 'Valider le score déclaré' })).toBeVisible();
  await page.getByRole('button', { name: 'Valider le score déclaré' }).click();
  await expect(page.getByText('Vérifié par l’organisateur')).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('organizer-reviewed.png'), fullPage: true });
  expect(errors).toEqual([]);
});

import { test, expect } from '@playwright/test';

test('PWA: service worker caches the app shell, skips HTTP errors and serves offline navigation', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    }
  });

  const scriptUrl = await page.evaluate(() => navigator.serviceWorker.controller.scriptURL);
  expect(scriptUrl).toMatch(/\/sw\.js$/);

  const cachedShell = await page.evaluate(async () => {
    const cache = await caches.open('asc-v5');
    return {
      app: Boolean(await cache.match(new URL('app.js', location.href).href)),
      styles: Boolean(await cache.match(new URL('app.css', location.href).href))
    };
  });
  expect(cachedShell).toEqual({ app: true, styles: true });

  const missingStatus = await page.evaluate(async () => {
    const response = await fetch('/__ascendia_pwa_missing_test__.txt');
    const cache = await caches.open('asc-v5');
    return { status: response.status, cached: Boolean(await cache.match('/__ascendia_pwa_missing_test__.txt')) };
  });
  expect(missingStatus).toEqual({ status: 404, cached: false });

  await context.setOffline(true);
  await page.goto('/__ascendia_offline_navigation_test__');
  await expect(page).toHaveTitle('Ascendia');
  await context.setOffline(false);
});

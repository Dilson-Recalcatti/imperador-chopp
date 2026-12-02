import { test, expect } from '@playwright/test';

const routes = [
  { path: '/', name: 'principal' },
  { path: '/noivas', name: 'noivas' },
  { path: '/corporate', name: 'corporate' },
  { path: '/bares', name: 'bares' },
  { path: '/universitarios', name: 'universitarios' },
  { path: '/distribuidores', name: 'distribuidores' },
  { path: '/privacidade', name: 'privacidade' },
];

for (const route of routes) {
  test(`responsividade sem overflow — ${route.name}`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page.locator('h1')).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, 'a página não deve rolar na horizontal').toBeLessThanOrEqual(1);

    await expect(page.locator('footer')).toBeVisible();
  });
}

test('menu mobile abre e navega', async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 0) >= 1024, 'menu mobile só existe abaixo de 1024px');
  await page.goto('/');
  await page.locator('header summary').click();
  await expect(page.locator('header details nav').getByRole('link', { name: 'Noivas' })).toBeVisible();
});

test('CTA fixo aparece no mobile e some no desktop', async ({ page, viewport }) => {
  await page.goto('/');
  const quickActions = page.getByRole('region', { name: 'Ações rápidas' });
  if ((viewport?.width ?? 0) < 1024) {
    await expect(quickActions).toBeVisible();
  } else {
    await expect(quickActions).toBeHidden();
  }
});

test('calculadora atualiza o volume', async ({ page }) => {
  await page.goto('/');
  const liters = page.locator('[data-liters]');
  const before = await liters.textContent();
  await page.locator('#calc-guests').fill('200');
  await page.locator('#calc-hours').fill('6');
  await expect(liters).not.toHaveText(before ?? '');
  await expect(page.locator('[data-barrels]')).toContainText('barris');
});

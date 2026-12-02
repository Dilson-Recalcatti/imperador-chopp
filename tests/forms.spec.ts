import { test, expect, type Page } from '@playwright/test';

async function fillValidEvent(page: Page) {
  await page.locator('#nome').fill('Maria Teste');
  await page.locator('#whatsapp').fill('(11) 99999-9999');
  await page.locator('#cidade').fill('São Paulo — 01000-000');
  await page.locator('#data-evento').fill('2027-06-12');
  await page.locator('#convidados').fill('120');
  await page.locator('#consent').check();
}

test('formulário bloqueia envio vazio e destaca campos', async ({ page }) => {
  await page.goto('/');
  await page.locator('#orcamento').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Enviar pedido de orçamento' }).click();

  await expect(page.locator('[data-error-for="nome"]')).toBeVisible();
  await expect(page.locator('[data-error-for="whatsapp"]')).toBeVisible();
  await expect(page.locator('[data-error-for="consent"]')).toBeVisible();
  await expect(page.locator('[data-form-status]')).toContainText('Revise os campos');
  await expect(page.locator('#nome')).toHaveAttribute('aria-invalid', 'true');
});

test('envia lead para o endpoint configurado', async ({ page }) => {
  let payload: Record<string, unknown> | undefined;
  await page.route('**/api/lead', async (route) => {
    payload = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });

  await page.goto('/');
  await page.evaluate(() => {
    document.querySelector<HTMLFormElement>('[data-lead-form]')!.dataset.endpoint = '/api/lead';
  });
  await fillValidEvent(page);
  await page.getByRole('button', { name: 'Enviar pedido de orçamento' }).click();

  await expect(page.locator('[data-form-success]')).toBeVisible();
  expect(payload?.nome).toBe('Maria Teste');
  expect(payload?.convidados).toBe('120');
  expect(payload?.variante).toBe('evento');
});

test('erro do endpoint mostra alternativa pelo WhatsApp ou nova tentativa', async ({ page }) => {
  await page.route('**/api/lead', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"boom"}' }),
  );

  await page.goto('/');
  await page.evaluate(() => {
    document.querySelector<HTMLFormElement>('[data-lead-form]')!.dataset.endpoint = '/api/lead';
  });
  await fillValidEvent(page);
  await page.getByRole('button', { name: 'Enviar pedido de orçamento' }).click();

  await expect(page.locator('[data-form-status]')).toContainText('Não conseguimos enviar');
  await expect(page.getByRole('button', { name: 'Enviar pedido de orçamento' })).toBeEnabled();
});

test('honeypot descarta envio de robô sem chamar o endpoint', async ({ page }) => {
  let requests = 0;
  await page.route('**/api/lead', async (route) => {
    requests += 1;
    await route.fulfill({ status: 200, body: '{}' });
  });

  await page.goto('/');
  await page.evaluate(() => {
    document.querySelector<HTMLFormElement>('[data-lead-form]')!.dataset.endpoint = '/api/lead';
  });
  await fillValidEvent(page);
  await page.evaluate(() => {
    document.querySelector<HTMLInputElement>('input[name="website"]')!.value = 'https://spam.example';
  });
  await page.getByRole('button', { name: 'Enviar pedido de orçamento' }).click();

  await expect(page.locator('[data-form-success]')).toBeVisible();
  expect(requests).toBe(0);
});

test('calculadora leva o volume para o formulário', async ({ page }) => {
  await page.goto('/');
  await page.locator('#calc-guests').fill('150');
  await page.locator('[data-calc-cta]').click();
  await expect(page.locator('#convidados')).toHaveValue('150');
});

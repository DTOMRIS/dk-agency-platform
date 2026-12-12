import { test, expect } from '@playwright/test';

// All actions remain local/read-only. Contact responses are intercepted; no production lead is sent.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e'));
});

for (const width of [360, 390, 768, 1440]) {
  test(`franchise SaaS fits ${width}px and preserves real tools/resources`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    const response = await page.goto('/franchise');
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('a[href="/franchise/hazirliq-testi?start=1"]').first()).toBeVisible();
    await expect(page.getByTestId('franchise-latest-news')).toBeVisible();
    await expect(page.getByTestId('books-promo')).toHaveAttribute('href', /\/kitablar#/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('main a[href="/dashboard"]')).toHaveCount(0);
    for (const link of await page.locator('main nav a').all()) {
      expect(await link.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
    }
    const consultation = page.getByRole('button', { name: 'Ekspertlə danışım', exact: true }).last();
    expect(await consultation.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  });
}

test('four language routes have translated hero and locale-safe actions', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 844 });
  for (const locale of ['az', 'en', 'ru', 'tr']) {
    const prefix = locale === 'az' ? '' : `/${locale}`;
    const response = await page.goto(`${prefix}/franchise`);
    expect(response?.status()).toBe(200);
    const title = await page.locator('h1').innerText();
    expect(title).not.toMatch(/franchiseSaas\./);
    await expect(page.locator(`a[href="${prefix}/franchise/hazirliq-testi?start=1"]`).first()).toBeVisible();
    await expect(page.getByTestId('franchise-latest-news').locator('a').first()).toHaveAttribute('href', `${prefix}/haberler?topic=franchise`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('the financial example really calculates, resets and supports keyboard', async ({ page }) => {
  await page.goto('/franchise');
  const royalty = page.getByTestId('franchise-royalty');
  await expect(page.getByTestId('franchise-profit')).toHaveText('31.200 ₼');
  await expect(page.getByTestId('franchise-payback')).toContainText('69');
  await expect(royalty).toBeEnabled();
  await royalty.focus();
  await expect(royalty).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(royalty).toHaveValue('6');
  await expect(page.getByTestId('franchise-profit')).toHaveText('28.800 ₼');
  await royalty.fill('18');
  await expect(page.getByTestId('franchise-profit')).toHaveText('0 ₼');
  await expect(page.getByTestId('franchise-payback')).not.toContainText(/Infinity|NaN/);
  await page.getByTestId('franchise-reset').click();
  await expect(royalty).toHaveValue('5');
  await expect(page.getByTestId('franchise-profit')).toHaveText('31.200 ₼');
  const question = page.locator('summary').last();
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(question.locator('..')).toHaveAttribute('open', '');
});

test('OCAQ demo has its own message context, supports retry and closes back to the action', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let attempts = 0;
  let body: Record<string, unknown> = {};
  await page.route('**/api/leads/message', async route => {
    attempts++;
    body = route.request().postDataJSON();
    await route.fulfill({ status: attempts === 1 ? 503 : 200, json: attempts === 1 ? { success: false } : { success: true } });
  });
  await page.goto('/franchise');
  const demo = page.getByRole('button', { name: 'OCAQ demosu istəyirəm', exact: true });
  await expect(demo).toBeEnabled();
  await demo.click();
  await expect(page.getByTestId('message-form')).toBeVisible();
  const form = page.getByTestId('message-form');
  await expect(form.locator('textarea[name="message"]')).toHaveValue(/OCAQ.*demo/);
  await form.locator('input[name="name"]').fill('Design test');
  await form.locator('input[name="phone"]').fill('050 123 45 67');
  await form.getByRole('button', { name: 'Göndər', exact: true }).click();
  await expect(form.getByText(/Mesaj göndərilmədi/)).toBeVisible();
  await expect(page.getByTestId('message-form-sent')).toHaveCount(0);
  await form.getByRole('button', { name: 'Göndər', exact: true }).click();
  await expect(page.getByTestId('message-form-sent')).toBeVisible();
  expect(body.message).toMatch(/OCAQ/);
  expect(attempts).toBe(2);
  await page.keyboard.press('Escape');
  await expect(form).toHaveCount(0);
  await expect(demo).toBeFocused();
});

test('franchise paths keep navigation and avoid overlays with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/franchise');
  await expect(page.getByTestId('whatsapp-float')).toHaveCount(0);
  await expect(page.getByTestId('kazan-launcher')).toHaveCount(0);
  await expect(page.locator('canvas')).toHaveCount(0);
  const tools = page.locator('main a[href="#franchise-tools"]');
  await tools.click();
  await expect(page).toHaveURL(/#franchise-tools$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/franchise$/);
  await page.locator('main a[href="/franchise/hazirliq-testi?start=1"]').first().click();
  await expect(page).toHaveURL(/\/franchise\/hazirliq-testi\?start=1$/);
  await expect(page.getByTestId('tool-inputs')).toBeVisible();
  await page.goBack();
  await expect(page.locator('h1')).toBeVisible();
});

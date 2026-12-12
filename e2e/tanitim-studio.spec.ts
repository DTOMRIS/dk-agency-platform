import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e'));
});
for (const locale of ['', '/en', '/ru', '/tr']) {
  test(`tanitim calculator and OCAQ shift work ${locale || 'az'}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    expect((await page.goto(`${locale}/tanitim#p-ocaq`))?.status()).toBe(200);
    await expect(page.getByTestId('ocaq-morning')).toBeEnabled();
    await expect(page.getByTestId('ocaq-progress')).toHaveText('2 / 3');
    await page.getByTestId('ocaq-check-2').check();
    await expect(page.getByTestId('ocaq-progress')).toHaveText('3 / 3');
    await page.getByTestId('ocaq-evening').click();
    await expect(page.getByTestId('ocaq-progress')).toHaveText('1 / 3');
    await page.getByTestId('ocaq-morning').click();
    await expect(page.getByTestId('ocaq-progress')).toHaveText('3 / 3');
    await expect(page.getByTestId('tanitim-gap')).toHaveText(/4[.\s,]?800 ₼/);
    await page.getByTestId('tanitim-target').fill('38');
    await expect(page.getByTestId('tanitim-gap')).toHaveText('0 ₼');
    await page.getByTestId('tanitim-target').fill('30');
    await page.getByTestId('tanitim-revenue').fill('100000');
    await expect(page.getByTestId('tanitim-gap')).toHaveText(/8[.\s,]?000 ₼/);
    await expect(page.locator('#p-food a')).toHaveAttribute('href', `${locale}/toolkit/food-cost`);
    await expect(page.locator('#p-del')).toHaveAttribute('href', `${locale}/toolkit/delivery-calc`);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.reload();
    await expect(page.getByTestId('ocaq-progress')).toHaveText('2 / 3');
  });
}

test('OCAQ demo uses the site message form, retries honestly and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let attempts = 0;
  let message = '';
  await page.route('**/api/leads/message', async route => {
    attempts++;
    message = route.request().postDataJSON().message;
    await route.fulfill({ status: attempts === 1 ? 503 : 200, json: { success: attempts > 1 } });
  });
  await page.goto('/tanitim');
  const action = page.getByTestId('ocaq-demo');
  await action.click();
  const form = page.getByTestId('message-form');
  await expect(form.locator('textarea[name="message"]')).toHaveValue(/OCAQ.*demo/);
  await form.locator('input[name="name"]').fill('Local preview');
  await form.locator('input[name="phone"]').fill('050 123 45 67');
  await form.getByRole('button', { name: 'Göndər', exact: true }).click();
  await expect(page.getByTestId('message-form-error')).toBeVisible();
  await expect(page.getByTestId('message-form-sent')).toHaveCount(0);
  await form.getByRole('button', { name: 'Göndər', exact: true }).click();
  await expect(page.getByTestId('message-form-sent')).toBeVisible();
  expect(message).toContain('OCAQ');
  await page.keyboard.press('Escape');
  await expect(action).toBeFocused();
});

test('legacy address redirects, OCAQ hash and browser back work with reduced motion', async ({ page, request }) => {
  const legacy = await request.get('/tanitim/index.html', { maxRedirects: 0 });
  expect(legacy.status()).toBe(307);
  expect(legacy.headers().location).toBe('/tanitim');
  const sitemap = await request.get('/sitemap.xml');
  const xml = await sitemap.text();
  for (const path of ['/tanitim', '/en/tanitim', '/ru/tanitim', '/tr/tanitim']) expect(xml).toContain(`https://dkagency.com.tr${path}</loc>`);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/tanitim');
  await page.locator('a[href="#p-ocaq"]').first().click();
  await expect(page).toHaveURL(/#p-ocaq$/);
  await expect(page.getByTestId('ocaq-evening')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/tanitim$/);
  await expect(page.locator('canvas[data-winter-snow]')).toHaveCount(0);
});

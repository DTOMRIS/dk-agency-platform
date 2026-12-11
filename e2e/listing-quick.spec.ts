import jwt from 'jsonwebtoken';
import { test, expect } from '@playwright/test';

test('listing creator offers quick or manual entry and preserves quick text on switching', async ({ page, context, baseURL }) => {
  test.skip(!process.env.JWT_SECRET, 'JWT_SECRET must match the local server');
  const token = jwt.sign({ userId: 1, email: 'quick-test@example.com', role: 'member' }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  await context.addCookies([{ name: 'dk_auth_token', value: token, domain: new URL(baseURL!).hostname, path: '/' }]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ilan-ver');
  await expect(page.getByTestId('listing-mode-choice')).toBeVisible();
  await page.getByTestId('listing-mode-quick').click();
  const text = page.locator('#quick-listing-text');
  await text.fill('Nərimanovda işlək kafe devir olunur, qiyməti 45000 AZN.');
  await page.getByTestId('listing-quick-draft').click();
  await expect(page.getByTestId('listing-quick-form').getByRole('alert')).toContainText('Ən azı bir şəkil');
  await page.getByRole('button', { name: '5 addımlı formdan davam et' }).click();
  await expect(page.getByTestId('listing-quick-form')).toHaveCount(0);
  await page.getByRole('button', { name: 'Üsulu dəyiş' }).click();
  await page.getByTestId('listing-mode-quick').click();
  await expect(text).toHaveValue('Nərimanovda işlək kafe devir olunur, qiyməti 45000 AZN.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('English listing creator supports quick/manual mode and return navigation', async ({ page, context, baseURL }) => {
  test.skip(!process.env.JWT_SECRET, 'JWT_SECRET must match the local server');
  const token = jwt.sign({ userId: 1, email: 'quick-test@example.com', role: 'member' }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  await context.addCookies([{ name: 'dk_auth_token', value: token, domain: new URL(baseURL!).hostname, path: '/' }]);
  await page.goto('/en/ilan-ver');
  await expect(page.getByTestId('listing-mode-choice')).toBeVisible();
  await page.getByTestId('listing-mode-quick').click();
  await expect(page.locator('#quick-listing-text')).toBeVisible();
  await page.getByRole('button', { name: 'Continue with the 5-step form' }).click();
  await expect(page.getByTestId('listing-quick-form')).toHaveCount(0);
  await page.getByRole('button', { name: 'Change method' }).click();
  await page.getByTestId('listing-mode-manual').click();
  await expect(page.getByTestId('listing-mode-choice')).toHaveCount(0);
  await page.getByRole('button', { name: 'Change method' }).click();
  await expect(page.getByTestId('listing-mode-choice')).toBeVisible();
});

test('real AI drafts one listing for review and retains photos without publishing', async ({ page, context, baseURL }) => {
  test.skip(process.env.QUICK_LISTING_LIVE_AI !== '1', 'Opt in with QUICK_LISTING_LIVE_AI=1 to call configured AI');
  test.skip(!process.env.JWT_SECRET, 'JWT_SECRET must match the local server');
  test.setTimeout(120_000);
  const token = jwt.sign({ userId: 1, email: 'quick-live-test@example.com', role: 'member' }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  await context.addCookies([{ name: 'dk_auth_token', value: token, domain: new URL(baseURL!).hostname, path: '/' }]);
  let listingWrites = 0;
  page.on('request', request => {
    if (new URL(request.url()).pathname === '/api/listings' && request.method() === 'POST') listingWrites += 1;
  });
  await page.goto('/ilan-ver');
  await page.getByTestId('listing-mode-quick').click();
  await page.locator('#quick-listing-text').fill('Bakıda Nərimanov rayonunda 100 kv.m işlək restoran devir olunur. Devir qiyməti 45000 AZN-dir. Aylıq icarə 2000 AZN. Mətbəx avadanlıqları daxildir.');
  await page.getByTestId('listing-quick-photos').setInputFiles({
    name: 'restaurant.png', mimeType: 'image/png',
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l9sAAAAASUVORK5CYII=', 'base64'),
  });
  await expect(page.getByRole('img', { name: 'Elan şəkli 1' })).toBeVisible();
  await expect(page.getByTestId('listing-quick-draft')).toBeEnabled();
  await page.getByTestId('listing-quick-draft').click();
  await expect(page.locator('[aria-current="step"]')).toContainText('Məlumatlar', { timeout: 90_000 });
  await expect(page.getByRole('status').filter({ hasText: 'AI layihəsi hazırdır' })).toBeVisible();
  await expect(page.getByPlaceholder('Məsələn: Nərimanov-da 120m² restoran devri')).not.toHaveValue('');
  await expect(page.locator('input[type="number"]').first()).toHaveValue('45000');
  await page.getByRole('button', { name: 'Üsulu dəyiş' }).click();
  await page.getByTestId('listing-mode-quick').click();
  await expect(page.getByRole('img', { name: 'Elan şəkli 1' })).toBeVisible();
  expect(listingWrites).toBe(0);
});

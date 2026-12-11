import jwt from 'jsonwebtoken';
import { test, expect } from '@playwright/test';

test('owner inbox filters inquiries and retains them when refresh fails', async ({ page, context, baseURL }) => {
  test.skip(!process.env.JWT_SECRET, 'JWT_SECRET must match the local server');
  const token = jwt.sign({ userId: 1, email: 'inbox-test@example.com', role: 'member' }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  await context.addCookies([{ name: 'dk_auth_token', value: token, domain: new URL(baseURL!).hostname, path: '/' }]);
  let fail = false;
  await page.route('**/api/listings?scope=owner', async route => {
    if (fail) return route.fulfill({ status: 503, json: { success: false } });
    return route.fulfill({ json: { success: true, source: 'db', data: [
      { id: 10, title: 'Nərimanov kafe', status: 'showcase_ready', createdAt: '2026-12-10T10:00:00Z', leads: [
        { name: 'Aysel', phone: '+994501234567', email: 'aysel@example.com', message: 'Avadanlıq qiymətə daxildir?', status: 'new', createdAt: '2026-12-11T10:30:00Z' },
      ] },
      { id: 20, title: 'Sahil restoran', status: 'showcase_ready', createdAt: '2026-12-10T10:00:00Z', leads: [
        { name: 'Murad', phone: '+994551234567', email: '', message: 'İcarə müddəti nə qədərdir?', status: 'new', createdAt: '2026-12-11T11:00:00Z' },
      ] },
    ] } });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/b2b-panel/teklifler');
  const inbox = page.getByTestId('listing-inbox');
  await expect(inbox).toBeVisible();
  const list = page.getByTestId('offers-list');
  await expect(list.locator('li')).toHaveCount(2);
  await expect(list.locator('li').first()).toContainText('Murad');
  await inbox.getByRole('searchbox').fill('Avadanlıq');
  await expect(list.locator('li')).toHaveCount(1);
  await expect(list).toContainText('Aysel');
  await inbox.getByRole('searchbox').fill('');
  await inbox.getByRole('combobox').selectOption('20');
  await expect(list.locator('li')).toHaveCount(1);
  await expect(list).toContainText('Murad');
  await inbox.getByRole('combobox').selectOption('all');
  await expect(list.locator('li')).toHaveCount(2);
  await expect(list.locator('a[href="tel:+994501234567"]')).toBeVisible();
  await expect(list.locator('a[href="https://wa.me/994501234567"]')).toBeVisible();
  await expect(list.locator('time').first()).toHaveAttribute('datetime', '2026-12-11T11:00:00Z');
  fail = true;
  await inbox.getByRole('button', { name: 'Yenilə', exact: true }).click();
  await expect(inbox.getByRole('alert')).toBeVisible();
  await expect(list.locator('li')).toHaveCount(2);
  fail = false;
  await inbox.getByRole('button', { name: 'Yenidən cəhd et', exact: true }).click();
  await expect(inbox.getByRole('alert')).toHaveCount(0);
  await expect(list.locator('li')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

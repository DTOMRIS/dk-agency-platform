import jwt from 'jsonwebtoken';
import { test, expect } from '@playwright/test';

const listing = {
  id: 42, type: 'devir', status: 'committee_review', title: 'Moderation test cafe', trackingCode: 'DK-TEST-42',
  description: 'An operating cafe listing used only by intercepted browser tests.', price: 45000, currency: 'AZN',
  city: 'Bakı', ownerName: 'Publisher', phone: '+994501234567', email: 'publisher@example.com',
  isFeatured: false, isShowcase: false, typeSpecificData: {}, reviewNotes: [], leads: [],
  images: [{ id: 'test-image', url: '/images/yatirimci-sunumu.png', alt: 'Cafe' }],
  createdAt: '2026-12-10T10:00:00Z', updatedAt: '2026-12-10T10:00:00Z',
};

test('admin status failure preserves old status and reason; retry confirms success', async ({ page, context, baseURL }) => {
  test.skip(!process.env.JWT_SECRET, 'JWT_SECRET must match the local server');
  const token = jwt.sign({ userId: 1, email: 'admin-test@example.com', role: 'admin' }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  await context.addCookies([{ name: 'dk_auth_token', value: token, domain: new URL(baseURL!).hostname, path: '/' }]);
  await page.route('**/api/listings/42', route => route.fulfill({ json: { success: true, data: listing } }));
  let attempts = 0;
  const bodies: Array<{ status: string; rejectedReason: string }> = [];
  await page.route('**/api/listings/42/status', route => {
    attempts++; bodies.push(route.request().postDataJSON());
    return route.fulfill(attempts === 1 ? { status: 503, json: { success: false, error: 'unavailable' } } : { json: { success: true, source: 'db' } });
  });
  await page.goto('/dashboard/ilanlar/42');
  await page.getByTestId('listing-status-select').selectOption('rejected');
  const reason = page.getByPlaceholder('Rədd səbəbini yazın (owner-ə göstəriləcək)...');
  await reason.fill('İcarə müqaviləsi təqdim edilməyib.');
  await page.getByTestId('listing-status-save').click();
  await expect(page.getByTestId('listing-status-error')).toBeVisible();
  await expect(reason).toHaveValue('İcarə müqaviləsi təqdim edilməyib.');
  await expect(page.getByTestId('listing-status-select')).toHaveValue('rejected');
  await expect(page.getByText('İncələnir', { exact: true })).toBeVisible();
  await expect(page.getByText('Status saxlanıldı.', { exact: true })).toHaveCount(0);
  await page.getByTestId('listing-status-error').getByRole('button', { name: 'Yenidən cəhd et' }).click();
  await expect(page.getByTestId('listing-status-error')).toHaveCount(0);
  await expect(page.getByText('Status saxlanıldı.', { exact: true })).toBeVisible();
  expect(attempts).toBe(2);
  expect(bodies[0]).toEqual(bodies[1]);
  expect(bodies[1].rejectedReason).toBe('İcarə müqaviləsi təqdim edilməyib.');
});

test('partial batch reports skipped records, retains selection and reloads unchanged filter', async ({ page, context, baseURL }) => {
  test.skip(!process.env.JWT_SECRET, 'JWT_SECRET must match the local server');
  const token = jwt.sign({ userId: 1, email: 'admin-test@example.com', role: 'admin' }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  await context.addCookies([{ name: 'dk_auth_token', value: token, domain: new URL(baseURL!).hostname, path: '/' }]);
  let reads = 0;
  await page.route('**/api/listings?*', route => {
    if (new URL(route.request().url()).searchParams.get('scope') !== 'admin') return route.fallback();
    reads++;
    return route.fulfill({ json: { success: true, source: 'db', data: [listing, { ...listing, id: 43, title: 'Second test cafe', trackingCode: 'DK-TEST-43' }], total: 2 } });
  });
  await page.route('**/api/listings/batch-status', route => route.fulfill({ json: { success: true, updated: 1, skipped: 1, errors: ['#43: status changed'] } }));
  await page.goto('/dashboard/ilanlar');
  await expect(page.getByText('Moderation test cafe', { exact: true })).toBeVisible();
  await page.locator('thead button').first().click();
  await page.getByRole('button', { name: 'Vitrinə al', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('1 elan yeniləndi, 1 elan ötürüldü.');
  await expect(page.getByText('#43: status changed', { exact: true })).toBeVisible();
  await expect.poll(() => reads).toBeGreaterThan(1);
  await expect(page.getByRole('button', { name: 'Ləğv et', exact: true })).toBeVisible();
});

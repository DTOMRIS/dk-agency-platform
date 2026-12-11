import { test, expect } from '@playwright/test';

const fixture = {
  id: 580, slug: 'contact-ui-fixture', trackingCode: 'DK-CONTACT-TEST', type: 'devir', sector: 'restoran',
  status: 'showcase_ready', title: 'Contact UI fixture restaurant', description: 'A browser test fixture for publisher contact actions.',
  price: 45000, currency: 'AZN', city: 'Bakı', district: 'Nərimanov', ownerName: 'Test Publisher', phone: '+994 (50) 123-45-67', email: '',
  images: [{ id: 'test-image', url: '/images/listings/placeholder-1.svg', alt: 'Test fixture' }],
  isShowcase: true, isFeatured: false, typeSpecificData: {}, reviewNotes: [], leads: [], createdAt: '2026-12-11', updatedAt: '2026-12-11',
};

for (const width of [360, 390]) {
test(`mobile ${width}px publisher actions focus the form, preserve failed messages and persist confirmed save`, async ({ page }) => {
  await page.setViewportSize({ width, height: 844 });
  await page.route('**/api/listings?*', route => route.fulfill({ json: { data: [fixture] } }));
  let attempts = 0;
  let sent: Record<string, unknown> = {};
  await page.route('**/api/listings/DK-CONTACT-TEST/leads', async route => {
    attempts += 1; sent = route.request().postDataJSON();
    await route.fulfill({ status: attempts === 1 ? 503 : 201, json: attempts === 1 ? { success: false } : { success: true, notification: 'queued' } });
  });
  await page.goto('/ilanlar');
  await page.getByRole('button', { name: /Contact UI fixture restaurant/ }).click();
  const actions = page.getByTestId('listing-mobile-contact');
  await expect(actions).toBeVisible();
  const cookie = page.getByRole('region', { name: 'Çərəz bildirişi' });
  await expect(cookie).toBeVisible();
  await expect(actions.getByRole('link', { name: 'Zəng et' })).toHaveAttribute('href', 'tel:+994501234567');
  await expect(actions.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/994501234567\?text=/);
  const bar = await actions.boundingBox();
  expect(bar!.y + bar!.height).toBeLessThanOrEqual(844 - 70);
  const cookieBounds = await cookie.boundingBox();
  expect(cookieBounds).not.toBeNull();
  expect(bar!.y + bar!.height).toBeLessThanOrEqual(cookieBounds!.y);
  const nav = await page.getByTestId('mobile-bottom-nav').boundingBox();
  expect(nav).not.toBeNull();
  expect(bar!.y + bar!.height).toBeLessThan(nav!.y);
  await actions.getByRole('button', { name: 'Mesaj yaz' }).click();
  const form = page.getByTestId('listing-lead-form');
  await expect(form.locator('input[name="name"]')).toBeFocused();
  await expect(actions).toHaveCount(0);
  await form.getByLabel('Adınız').fill('Browser Test');
  await form.getByLabel('Telefonunuz').fill('+994 50 111 22 33');
  await form.getByLabel('Mesajınız').fill('İcarə müddəti və devir hüququ barədə məlumat istəyirəm.');
  await form.getByRole('button', { name: 'Mesajı göndər' }).click();
  await expect(form.getByRole('alert')).toBeVisible();
  await expect(form.getByLabel('Mesajınız')).toHaveValue('İcarə müddəti və devir hüququ barədə məlumat istəyirəm.');
  await form.getByRole('button', { name: 'Mesajı göndər' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Mesajınız saxlanıldı' })).toBeVisible();
  await page.waitForTimeout(3400);
  await expect(page.getByRole('status').filter({ hasText: 'Mesajınız saxlanıldı' })).toBeVisible();
  expect(attempts).toBe(2);
  expect(sent.locale).toBe('az');
  expect(sent.website).toBe('');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
}

test('invalid publisher phone offers only the site message channel', async ({ page }) => {
  await page.route('**/api/listings?*', route => route.fulfill({ json: { data: [{ ...fixture, phone: 'not-a-phone' }] } }));
  await page.goto('/ilanlar');
  await page.getByRole('button', { name: /Contact UI fixture restaurant/ }).click();
  const card = page.getByTestId('listing-contact-card');
  await expect(card.getByRole('button', { name: 'Mesaj yaz' })).toBeVisible();
  await expect(card.getByRole('link')).toHaveCount(0);
});


test('desktop publisher card keeps actions in the page and focuses the labeled form', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.route('**/api/listings?*', route => route.fulfill({ json: { data: [fixture] } }));
  await page.goto('/ilanlar');
  await page.getByRole('button', { name: /Contact UI fixture restaurant/ }).click();
  await expect(page.getByTestId('listing-mobile-contact')).not.toBeVisible();
  await page.getByTestId('listing-contact-card').getByRole('button', { name: 'Mesaj yaz' }).click();
  await expect(page.getByTestId('listing-lead-form').getByLabel('Adınız')).toBeFocused();
  const bounds = await page.getByTestId('listing-lead-form').boundingBox();
  expect(bounds!.width).toBeGreaterThan(200);
});


test('sold listing shows a closed notice and no enquiry or direct contact actions', async ({ page }) => {
  await page.route('**/api/listings?*', route => route.fulfill({ json: { data: [{ ...fixture, status: 'sold' }] } }));
  await page.goto('/ilanlar');
  await page.getByRole('button', { name: /Contact UI fixture restaurant/ }).click();
  await expect(page.getByTestId('listing-contact-closed')).toBeVisible();
  await expect(page.getByTestId('listing-lead-form')).toHaveCount(0);
  await expect(page.getByTestId('listing-mobile-contact')).toHaveCount(0);
  await expect(page.getByTestId('listing-contact-closed').locator('..').locator('a[href^="tel:"],a[href^="https://wa.me/994"]')).toHaveCount(0);
});


test('listing without photos keeps the enquiry flow available with a valid fallback image', async ({ page }) => {
  await page.route('**/api/listings?*', route => route.fulfill({ json: { data: [{ ...fixture, images: [] }] } }));
  await page.goto('/ilanlar');
  await page.getByRole('button', { name: /Contact UI fixture restaurant/ }).click();
  await expect(page.getByTestId('listing-contact-card')).toBeVisible();
  await expect(page.getByTestId('listing-lead-form')).toHaveCount(1);
  const fallback = page.getByRole('img', { name: fixture.title, exact: true }).last();
  await expect(fallback).toBeVisible();
  await expect.poll(() => fallback.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});

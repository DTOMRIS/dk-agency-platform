import { test, expect } from '@playwright/test';

const base = { status: 'showcase_ready', currency: 'AZN', ownerName: 'Fixture', phone: '+994501234567', email: '', isShowcase: true, isFeatured: false, images: [{ id: 'fixture', url: '/images/listings/placeholder-1.svg', alt: 'Browser fixture' }], reviewNotes: [], leads: [], createdAt: '2026-12-11', updatedAt: '2026-12-11' };
const fixtures = [
  { ...base, id: 5801, slug: 'baki-kafe-fixture', trackingCode: 'DK-MARKET-1', type: 'devir', sector: 'kafe', title: 'Bakı Kafe Browser Fixture', description: 'Browser fixture for a cafe takeover with declared financial figures.', city: 'Bakı', district: 'Nərimanov', price: 45000, typeSpecificData: { monthlyRevenue: 22000, monthlyNetProfit: 4000, rentAmount: 1800 } },
  { ...base, id: 5802, slug: 'gence-equipment-fixture', trackingCode: 'DK-MARKET-2', type: 'horeca-ekipman', sector: 'restoran', title: 'Gəncə Equipment Browser Fixture', description: 'Browser fixture for equipment with no financial figures supplied.', city: 'Gəncə', price: 9000, typeSpecificData: {} },
];

test.beforeEach(async ({ page }) => {
  await page.route('**/api/listings?*', route => route.fulfill({ json: { data: fixtures } }));
});

test('desktop marketplace is listing first with independent accessible favorite and open controls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/ilanlar');
  const cards = page.getByTestId('marketplace-listing');
  await expect(cards).toHaveCount(2);
  const sidebar = await page.getByTestId('marketplace-filters').boundingBox();
  const results = await page.getByTestId('marketplace-results').boundingBox();
  expect(sidebar!.x).toBeLessThan(results!.x);
  const first = cards.first();
  await expect(first).toContainText('Aylıq gəlir');
  await expect(first).toContainText('22');
  await expect(first).toContainText('Yayımlanıb');
  await expect(cards.nth(1)).not.toContainText('Aylıq gəlir');
  expect(await page.locator('button button').count()).toBe(0);
  const favorite = first.getByRole('button', { name: /Sevimli/ });
  await favorite.click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('dk_favorites') || '[]'))).toContain(5801);
  const title = first.getByRole('button', { name: fixtures[0].title, exact: true });
  await title.focus(); await page.keyboard.press('Enter');
  await expect(page.getByTestId('listing-contact-card')).toBeVisible();
  await expect(page.getByRole('dialog', { name: fixtures[0].title })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(title).toBeFocused();
});

for (const width of [360, 390]) {
  test(`mobile ${width}px filters preserve URL and back navigation without overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/ilanlar');
    await expect(page.getByTestId('marketplace-listing')).toHaveCount(2);
    await page.getByTestId('marketplace-filter-toggle').click();
    const filters = page.getByTestId('marketplace-filters');
    await filters.getByLabel('Şəhər', { exact: true }).selectOption('baki');
    await expect(page).toHaveURL(/city=baki/);
    await expect(page.getByTestId('marketplace-listing')).toHaveCount(1);
    await filters.getByLabel('Elan növü', { exact: true }).selectOption('horeca-ekipman');
    await expect(page.getByTestId('marketplace-listing')).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(/city=baki/);
    await expect(filters.getByLabel('Elan növü', { exact: true })).toHaveValue('all');
    await expect(page.getByTestId('marketplace-listing')).toHaveCount(1);
    await filters.getByLabel('Açar söz', { exact: true }).fill('Kafe');
    await expect(page).toHaveURL(/q=Kafe/);
    await filters.getByRole('button', { name: '1 elanı göstər' }).click();
    await expect(filters).not.toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const result = await page.getByTestId('marketplace-results').boundingBox();
    const resources = await page.getByRole('region', { name: 'Qərardan əvvəl oxuyun' }).boundingBox();
    expect(resources!.y).toBeGreaterThan(result!.y);
  });
}


test('financial facts retain their AZN units when the asking price is USD and blank data stays absent', async ({ page }) => {
  await page.route('**/api/listings?*', route => route.fulfill({ json: { data: [{ ...fixtures[0], currency: 'USD', price: 45000, typeSpecificData: { monthlyRevenue: 12000, rentAmount: '   ', area: '' } }] } }));
  await page.goto('/ilanlar');
  const card = page.getByTestId('marketplace-listing');
  await expect(card).toContainText('45.000 USD');
  await expect(card.locator('dd')).toHaveCount(1);
  await expect(card.locator('dd')).toContainText('12.000 AZN');
});

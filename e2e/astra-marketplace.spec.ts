import { test, expect } from '@playwright/test';

// Browser-only fixtures. The showcase GET is intercepted and no listing is submitted or saved.
const fixture = {
  id: 58401, trackingCode: 'DK-TEST-58401', slug: 'astra-browser-fixture',
  type: 'devir', status: 'showcase_ready', isShowcase: true, isFeatured: false,
  title: 'Nümunə elan — Bakıda restoran devri', description: 'Browser fixture only.',
  city: 'Bakı', district: 'Nərimanov', sector: 'restoran', price: 85000, currency: 'USD',
  images: [], ownerName: 'Browser fixture', phone: '', email: '', reviewNotes: [], leads: [],
  createdAt: '2026-12-12', updatedAt: '2026-12-12',
  typeSpecificData: { monthlyRevenue: 0, monthlyNetProfit: '-1250', rentAmount: '  ', area: 94 },
};
const api = '**/api/listings?*';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e'));
});

for (const width of [360, 390]) {
for (const [prefix, missing, noPhoto] of [
  ['', 'Göstərilməyib', 'Şəkil yoxdur'],
  ['/en', 'Not provided', 'No photo'],
  ['/ru', 'Не указано', 'Нет фото'],
  ['/tr', 'Belirtilmemiş', 'Fotoğraf yok'],
]) {
  test(`${width}px ${prefix || 'az'} shows the city and asking price above the bottom navigation`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.route(api, route => route.fulfill({ json: { data: [fixture] } }));
    await page.goto(`${prefix}/ilanlar`);
    const card = page.getByTestId('marketplace-listing');
    await expect(card.getByText(noPhoto)).toBeVisible();
    await expect(card.locator('img')).toHaveCount(0);
    await expect(card.locator('dd')).toHaveText(['0 AZN', /-1[.,\s]250 AZN/, missing]);
    const price = card.getByTestId('listing-asking-price');
    await expect(price).toHaveText(/85[.,\s]000 USD/);
    const nav = await page.getByTestId('mobile-bottom-nav').boundingBox();
    expect(nav).not.toBeNull();
    for (const line of [card.getByText('Bakı, Nərimanov'), price]) {
      await expect(line).toBeInViewport({ ratio: 1 });
      const bounds = await line.boundingBox();
      expect(bounds!.y + bounds!.height).toBeLessThan(nav!.y);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && scrollY === 0)).toBe(true);
    const open = card.getByRole('button', { name: fixture.title, exact: true });
    await open.press('Enter');
    const dialog = page.getByRole('dialog', { name: fixture.title });
    await expect(dialog.getByText(noPhoto)).toBeVisible();
    await expect(dialog.locator('img[src*="placeholder"]')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(open).toBeFocused();
  });
}

}

test('desktop transfer rows keep all three monthly columns aligned and area separate', async ({ page }) => {
  const sample = { id: 'sample', url: '/images/listings/placeholder-2.svg', alt: 'Legacy placeholder' };
  const photo = { id: 'photo', url: '/images/blog-01.png', alt: 'Browser fixture photo' };
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.route(api, route => route.fulfill({ json: { data: [
    { ...fixture, images: [sample] },
    { ...fixture, id: 58402, images: [sample, photo], typeSpecificData: { monthlyRevenue: '26000', rentAmount: 1800 } },
    { ...fixture, id: 58403, typeSpecificData: { monthlyRevenue: false, monthlyNetProfit: null, rentAmount: -80, area: 'NaN' } },
    { ...fixture, id: 58404, status: 'submitted' },
  ] } }));
  await page.goto('/ilanlar');
  const cards = page.getByTestId('marketplace-listing');
  await expect(cards).toHaveCount(3);
  await expect(cards.first().getByText('Şəkil yoxdur')).toBeVisible();
  await expect(cards.first().getByText('Sahə 94 m²')).toBeVisible();
  await expect(cards.first().getByText(/Rəqəmlər elan sahibi/)).toBeVisible();
  await expect(cards.nth(1).getByAltText(photo.alt)).toBeVisible();
  await expect(cards.nth(1).locator('dd')).toHaveText(['26.000 AZN', 'Göstərilməyib', '1.800 AZN']);
  await expect(cards.nth(2).locator('dd')).toHaveText(Array(3).fill('Göstərilməyib'));
  await expect(cards.nth(2)).not.toContainText('m²');
  const columnPositions = [];
  for (const card of await cards.all()) {
    await expect(card.locator('dt')).toHaveText(['Aylıq gəlir', 'Aylıq xalis mənfəət', 'Aylıq icarə']);
    columnPositions.push(await card.locator('dt').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().left)));
  }
  expect(new Set(columnPositions[0]).size).toBe(3);
  expect(columnPositions[1]).toEqual(columnPositions[0]);
  expect(columnPositions[2]).toEqual(columnPositions[0]);
});

test('loading, failed request and empty catalog are distinct, with retry and a post action', async ({ page }) => {
  let failed = true;
  let finishRequest!: () => void;
  const pending = new Promise<void>(resolve => { finishRequest = resolve; });
  await page.route(api, async route => {
    if (failed) return route.fulfill({ status: 503, json: { success: false } });
    await pending;
    await route.fulfill({ json: { success: true, data: [] } });
  });
  await page.goto('/ilanlar');
  const results = page.getByTestId('marketplace-results');
  await expect(results.getByRole('alert')).toContainText('Elanlar yüklənə bilmədi');
  await expect(results).not.toContainText('0 aktiv elan');
  failed = false;
  await results.getByRole('button', { name: 'Yenidən yüklə' }).click();
  try {
    await expect(results.getByRole('status')).toHaveText('Elanlar yüklənir…');
    await expect(results.getByRole('alert')).toHaveCount(0);
  } finally {
    finishRequest();
  }
  await expect(results.getByRole('heading', { name: 'Hazırda vitrində elan yoxdur' })).toBeVisible();
  await expect(results.getByRole('link', { name: 'Elan ver' })).toHaveAttribute('href', '/ilan-ver');
  await expect(page.getByRole('button', { name: 'Sıfırla', exact: true })).toHaveCount(0);
});

test('filtered empty results can be reset and browser Back restores the locale and filters', async ({ page }) => {
  await page.route(api, route => route.fulfill({ json: { data: [{ ...fixture, city: 'Qəbələ', district: '' }] } }));
  await page.goto('/en/ilanlar?city=gence');
  const results = page.getByTestId('marketplace-results');
  await expect(results.getByRole('heading', { name: 'No listings match this filter' })).toBeVisible();
  await results.getByRole('button', { name: 'Reset' }).click();
  await expect(page).toHaveURL(/\/en\/ilanlar$/);
  await expect(page.getByTestId('marketplace-listing')).toHaveCount(1);
  await page.goBack();
  await expect(page).toHaveURL(/\/en\/ilanlar\?city=gence$/);
  await expect(results.getByRole('button', { name: 'Reset' })).toBeVisible();
  await page.getByTestId('marketplace-filters').getByLabel('City', { exact: true }).selectOption('qebele');
  await expect(page).toHaveURL(/\/en\/ilanlar\?city=qebele$/);
  await expect(page.getByTestId('marketplace-listing').getByText('Qəbələ')).toBeVisible();
});

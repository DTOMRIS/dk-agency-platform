import { test, expect } from '@playwright/test';

test('franchise news filter has its own URL and preserves topic when loading more', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto('/haberler');
  await page.getByTestId('franchise-news-filter').click();
  await expect(page).toHaveURL(/\/haberler\?topic=franchise$/);
  await expect(page.getByTestId('franchise-news-filter')).toHaveAttribute('aria-current', 'page');
  const more = page.getByRole('button', { name: 'Daha çox xəbər yüklə' });
  if (await more.count()) {
    let receivedTopic = '';
    await page.route('**/api/news?*', async route => {
      receivedTopic = new URL(route.request().url()).searchParams.get('topic') ?? '';
      await route.fulfill({ json: { success: true, data: [{ id: 999999, slug: 'franchise-browser-fixture', title: 'Franchise browser fixture', summary: 'Explicit browser fixture', category: 'growth', sourceName: 'Test fixture', publishedAt: '2026-12-11T10:00:00.000Z', imageUrl: null }] } });
    });
    await more.click();
    await expect(page.getByRole('link', { name: /Franchise browser fixture/ })).toBeVisible();
    expect(receivedTopic).toBe('franchise');
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('link', { name: 'Hamısı', exact: true }).click();
  await expect(page).toHaveURL(/\/haberler$/);
});

test('franchise hub links to approved topic news and the relevant book', async ({ page }) => {
  await page.goto('/franchise');
  const news = page.getByTestId('franchise-latest-news');
  await expect(news).toBeVisible();
  await expect(news.getByRole('link', { name: /Bütün françayz xəbərləri/ })).toHaveAttribute('href', '/haberler?topic=franchise');
  await expect(page.getByTestId('books-promo')).toHaveAttribute('href', /oz-kafeni-ve-restoranini-ac/);
});

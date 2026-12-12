import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e'));
});

for (const locale of ['', '/en', '/ru', '/tr']) {
  test(`toolkit studio keeps live calculation and keyboard search (${locale || 'az'})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    expect((await page.goto(`${locale}/toolkit`))?.status()).toBe(200);
    const share = page.getByTestId('toolkit-cost-share');
    await expect(share).toHaveText(/19[.,]6%/);
    await page.getByTestId('toolkit-cost-up').click();
    await expect(share).toHaveText(/18[.,]6%/);
    await page.getByTestId('toolkit-cost-reset').click();
    await expect(share).toHaveText(/19[.,]6%/);
    const search = page.getByTestId('toolkit-search');
    await expect(search).toBeEnabled();
    await page.keyboard.press('/');
    await expect(search).toBeFocused();
    await search.fill('no-such-tool-0586');
    await expect(page.locator('#toolkit-results a')).toHaveCount(0);
    await expect(page.getByTestId('toolkit-featured')).toHaveCount(0);
    await search.fill('');
    await page.getByTestId('toolkit-group-all').focus();
    await page.keyboard.press('End');
    await expect(page.getByTestId('toolkit-group-kadr')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#toolkit-results a')).toHaveCount(3);
    await page.keyboard.press('Home');
    await expect(page.locator('#toolkit-results a')).toHaveCount(17);
    await page.getByTestId('toolkit-chip-wolt').click();
    await expect(page.getByTestId('toolkit-tool-delivery-calc')).toBeVisible();
    await expect(page.getByTestId('toolkit-tool-delivery-calc')).toHaveAttribute('href', `${locale}/toolkit/delivery-calc`);
    await page.getByTestId('toolkit-chip-wolt').click();
    const preview = page.locator('img[src*="isci-xerci"]');
    await page.getByTestId('toolkit-excel-isci-xerci').click();
    await expect(preview).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('franchise book feature reaches the real catalog entry and original cover', async ({ page }) => {
  await page.goto('/franchise');
  const feature = page.getByTestId('franchise-book-feature');
  await expect(feature).toContainText('Markanı çoxalt');
  await expect(feature.locator('img')).toHaveAttribute('src', /markani-coxalt/);
  await feature.getByTestId('books-promo').click();
  await expect(page).toHaveURL(/kitablar#markani-coxalt$/);
  const entry = page.locator('#markani-coxalt');
  await expect(entry).toContainText('52 fəsil');
  await expect(entry).toContainText('99 AZN');
  await expect(entry.locator('a[href="https://tqta.az/kitab/fr-101"]')).toHaveCount(1);
});

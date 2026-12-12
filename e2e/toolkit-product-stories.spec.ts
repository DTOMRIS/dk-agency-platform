import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e'));
});
for (const locale of ['', '/en', '/ru', '/tr']) {
  test(`product stories calculate and keep tool navigation ${locale || 'az'}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${locale}/toolkit`);
    const growth = page.getByTestId('story-pnl-growth');
    await expect(growth).toBeEnabled();
    await growth.fill('10');
    await expect(page.getByTestId('story-pnl-profit')).toHaveText(/11[.\s,]?150 ₼/);
    await expect(page.getByTestId('story-pnl-change')).toHaveText(/\+3[.\s,]?450 ₼/);
    await growth.focus();
    await page.keyboard.press('Home');
    await expect(growth).toHaveValue('0');
    await expect(page.getByTestId('story-pnl-profit')).toHaveText(/7[.\s,]?700 ₼/);
    await page.getByTestId('story-commission-down').click();
    await expect(page.getByTestId('story-delivery-net')).toHaveText(/8[.,]1 ₼/);
    await page.getByTestId('story-commission-up').click();
    await expect(page.getByTestId('story-delivery-net')).toHaveText(/6[.,]6 ₼/);
    await expect(page.getByTestId('toolkit-pnl-story').locator('a')).toHaveAttribute('href', `${locale}/toolkit/pnl`);
    await expect(page.getByTestId('toolkit-delivery-story').locator('a')).toHaveAttribute('href', `${locale}/toolkit/delivery-calc`);
    await page.getByTestId('toolkit-search').fill('wolt');
    await expect(page.getByTestId('toolkit-product-stories')).toHaveCount(0);
    await expect(page.getByTestId('toolkit-tool-delivery-calc')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('desktop stories alternate and keyboard controls remain usable with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/toolkit');
  for (const key of ['pnl', 'delivery']) {
    const section = page.getByTestId(`toolkit-${key}-story`);
    const parts = section.locator(':scope > div');
    const first = await parts.nth(0).boundingBox();
    const second = await parts.nth(1).boundingBox();
    expect(first!.x).toBeLessThan(second!.x);
  }
  await page.getByTestId('story-commission-down').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('story-delivery-net')).toHaveText('8,1 ₼');
});

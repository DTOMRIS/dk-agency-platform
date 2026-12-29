import { test, expect } from '@playwright/test';

/**
 * @smoke TASK-0575 — /kitablar (TQTA books, root + locale) and the subscriber box on blog articles.
 */
test.describe('@smoke Kitablar + abunə qutusu', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem('dk_user_language_set', 'e2e'));
  });

  test('kitablar: 8 kitab + 11 cib kitabı, real örtüklər və sifariş (kök + en)', async ({ page }) => {
    test.setTimeout(180_000);
    for (const path of ['/kitablar', '/en/kitablar']) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      const list = page.getByTestId('books-list');
      await expect(list.locator('li'), path).toHaveCount(8);
      await expect(list, path).toContainText('59 AZN');
      await expect(list, path).toContainText('99 AZN');
      await expect(list.locator('img')).toHaveCount(8);
      const pocket = page.getByTestId('pocket-books');
      await expect(pocket.locator('li'), path).toHaveCount(11);
      await expect(pocket.locator('img')).toHaveCount(11);
      await expect(pocket, path).toContainText(path.startsWith('/en') ? '3.99 AZN' : '3,99 AZN');
      await expect(pocket.locator('a[href="https://tqta.az/kitab/cba-01"]')).toHaveCount(1);
      await expect(list.locator('a[href="https://tqta.az/kitab/rk-101"]')).toHaveCount(1);
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      const order = page.getByTestId('book-order-novbe-liderliyi');
      await expect(order, path).toHaveAttribute('href', /\/api\/leads\/whatsapp\?text=/);
    }
  });

  test('blog yazısı: abunə qutusu (Telegram + e-poçt) və kitab kartı', async ({ page }) => {
    test.setTimeout(180_000);
    const res = await page.goto('/blog/restoran-acarken-sehvler');
    test.skip(res?.status() !== 200, 'blog yazısı lokal DB-də yoxdur');
    const box = page.getByTestId('subscribe-box');
    await expect(box).toBeVisible();
    await expect(page.getByTestId('subscribe-telegram')).toHaveAttribute('href', 'https://t.me/dkagenc');
    await expect(page.getByTestId('subscribe-email-form').locator('input[type="email"]')).toBeVisible();
    await expect(page.getByTestId('books-promo')).toHaveAttribute('href', /\/kitablar#oz-kafeni-ve-restoranini-ac$/);
  });
});

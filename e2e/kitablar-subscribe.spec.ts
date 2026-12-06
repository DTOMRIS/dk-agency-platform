import { test, expect } from '@playwright/test';

/**
 * @smoke TASK-0575 — /kitablar (TQTA books, root + locale) and the subscriber box on blog articles.
 */
test.describe('@smoke Kitablar + abunə qutusu', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem('dk_user_language_set', 'e2e'));
  });

  test('kitablar: 4 kitab, 59 AZN, WhatsApp sifarişi (kök + en)', async ({ page }) => {
    test.setTimeout(180_000);
    for (const path of ['/kitablar', '/en/kitablar']) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      const list = page.getByTestId('books-list');
      await expect(list.locator('li'), path).toHaveCount(4);
      await expect(list, path).toContainText('59 AZN');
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
    await expect(page.getByTestId('books-promo')).toHaveAttribute('href', /\/kitablar$/);
  });
});

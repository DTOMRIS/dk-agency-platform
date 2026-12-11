import { test, expect } from '@playwright/test';

test('@smoke homepage makes real books discoverable on root and English mobile', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem('dk_user_language_set', 'e2e'));
  await page.setViewportSize({ width: 390, height: 844 });
  for (const prefix of ['', '/en']) {
    const response = await page.goto(`${prefix}/`);
    expect(response?.status()).toBe(200);
    const section = page.getByTestId('home-books');
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section.locator('li')).toHaveCount(3);
    await expect(page.getByTestId('home-books-all')).toHaveAttribute('href', `${prefix}/kitablar`);
    for (const slug of ['oz-kafeni-ve-restoranini-ac', 'restoran-idareetmesi', 'ofisiant']) {
      await expect(section.locator(`a[href="${prefix}/kitablar#${slug}"]`)).toHaveCount(2);
    }
    for (const img of await section.locator('img').all()) {
      await expect(img).toBeVisible();
      await expect.poll(() => img.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    }
    await expect(section.locator('a[href="https://tqta.az/kitab/rk-101"]')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

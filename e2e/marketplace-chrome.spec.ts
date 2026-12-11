import { test, expect } from '@playwright/test';

test('marketplace keeps decorative snow and global launchers away from forms', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const path of ['/ilanlar', '/en/ilanlar', '/ilan-ver']) {
    await page.goto(path);
    await page.waitForTimeout(1800);
    await expect(page.locator('canvas[data-winter-snow]')).toHaveCount(0);
    await expect(page.getByTestId('kazan-launcher')).toHaveCount(0);
    await expect(page.getByTestId('whatsapp-float')).toHaveCount(0);
  }
});

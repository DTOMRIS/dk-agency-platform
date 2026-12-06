import { test, expect } from '@playwright/test';

/** TASK-0578: crystal snow only in season, never for reduced motion, never on the dashboard. */
const snow = '[data-winter-snow]';

test('snow falls in season and does not block clicks', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-06T12:00:00+04:00'));
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/blog');
  await expect(page.locator(snow)).toHaveCount(1, { timeout: 10_000 });
  expect(await page.locator(snow).evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
  // Something is actually drawn on the canvas.
  await page.waitForTimeout(800);
  const painted = await page.locator(snow).evaluate((el: HTMLCanvasElement) => {
    const data = el.getContext('2d')!.getImageData(0, 0, el.width, el.height).data;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 0) return true;
    return false;
  });
  expect(painted).toBeTruthy();
  await page.screenshot({ path: '/private/tmp/claude-502/s/103832448297/scratchpad/snow-desktop.png' });
  expect(errors).toEqual([]);
});

test('no snow outside the season (8 Jan Baku)', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-08T00:30:00+04:00'));
  await page.goto('/blog');
  await page.waitForTimeout(3500);
  await expect(page.locator(snow)).toHaveCount(0);
});

test('no snow with reduced motion', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-06T12:00:00+04:00'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/blog');
  await page.waitForTimeout(3500);
  await expect(page.locator(snow)).toHaveCount(0);
});

test('mobile: snow shows, page does not scroll sideways', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.setFixedTime(new Date('2026-11-28T00:05:00+04:00'));
  await page.goto('/');
  await expect(page.locator(snow)).toHaveCount(1, { timeout: 10_000 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.waitForTimeout(800);
  await page.screenshot({ path: '/private/tmp/claude-502/s/103832448297/scratchpad/snow-mobile.png' });
});

test('New Year logo in the header while it snows, everyday logo after 7 Jan', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-06T12:00:00+04:00'));
  await page.goto('/blog');
  const logo = page.locator('header img').first();
  await expect(logo).toHaveAttribute('src', '/images/dk-newyear-2027.webp');
  expect(await logo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth === 256)).toBeTruthy();
  await page.screenshot({ path: '/private/tmp/claude-502/s/103832448297/scratchpad/newyear-header.png', clip: { x: 0, y: 0, width: 640, height: 80 } });
  await page.clock.setFixedTime(new Date('2027-01-08T00:30:00+04:00'));
  await page.goto('/blog');
  await expect(page.locator('header img').first()).toHaveAttribute('src', '/images/logo-mobil.png');
});

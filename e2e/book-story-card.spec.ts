import { test, expect, type Page } from '@playwright/test';

/** TASK-0604: home page «story from the book» card. The card ignores automated browsers, so the test hides the flag. */
async function open(page: Page, path: string, consent = true) {
  await page.addInitScript((withConsent) => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
    window.localStorage.setItem('dk_user_language_set', 'e2e');
    if (withConsent) window.localStorage.setItem('dk-cookie-consent', JSON.stringify({ accepted: false }));
  }, consent);
  await page.route('**/api/analytics/track', (route) => route.fulfill({ json: { ok: true } }));
  expect((await page.goto(path))?.status()).toBe(200);
}

/** Scrolls until the page reacts: the first scroll can come before hydration. */
async function scrollTo(page: Page, share: number) {
  await page.evaluate((s) => window.scrollTo({ top: (document.documentElement.scrollHeight - window.innerHeight) * s, behavior: 'instant' }), share);
}

const card = (page: Page) => page.getByTestId('book-story-card');

test('@smoke card appears after half the page, leads to the story, stays small', async ({ page }) => {
  for (const [prefix, width, height] of [['', 390, 844], ['/ru', 1280, 800]] as const) {
    await page.setViewportSize({ width, height });
    await open(page, `${prefix}/`);
    await page.waitForLoadState('networkidle');
    await scrollTo(page, 0.2);
    await page.waitForTimeout(400);
    await expect(card(page)).toHaveCount(0);
    await expect(async () => {
      await scrollTo(page, 0.6);
      await scrollTo(page, 0.7);
      await expect(card(page)).toBeVisible({ timeout: 700 });
    }).toPass({ timeout: 15_000 });
    await expect(page.getByTestId('book-story-cta')).toHaveAttribute('href', `${prefix}/blog/kafe-acmaq-icare-muqavilesi-uc-aylik-bildiris`);
    const box = (await card(page).boundingBox())!;
    expect(box.height / height).toBeLessThan(0.3);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    if (width < 1024) {
      const nav = (await page.locator('nav.fixed.bottom-0, [class*="bottom-0"][class*="lg:hidden"]').last().boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(nav.y);
    }
    await page.evaluate(() => window.sessionStorage.clear());
  }
});

test('@smoke closing the card keeps it closed; the cookie bar goes first', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, '/', false);
  await page.waitForLoadState('networkidle');
  await scrollTo(page, 0.7);
  await page.waitForTimeout(600);
  await expect(card(page)).toHaveCount(0);
  await page.evaluate(() => window.localStorage.setItem('dk-cookie-consent', '{"accepted":false}'));
  await expect(async () => {
    await scrollTo(page, 0.6);
    await scrollTo(page, 0.7);
    await expect(card(page)).toBeVisible({ timeout: 700 });
  }).toPass({ timeout: 15_000 });
  await page.getByTestId('book-story-close').click();
  await expect(card(page)).toHaveCount(0);
  await page.evaluate(() => window.sessionStorage.clear());
  await page.reload();
  await page.waitForLoadState('networkidle');
  await scrollTo(page, 0.7);
  await page.waitForTimeout(800);
  await expect(card(page)).toHaveCount(0);
});

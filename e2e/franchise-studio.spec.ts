import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e'));
});

test('desktop product chapters alternate while mobile keeps readable text and controls', async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/franchise');
    await expect(page.getByTestId('franchise-studio-photo')).toHaveAttribute('src', /franchise-studio-service-v1/);
    for (const [name, artOnLeft] of [['assessment', true], ['manual', false], ['food', true]] as const) {
      const chapter = page.getByTestId(`franchise-${name}-workspace`);
      const parts = chapter.locator(':scope > div');
      await chapter.scrollIntoViewIfNeeded();
      const text = await parts.nth(0).boundingBox();
      const art = await parts.nth(1).boundingBox();
      expect(text).not.toBeNull(); expect(art).not.toBeNull();
      if (width === 1440) expect(artOnLeft ? art!.x < text!.x : art!.x > text!.x).toBe(true);
      else expect(art!.y).toBeGreaterThanOrEqual(text!.y + text!.height - 2);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('assessment and manual previews change real content and retain matching tool actions', async ({ page }) => {
  await page.goto('/franchise');
  const assessment = page.getByTestId('franchise-assessment-workspace');
  const example = page.getByTestId('franchise-sample-result');
  const ownerText = (await example.textContent()) ?? '';
  await page.getByTestId('franchise-preview-buyer').click();
  await expect(page.getByTestId('franchise-preview-buyer')).toHaveAttribute('aria-pressed', 'true');
  await expect(example).not.toHaveText(ownerText);
  await expect(assessment.locator('a[href="/franchise/alici-cheklisti"]')).toBeVisible();
  await page.getByTestId('franchise-preview-owner').click();
  await expect(example).toHaveText(ownerText);
  const manual = page.getByTestId('franchise-manual');
  const original = (await manual.textContent()) ?? '';
  await page.getByTestId('franchise-manual-page-opening').click();
  await expect(manual).not.toHaveText(original);
  await page.getByTestId('franchise-manual-page-education_training').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('franchise-manual-page-education_training')).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('franchise-manual-page-quality_control').click();
  await expect(manual).toHaveText(original);
});

test('recipe price adjustment changes the cost share and returns to the canonical example', async ({ page }) => {
  await page.goto('/franchise');
  const share = page.getByTestId('franchise-cost-share');
  await expect(share).toHaveText(/19[.,]6%/);
  await page.getByTestId('franchise-cost-up').click();
  await expect(share).toHaveText(/18[.,]6%/);
  await page.getByTestId('franchise-cost-down').click();
  await expect(share).toHaveText(/19[.,]6%/);
});

test('chapter motion respects reduced-motion and content remains visible without JavaScript', async ({ page, browser }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/franchise');
  const chapter = page.getByTestId('franchise-assessment-workspace');
  await chapter.scrollIntoViewIfNeeded();
  const art = chapter.locator(':scope > div').nth(1);
  expect(await art.evaluate(el => getComputedStyle(el).animationName)).toBe('none');
  const context = await browser.newContext({ baseURL: new URL(page.url()).origin, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const plain = await context.newPage();
    expect((await plain.goto('/franchise'))?.status()).toBe(200);
    await expect(plain.getByTestId('franchise-assessment-workspace')).toBeVisible();
    await expect(plain.getByTestId('franchise-manual')).toBeVisible();
    expect(await plain.getByTestId('franchise-assessment-workspace').locator(':scope > div').nth(1).evaluate(el => Number(getComputedStyle(el).opacity))).toBe(1);
  } finally { await context.close(); }
});

import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const copy = Object.fromEntries(['az', 'en', 'ru', 'tr'].map(locale => [locale, JSON.parse(readFileSync(`messages/${locale}.json`, 'utf8'))]));
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e'));
  await page.route('**/api/franchise/readiness-report', route => route.fulfill({ json: { report: 'Browser test response; no AI request sent.' } }));
});

test('direct readiness start resumes existing answers across reload and back', async ({ page }) => {
  await page.goto('/franchise/hazirliq-testi?start=1');
  const inputs = page.getByTestId('tool-inputs');
  await expect(inputs.locator('h2')).toHaveText(copy.az.franchiseReadiness.questions['0'].q);
  await inputs.getByRole('button', { name: copy.az.franchiseReadiness.questions['0'].options['3'], exact: false }).click();
  await inputs.getByRole('button', { name: copy.az.franchiseReadiness.next, exact: true }).click();
  await expect(inputs.locator('h2')).toHaveText(copy.az.franchiseReadiness.questions['1'].q);
  await page.reload();
  await expect(inputs.locator('h2')).toHaveText(copy.az.franchiseReadiness.questions['1'].q);
  await inputs.getByRole('button', { name: new RegExp(copy.az.franchiseReadiness.back) }).click();
  await expect(inputs.locator('h2')).toHaveText(copy.az.franchiseReadiness.questions['0'].q);
  await expect(inputs.getByRole('button', { name: copy.az.franchiseReadiness.questions['0'].options['3'], exact: false })).toHaveAttribute('aria-pressed', 'true');
});

test('corrupt saved progress safely starts at the first question', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk-franchise-readiness', JSON.stringify({ step: 500, answers: [999] })));
  await page.goto('/franchise/hazirliq-testi?start=1');
  await expect(page.getByTestId('tool-inputs').locator('h2')).toHaveText(copy.az.franchiseReadiness.questions['0'].q);
  await expect(page.getByTestId('tool-inputs').getByRole('button', { name: copy.az.franchiseReadiness.next, exact: true })).toBeDisabled();
});

for (const locale of ['az', 'en', 'ru', 'tr']) {
  test(`buyer marketing weakness never offers an owner-only manual (${locale})`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('dk-franchise-buyer', JSON.stringify({ step: 8, answers: [100, 100, 100, 100, 100, 0, 100, 100, 100] })));
    const prefix = locale === 'az' ? '' : `/${locale}`;
    await page.goto(`${prefix}/franchise/alici-cheklisti`);
    await page.getByTestId('tool-inputs').getByRole('button', { name: copy[locale].franchiseBuyer.seeResult, exact: true }).click();
    await expect(page.locator('main')).toContainText(copy[locale].franchiseBuyer.questions['5'].cat);
    await expect(page.locator('main a[href*="francbuk-generatoru"]')).toHaveCount(0);
    await expect(page.locator('main')).not.toContainText('franchiseBuyer.franchbookCta');
  });
}

test('readiness documentation weakness retains the locale-specific manual action', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk-franchise-readiness', JSON.stringify({ step: 11, answers: [100, 100, 100, 100, 100, 25, 100, 100, 100, 100, 100, 100] })));
  await page.goto('/en/franchise/hazirliq-testi?start=1');
  await page.getByTestId('tool-inputs').getByRole('button', { name: copy.en.franchiseReadiness.seeResult, exact: true }).click();
  await expect(page.locator('main a[href="/en/franchise/francbuk-generatoru"]')).toBeVisible();
});

test('financial preview opens the calculator with its selected royalty', async ({ page }) => {
  await page.goto('/franchise');
  const royalty = page.getByTestId('franchise-royalty');
  await expect(royalty).toBeVisible();
  await royalty.fill('10');
  await expect(page.getByTestId('franchise-open-roi')).toHaveAttribute('href', '/franchise/roi-kalkulyatoru?royalty=10');
  await page.getByTestId('franchise-open-roi').click();
  await expect(page.getByTestId('roi-royaltyPercent').locator('input')).toHaveValue('10');
  await expect(page.locator('main')).toContainText('19.200');
});

test('invalid royalty URL falls back to the existing example', async ({ page }) => {
  await page.goto('/franchise/roi-kalkulyatoru?royalty=999');
  await expect(page.getByTestId('roi-royaltyPercent').locator('input')).toHaveValue('5');
});

import { test, expect } from '@playwright/test';

test('compact business check opens a keyboard-accessible dialog and preserves answers on reopen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ilanlar');
  const opener = page.getByTestId('devir-open');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('devir-assessment').locator(':scope > div')).not.toContainText('AQTA qeydiyyatı üçün');
  await expect(opener).toBeEnabled();
  await opener.focus();
  await expect(opener).toBeFocused();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await expect(dialog.getByRole('heading', { name: 'Əvvəl əsas risklər' })).toBeFocused();
  await dialog.locator('#devir-lease').selectOption('verified');
  await dialog.getByRole('button', { name: 'Büdcəyə keç' }).click();
  await dialog.getByTestId('devir-cost-price').fill('45000');
  await dialog.getByRole('button', { name: 'Geri', exact: true }).click();
  await expect(dialog.locator('#devir-lease')).toHaveValue('verified');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  expect(await page.locator('body').evaluate(body => body.style.overflow)).not.toBe('hidden');
  await opener.click();
  await dialog.getByRole('button', { name: 'Büdcəyə keç' }).click();
  await expect(dialog.getByTestId('devir-cost-price')).toHaveValue('45000');
  await dialog.getByRole('button', { name: 'Nəticəyə bax' }).click();
  await expect(dialog.getByTestId('devir-result')).toContainText('bütün məbləğləri');
  await dialog.getByRole('button', { name: 'Bitir', exact: true }).click();
  await expect(opener).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('desktop business check has bounded scrolling and remains inside the dialog on Tab', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/ilanlar');
  await page.getByTestId('devir-open').click();
  const dialog = page.getByRole('dialog');
  const box = await dialog.boundingBox();
  expect(box!.width).toBeLessThanOrEqual(640);
  expect(box!.height).toBeLessThanOrEqual(720);
  await dialog.getByRole('button', { name: 'Büdcəyə keç' }).focus();
  await page.keyboard.press('Tab');
  expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('devir-open')).toBeFocused();
});

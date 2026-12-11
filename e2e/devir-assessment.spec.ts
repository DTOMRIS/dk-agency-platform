import { test, expect } from '@playwright/test';

test('@smoke devir assessment is honest about unknowns, cash and critical risks on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ilanlar');
  await page.getByTestId('devir-open').click();
  const panel = page.getByRole('dialog');
  await panel.locator('#devir-exhaust').selectOption('problem');
  await panel.getByRole('button', { name: 'Büdcəyə keç' }).click();
  for (const [key, value] of Object.entries({ price: '50000', repair: '10000', deposit: '3000', capital: '7000', newOpening: '90000' })) await panel.getByTestId(`devir-cost-${key}`).fill(value);
  await panel.getByRole('button', { name: 'Nəticəyə bax' }).click();
  await expect(panel.getByTestId('devir-result')).toContainText('70000.00 AZN');
  await expect(panel.getByTestId('devir-result')).toContainText('Ödənişdən əvvəl');
  await expect(panel.getByTestId('devir-result')).toContainText('Problem: 1');
  await expect(panel.getByTestId('devir-result')).toContainText('Yoxlanmamış: 5');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

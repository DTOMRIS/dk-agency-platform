import { test, expect } from '@playwright/test';

test('@smoke devir assessment is honest about unknowns, cash and critical risks on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ilanlar');
  const panel = page.getByTestId('devir-assessment');
  await panel.locator('summary').click();
  await expect(panel.getByTestId('devir-result')).toContainText('Yoxlanmamış: 6');
  await expect(panel.getByTestId('devir-result')).toContainText('bütün məbləğləri');
  for (const [key, value] of Object.entries({ price: '50000', repair: '10000', deposit: '3000', capital: '7000', newOpening: '90000' })) await panel.getByTestId(`devir-cost-${key}`).fill(value);
  await expect(panel.getByTestId('devir-result')).toContainText('70000.00 AZN');
  await panel.locator('#devir-exhaust').selectOption('problem');
  await expect(panel.getByTestId('devir-result')).toContainText('Ödənişdən əvvəl');
  await expect(panel.getByTestId('devir-result')).toContainText('Problem: 1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

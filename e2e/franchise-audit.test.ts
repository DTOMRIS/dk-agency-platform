import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parseWizardProgress, wizardFieldComplete } from '../lib/franchise/wizard-progress';
import { getAllBrands } from '../lib/data/franchiseDirectory';
import { calcRoi, ROI_DEFAULTS } from '../lib/data/franchiseRoi';

const steps = [{ fields: [{ name: 'brand', type: 'text' as const, required: true, maxLength: 120 }] }, { fields: [{ name: 'operation', type: 'textarea' as const, required: true, minLength: 20, maxLength: 1600 }] }];
test('wizard rejects corrupted/out-of-order progress and restores valid inputs', () => {
  for (const value of ['broken', '{"step":999,"values":{}}', '{"step":0,"values":{"brand":42}}']) assert.equal(parseWizardProgress(value, steps), null);
  assert.deepEqual(parseWizardProgress(JSON.stringify({ step: 1, values: { brand: 'Audit Café', unknown: 'ignored' } }), steps), { step: 1, values: { brand: 'Audit Café' } });
  assert.deepEqual(parseWizardProgress('{"step":1,"values":{"brand":""}}', steps), { step: 0, values: { brand: '' } });
  assert.equal(wizardFieldComplete('short', steps[1].fields[0]), false);
  assert.equal(wizardFieldComplete('A sufficiently detailed operating description.', steps[1].fields[0]), true);
});
test('Radar has evidence for every row and never claims confirmed AZ availability', () => {
  const brands = getAllBrands();
  assert.equal(brands.length, 10);
  assert.equal(brands.filter(brand => brand.investmentVerified).length, 4);
  for (const brand of brands) {
    assert.equal(new URL(brand.sourceUrl).protocol, 'https:');
    assert.equal(brand.azStatus, 'under_research');
    assert.equal(brand.checkedAt, '2026-12-12');
    assert.equal(brand.globalUnits, null);
    if (!brand.investmentVerified) assert.equal(brand.investmentMinUsd, null);
    else { assert.equal(brand.referenceMarket, 'US'); assert.ok(brand.investmentMaxUsd! >= brand.investmentMinUsd!); }
  }
});
test('ROI is annual and monthly presentation must divide profit, not annual ROI', () => {
  const result = calcRoi(ROI_DEFAULTS);
  assert.equal(result.netProfit, 31200);
  assert.equal(result.netProfit / 12, 2600);
  assert.ok(Math.abs(result.roi - 17.333333333333332) < 1e-10);
  assert.equal(calcRoi({ ...ROI_DEFAULTS, royaltyPercent: 10 }).netProfit, 19200);
});

test('manual export translations exist without corrupting unrelated widget labels', () => {
  for (const locale of ['az', 'en', 'ru', 'tr']) {
    const copy = JSON.parse(readFileSync(`messages/${locale}.json`, 'utf8'));
    assert.equal(typeof copy.kazanWidget.businessType.franchise, 'string');
    for (const key of ['documentTitle', 'sectorLabel', 'reviewNote']) assert.equal(typeof copy.franchise.franchbook.export[key], 'string');
  }
});

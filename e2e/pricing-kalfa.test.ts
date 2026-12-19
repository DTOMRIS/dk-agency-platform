/**
 * TASK-0598 (owner 19.12): KALFA and USTA are 59 AZN / month; no «everything free» launch band.
 * Run with: npx tsx e2e/pricing-kalfa.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(__dirname, '..');
const read = (p: string) => readFileSync(path.join(root, p), 'utf8');

function main() {
  assert.match(read('lib/marketing-tools-config.ts'), /export const LAUNCH_CAMPAIGN = \{\n\s+active: false,/, 'launch band must stay off');
  for (const locale of ['az', 'ru', 'en', 'tr']) {
    const raw = read(`messages/${locale}.json`);
    const msgs = JSON.parse(raw);
    assert.equal(msgs.pricing.tiers.kalfa.price, '59 AZN', `${locale}: KALFA price`);
    assert.equal(msgs.pricing.tiers.usta.price, '59 AZN', `${locale}: USTA price`);
    assert.ok(!/\b(89|99) AZN/.test(raw), `${locale}: an old 89/99 AZN price is still in the texts`);
    assert.ok(!/minlərlə restoran sahibkarı eyni|Thousands of restaurant owners in Azerbaijan and Turkey ask/.test(raw), `${locale}: old founder-note claim`);
  }
  console.log('pricing-kalfa: OK (KALFA + USTA 59 AZN in 4 languages, launch band off)');
}

main();

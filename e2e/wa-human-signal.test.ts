/**
 * TASK-0600: WhatsApp clicks count only with the human signal from the message form.
 * Run with: npx tsx e2e/wa-human-signal.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { hasHumanSignal, looksHuman, withHumanSignal, type InteractionStats } from '../lib/leads/human-signal';

const base: InteractionStats = { pageMs: 30_000, modalMs: 5_000, pointerMoves: 0, scrolls: 0, touches: 0, keys: 0 };
let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

check('phone visitor (touch) counts', () => assert.equal(looksHuman({ ...base, touches: 3 }), true));
check('desktop visitor who scrolled counts', () => assert.equal(looksHuman({ ...base, scrolls: 2 }), true));
check('desktop visitor who typed in the form counts', () => assert.equal(looksHuman({ ...base, keys: 12 }), true));
check('desktop mouse user counts', () => assert.equal(looksHuman({ ...base, pointerMoves: 40 }), true));
check('a scripted click (one pointer move) does not count', () => assert.equal(looksHuman({ ...base, pointerMoves: 1 }), false));
check('a click 2 s after page load does not count', () => assert.equal(looksHuman({ ...base, pageMs: 2_000, scrolls: 3 }), false));
check('a click right after the form opened does not count', () => assert.equal(looksHuman({ ...base, modalMs: 300, touches: 2 }), false));

check('signal is added to the redirect and keeps the text', () => {
  const href = withHumanSignal('/api/leads/whatsapp?text=Salam%20D%C9%99', true);
  const url = new URL(href, 'https://x');
  assert.equal(url.pathname, '/api/leads/whatsapp');
  assert.equal(url.searchParams.get('text'), 'Salam Də');
  assert.equal(hasHumanSignal(url.searchParams), true);
});
check('no signal → href unchanged', () => assert.equal(withHumanSignal('/api/leads/whatsapp?text=a', false), '/api/leads/whatsapp?text=a'));
check('hs must be exactly 1', () => assert.equal(hasHumanSignal(new URLSearchParams('hs=yes')), false));

check('redirect counts only with the signal; redirect itself unconditional', () => {
  const route = readFileSync(path.join(__dirname, '../app/api/leads/whatsapp/route.ts'), 'utf8');
  const counted = route.slice(route.indexOf('const counted ='), route.indexOf('if (counted)'));
  assert.match(counted, /hasHumanSignal\(req\.nextUrl\.searchParams\)/);
  assert.match(route, /return NextResponse\.redirect\(url\);\n\}/);
});
check('both WhatsApp links in the message form add the signal', () => {
  const modal = readFileSync(path.join(__dirname, '../components/contact/MessageFormModal.tsx'), 'utf8');
  assert.equal((modal.match(/markWhatsappClick\(event\)|onClick=\{markWhatsappClick\}/g) ?? []).length, 2);
});

console.log(`wa-human-signal: ${passed}/12 passed`);

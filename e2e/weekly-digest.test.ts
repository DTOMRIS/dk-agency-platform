/**
 * TASK-0576: weekly bulletin body — news + posts, HTML escaped, empty week = no e-mail.
 * Run with: npx tsx e2e/weekly-digest.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { buildWeeklyDigest, escapeHtml } from '../lib/email/weekly-digest';

const empty = buildWeeklyDigest([], []);
assert.equal(empty.hasContent, false);

const { hasContent, html } = buildWeeklyDigest(
  [{ slug: 'michelin-turkiye-2027-1', title: 'Michelin <Türkiyə> 2027', summary: 'İstanbul & Bodrum' }],
  [{ slug: 'food-cost', title: 'Food cost', summary: null }],
);
assert.equal(hasContent, true);
assert.ok(html.includes('https://dkagency.com.tr/haberler/michelin-turkiye-2027-1'));
assert.ok(html.includes('https://dkagency.com.tr/blog/food-cost'));
assert.ok(html.includes('Michelin &lt;Türkiyə&gt; 2027'));
assert.ok(html.includes('İstanbul &amp; Bodrum'));
assert.ok(!html.includes('<Türkiyə>'));
assert.ok(html.includes('t.me/dkagenc'));

const newsOnly = buildWeeklyDigest([{ slug: 'x', title: 'X', summary: null }], []);
assert.ok(!newsOnly.html.includes('Bloqda yeni'));
assert.equal(escapeHtml(`"a" 'b'`), '&quot;a&quot; &#39;b&#39;');
console.log('weekly-digest: ok');

/**
 * TASK-0602: /ru|en|tr/sektor/* returned 500 on the live site — the page had generateStaticParams with only
 * `slug` and read the locale from the request. It must stay a per-request page.
 * Run with: npx tsx e2e/sektor-locale.test.ts
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const page = readFileSync(path.join(__dirname, '../app/[locale]/sektor/[slug]/page.tsx'), 'utf8');
assert.ok(!/export (async )?function generateStaticParams/.test(page), 'sektor page must not prerender with slug-only params');
assert.ok(!/export const dynamic\s*=\s*['"]force-static/.test(page));
assert.match(page, /notFound\(\)/, 'unknown slug still 404');
console.log('sektor-locale: OK');

/**
 * TASK-0597: site hygiene from the 19.12 live audit.
 *   1. Every marketing tool slug has a pricing name in all 4 languages (no raw `pricing.toolNames.x` on /pricing).
 *   2. The main public routes declare a full hreflang set, for the AZ root mirror and the /ru|en|tr route.
 *   3. The Turkish / English leftovers found on the live site stay gone from the AZ texts.
 * Run with: npx tsx e2e/site-hygiene.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const root = path.join(__dirname, '..');
const read = (p: string) => readFileSync(path.join(root, p), 'utf8');
const LOCALES = ['az', 'ru', 'en', 'tr'] as const;

function main() {
  // 1. Pricing tool names
  const config = read('lib/marketing-tools-config.ts');
  const slugs = [...config.matchAll(/^\s{4}slug: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
  assert.ok(slugs.length >= 20, `expected the tool list, found ${slugs.length} slugs`);
  for (const locale of LOCALES) {
    const names = JSON.parse(read(`messages/${locale}.json`)).pricing.toolNames as Record<
      string,
      string
    >;
    const missing = slugs.filter((s) => !names[s]);
    assert.deepEqual(missing, [], `${locale}: pricing.toolNames missing ${missing.join(', ')}`);
  }

  // 2. hreflang on the main public routes: [file that must call getAlternates, route path]
  const routes: Array<[string, string]> = [
    ['app/page.tsx', "'/'"],
    ['app/[locale]/page.tsx', "'/'"],
    ['app/toolkit/page.tsx', "'/toolkit'"],
    ['app/[locale]/toolkit/page.tsx', "'/toolkit'"],
    ['app/blog/page.tsx', "'/blog'"],
    ['app/[locale]/blog/page.tsx', "'/blog'"],
    ['app/haqqimizda/layout.tsx', "'/haqqimizda'"],
    ['app/[locale]/haqqimizda/layout.tsx', "'/haqqimizda'"],
    ['app/haberler/page.tsx', "'/haberler'"],
    ['app/[locale]/pricing/page.tsx', "'/pricing'"],
    ['app/kazan-ai/page.tsx', "'/kazan-ai'"],
    ['app/[locale]/kazan-ai/page.tsx', "'/kazan-ai'"],
  ];
  for (const [file, route] of routes) {
    assert.ok(existsSync(path.join(root, file)), `${file} missing`);
    assert.ok(
      /getAlternates\(|indexMetadata\(/.test(read(file)) && read(file).includes(route),
      `${file} must call getAlternates / indexMetadata(…, ${route})`
    );
  }
  // Mirrors that only re-export must re-export the metadata function, not a static AZ object.
  assert.match(read('app/[locale]/haberler/page.tsx'), /generateMetadata/);
  assert.match(read('app/pricing/page.tsx'), /generateMetadata/);

  // 3. Leftovers
  const az = read('messages/az.json');
  for (const bad of ['KAZAN YZ', 'Satış layer', 'AI danışmanı', 'Tier dəyişə', 'danışmanlıqdır']) {
    assert.ok(!az.includes(bad), `messages/az.json still contains «${bad}»`);
  }

  console.log(
    `site-hygiene: OK (${slugs.length} tool names × 4 languages, ${routes.length} hreflang routes, AZ leftovers clean)`
  );
}

main();

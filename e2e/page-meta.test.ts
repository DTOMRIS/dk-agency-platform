/**
 * TASK-0603: every toolkit page has its own canonical and a title in its own language.
 * The bug: `alternates` in app/toolkit/layout.tsx was inherited by all tool pages, so 72 URLs named /toolkit as
 * their original. Run with: npx tsx e2e/page-meta.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { INDEX_META, TOOL_META, toolMetadata, type ToolMetaSlug } from '../lib/seo/page-meta';

const root = path.join(__dirname, '..');
const LOCALES = ['az', 'ru', 'en', 'tr'] as const;
const read = (p: string) => (existsSync(path.join(root, p)) ? readFileSync(path.join(root, p), 'utf8') : '');

// 1. Every tool route (AZ root mirror and /[locale]) takes its own metadata.
const slugs = readdirSync(path.join(root, 'app/toolkit'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);
assert.ok(slugs.length >= 19, `expected the tool routes, found ${slugs.length}`);
for (const slug of slugs) {
  for (const base of ['app/toolkit', 'app/[locale]/toolkit']) {
    const source = read(`${base}/${slug}/page.tsx`) + read(`${base}/${slug}/layout.tsx`);
    assert.match(source, new RegExp(`toolMetadata\\([^\\n]*'${slug}'\\)`), `${base}/${slug} has no own metadata`);
  }
  for (const locale of LOCALES) {
    const own = slug === 'pnl-simulator' ? 'pnl' : slug;
    const canonical = toolMetadata(locale, slug as ToolMetaSlug).alternates?.canonical;
    assert.equal(canonical, `https://dkagency.com.tr${locale === 'az' ? '' : `/${locale}`}/toolkit/${own}`);
  }
}

// 2. Section layouts with pages below them never set a canonical.
for (const section of ['toolkit', 'blog', 'marketinq']) {
  for (const base of ['app', 'app/[locale]']) {
    assert.doesNotMatch(read(`${base}/${section}/layout.tsx`), /getAlternates|indexMetadata/, `${base}/${section}/layout.tsx`);
  }
}

// 3. Titles: unique per language, short enough for Google, no Azerbaijani left in the other languages.
for (const locale of LOCALES) {
  const rows = [...Object.values(TOOL_META), ...Object.values(INDEX_META)].map((copy) => copy[locale]);
  assert.equal(new Set(rows.map(([title]) => title)).size, rows.length, `${locale}: duplicate title`);
  for (const [title, description] of rows) {
    assert.ok(title.length <= 65, `${locale}: title too long (${title.length}) ${title}`);
    assert.ok(description.length >= 60 && description.length <= 165, `${locale}: description ${description.length} ${title}`);
    if (locale !== 'az') assert.doesNotMatch(title + description, /ə/i, `${locale}: Azerbaijani text in «${title}»`);
  }
}
console.log(`page-meta: OK (${slugs.length} tools × 2 routes × 4 languages)`);

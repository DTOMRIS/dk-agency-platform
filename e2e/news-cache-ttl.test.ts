/**
 * TASK-0596: news lists live 24 h, not 1 h. That is safe only while every write that can change what the public sees
 * clears the `public-news` tag at once. This test pins both halves:
 *   1. NEWS_LIST_CACHE_SECONDS is the shared 24 h public TTL;
 *   2. every function in newsRepository that writes news_articles calls invalidateNewsCaches, except the one that
 *      only inserts raw `fetched` signals (never public);
 *   3. writes to news_articles outside the repository only produce non-public rows (`fetched` / `translated`).
 * Run with: npx tsx e2e/news-cache-ttl.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(__dirname, '..');
const read = (p: string) => readFileSync(path.join(root, p), 'utf8');

/** Top-level function bodies, keyed by name (functions start at column 0). */
function functions(code: string): Map<string, string> {
  const out = new Map<string, string>();
  const re = /^(?:export )?(?:async )?function (\w+)/gm;
  const starts = [...code.matchAll(re)].map((m) => ({ name: m[1], at: m.index ?? 0 }));
  starts.forEach((s, i) => out.set(s.name, code.slice(s.at, starts[i + 1]?.at ?? code.length)));
  return out;
}

function main() {
  // 1. TTL
  const cache = read('lib/cache/public-cache.ts');
  assert.match(cache, /export const PUBLIC_CACHE_SECONDS = 86_400;/);
  assert.match(
    cache,
    /export const NEWS_LIST_CACHE_SECONDS = PUBLIC_CACHE_SECONDS;/,
    'news lists use the 24 h public TTL'
  );

  // 2. Repository writers clear the tag
  const repo = read('lib/repositories/newsRepository.ts');
  const writes = /\.(insert|update|delete)\(newsArticles\)/;
  const RAW_SIGNAL_ONLY = new Set(['createFetchedNewsArticle']);
  const writers = [...functions(repo)].filter(([, body]) => writes.test(body));
  assert.ok(writers.length >= 8, `expected the known news writers, found ${writers.length}`);
  for (const [name, body] of writers) {
    if (RAW_SIGNAL_ONLY.has(name)) {
      assert.match(body, /status: 'fetched'/, `${name} must only insert fetched signals`);
      continue;
    }
    assert.ok(
      body.includes('invalidateNewsCaches('),
      `${name} writes news_articles but does not clear the news cache`
    );
  }

  // 3. Writers outside the repository (cron ingest + synthesis) never publish
  for (const file of [
    'lib/news/rss-ingest.ts',
    'lib/news/newsdata-fetch.ts',
    'lib/news/synthesize.ts',
  ]) {
    const src = read(file);
    assert.ok(!/status: 'approved'/.test(src), `${file} must not publish news directly`);
  }

  console.log('news-cache-ttl: 3/3 checks passed');
}

main();

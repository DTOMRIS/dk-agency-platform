/**
 * TASK-0593: public blog reads go through the data cache (tag `public-blog`), admin reads never do, and every
 * function in the blog repository that writes blog_posts / guru_boxes / slug_redirects clears the tag.
 * Tag clearing itself (incl. across deploys) is covered by e2e/next-cache-handler.test.ts (TASK-0592).
 * Run with: npx tsx e2e/blog-cache.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const src = readFileSync(path.join(__dirname, '../lib/db/blog-repository.ts'), 'utf8');

/** Top-level function bodies, keyed by name (functions start at column 0). */
function functions(code: string): Map<string, string> {
  const out = new Map<string, string>();
  const re = /^(?:export )?(?:async )?function (\w+)/gm;
  const starts = [...code.matchAll(re)].map((m) => ({ name: m[1], at: m.index ?? 0 }));
  starts.forEach((s, i) => out.set(s.name, code.slice(s.at, starts[i + 1]?.at ?? code.length)));
  return out;
}

function main() {
  const fns = functions(src);
  const writes = /\.(insert|update|delete)\((blogPosts|guruBoxes|slugRedirects)\)/;

  // 1. Every writer clears the public blog cache.
  const writers = [...fns].filter(([, body]) => writes.test(body)).map(([name]) => name);
  for (const name of [
    'createBlogPostInDb',
    'updateBlogPostInDb',
    'archiveBlogPostInDb',
    'bulkUpdateBlogStatus',
    'autoTranslateBlogPost',
    'migrateBlogStructure',
  ]) {
    assert.ok(writers.includes(name), `${name} is a writer`);
  }
  for (const name of writers) {
    assert.match(
      fns.get(name) ?? '',
      /invalidateBlogCache\(\)/,
      `${name} writes but does not clear the blog cache`
    );
  }

  // 2. Public reads are cached under the blog tag; only published lists use the cache.
  assert.match(src, /tags: \[PUBLIC_CACHE_TAGS\.blog\]/);
  assert.match(
    fns.get('getBlogPostsFromDb') ?? '',
    /filters\.status === 'published'[\s\S]*cachedPublishedBlogPosts/
  );
  assert.match(fns.get('getBlogPostDetail') ?? '', /cachedBlogPostDetail/);
  assert.match(fns.get('getSlugRedirect') ?? '', /cachedSlugRedirect/);
  assert.match(
    fns.get('queryBlogPostDetail') ?? '',
    /eq\(blogPosts\.status, 'published'\)/,
    'cached detail = published only'
  );

  // 3. Admin reads stay uncached.
  for (const name of ['getBlogPostRaw', 'getAllBlogPostIds', 'getBlogTranslationMatrix']) {
    assert.doesNotMatch(fns.get(name) ?? '', /cached\w+\(/, `${name} must read the DB directly`);
  }

  // 4. Cached values must be JSON: the mapper turns dates into ISO strings.
  assert.match(
    fns.get('mapDbArticle') ?? '',
    /publishDate:\s*\n?\s*row\.publishedAt\?\.toISOString\(\)/
  );

  console.log(
    `blog-cache: OK (${writers.length} writers clear public-blog; public reads cached; admin reads direct)`
  );
}

main();

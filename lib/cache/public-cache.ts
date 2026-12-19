/**
 * @file public-cache.ts
 * @purpose TASK-0569 — shared settings for the public data cache (news, listings, ads).
 *
 * Why: every public page is dynamic (root layout reads the locale header), so each page view and
 * each bot hit ran the same SELECTs and kept the Neon compute awake 24/7. Public reads are wrapped
 * in `unstable_cache` (lib/repositories/newsRepository.ts, lib/db/listings-repository.ts,
 * lib/repositories/adsRepository.ts) for PUBLIC_CACHE_SECONDS and tagged; every write that changes
 * public data calls `invalidatePublicCache(tag)` so admin changes show up on the next request.
 *
 * Rules:
 * - Only anonymous, public data goes through the cache. Preview / admin / owner reads never do.
 * - `unstable_cache` stores JSON: a cached function must return strings, not `Date` objects.
 */
import { revalidateTag } from 'next/cache';

/**
 * TASK-0574: 24 h (was 10 min). Every write that changes public data expires the tag at once, so the TTL only
 * bounds how long an unchanged page is served from memory. With 10 min the bots (GoogleOther, OAI-SearchBot,
 * an Oracle Cloud IP every ~90 s; ~8.6k requests a day, around the clock) re-read the DB on almost every
 * visit and the Neon compute never had the 5 idle minutes it needs to suspend (900 CU-s every hour,
 * 03–06.12). Writes outside a Next.js request (manual backfill scripts) show up within this TTL.
 */
export const PUBLIC_CACHE_SECONDS = 86_400;

/**
 * TASK-0590: news lists (lists, showcase, headline, stats, published index); news detail never expires by time
 * (`revalidate: false`) and is cleared only by its own tag — see invalidateNewsCaches. TASK-0592: related news is
 * filtered from the published index, so it has no entry of its own.
 * TASK-0596: 24 h (was 1 h). Every approve / edit / reject / delete goes through newsRepository, which clears the tag
 * at once (admin panel and Telegram buttons alike), so the 1 h only made the first bot visit after expiry wake Neon
 * once an hour, all night (night 18→19.12: ~900 CU-s every hour). No cached list filters by the current time.
 * A direct SQL edit outside Next now shows within 24 h, as for blog / listings / ads.
 */
export const NEWS_LIST_CACHE_SECONDS = PUBLIC_CACHE_SECONDS;

export const PUBLIC_CACHE_TAGS = {
  /** News lists + the published index (slugs + related cards, 1 h). Cleared on every change to a published article. */
  news: 'public-news',
  listings: 'public-listings',
  ads: 'public-ads',
  /** TASK-0593: every public blog read (lists, counts, detail, slug redirects). Cleared by every blog write. */
  blog: 'public-blog',
} as const;

/**
 * Cache-Control for anonymous public JSON (GET /api/news, showcase GET /api/listings). Kept short
 * (60 s) so a CDN in front cannot hold an admin change for long; the server-side
 * data cache above does the real work. Never send this on admin / owner / error responses.
 */
export const PUBLIC_API_CACHE_CONTROL = 'public, max-age=0, s-maxage=60, stale-while-revalidate=60';

export type PublicCacheTag = (typeof PUBLIC_CACHE_TAGS)[keyof typeof PUBLIC_CACHE_TAGS];

/**
 * Expire a public cache tag immediately (next read goes to the DB). Outside a Next.js request
 * (standalone scripts, tests) there is no cache to clear and Next throws — that is ignored and the
 * entry simply expires after PUBLIC_CACHE_SECONDS.
 */
export function invalidatePublicCache(tag: PublicCacheTag): void {
  expireTag(tag);
}

function expireTag(tag: string): void {
  try {
    revalidateTag(tag, { expire: 0 });
  } catch {
    // no Next.js request context — TTL covers it
  }
}

/** Next.js caps a tag at 256 chars; slugs are shorter, the cut only keeps a freak value from throwing. */
const MAX_TAG_LENGTH = 256;

/** TASK-0590: one tag per article detail (all locales), so approving one article no longer clears ~3000 entries. */
export function newsArticleCacheTag(slug: string): string {
  return `public-news-article:${slug}`.slice(0, MAX_TAG_LENGTH);
}

/**
 * TASK-0590: expire the news caches a write touched.
 * - `slugs`: detail entries of these articles (old and new slug when a slug changes).
 * - `lists` (default true): lists / showcase / headline / stats / published index (which also feeds related news,
 *   TASK-0592). Skip only when the article is not and was not published (collection, AI drafts) — those must not
 *   wake the DB for every visitor.
 */
export function invalidateNewsCaches(
  slugs: ReadonlyArray<string | null | undefined>,
  options: { lists?: boolean } = {}
): void {
  for (const slug of new Set(slugs)) {
    if (slug) expireTag(newsArticleCacheTag(slug));
  }
  if (options.lists !== false) invalidatePublicCache(PUBLIC_CACHE_TAGS.news);
}

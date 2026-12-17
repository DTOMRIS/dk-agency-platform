/**
 * @file related.ts
 * @purpose TASK-0592 — related news is picked in memory from the cached published index
 * (lib/repositories/newsRepository.ts → getRelatedApprovedNewsArticles); no query of its own.
 */

export const RELATED_NEWS_LIMIT = 8;

/**
 * TASK-0592: same order as before — same category newest first, filled with the newest of other categories.
 * Only published (approved) articles: the old query also took `translated`, whose pages answer 404.
 */
export function pickRelatedNews<T extends { id: number; category: string }>(
  rows: readonly T[],
  articleId: number,
  category: string,
  limit = RELATED_NEWS_LIMIT
): T[] {
  const same = rows.filter((r) => r.id !== articleId && r.category === category).slice(0, limit);
  if (same.length >= limit) return same;
  const taken = new Set(same.map((r) => r.id));
  const fill = rows.filter((r) => r.id !== articleId && !taken.has(r.id)).slice(0, limit - same.length);
  return [...same, ...fill];
}

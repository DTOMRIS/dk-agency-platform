import { unstable_cache } from 'next/cache';
import { and, desc, eq, sql } from 'drizzle-orm';
import { db, dbAvailable } from '@/lib/db';
import { ads } from '@/lib/db/schema';
import { PUBLIC_CACHE_SECONDS, PUBLIC_CACHE_TAGS, invalidatePublicCache } from '@/lib/cache/public-cache';

export const AD_FORMATS = ['image', 'gif', 'video'] as const;
export type AdFormat = (typeof AD_FORMATS)[number];

// Slots where a banner can render. Extend as placements are added to pages.
export const AD_PLACEMENTS = [
  'home-mid',
  'news-sidebar',
  'news-inline',
  'blog-sidebar',
  'blog-inline',
] as const;
export type AdPlacement = (typeof AD_PLACEMENTS)[number];

export interface AdInput {
  title: string;
  format: AdFormat;
  mediaUrl: string;
  targetUrl: string;
  placement: string;
  altText?: string | null;
  advertiser?: string | null;
  isActive?: boolean;
  startsAt?: string | null;
  endsAt?: string | null;
}

export async function listAds() {
  if (!dbAvailable || !db) return [];
  try {
    return await db.select().from(ads).orderBy(desc(ads.createdAt));
  } catch {
    // Table may not exist yet (migration not run) — degrade to empty.
    return [];
  }
}

export async function getAdById(id: number) {
  if (!dbAvailable || !db) return null;
  try {
    const rows = await db.select().from(ads).where(eq(ads.id, id)).limit(1);
    return rows[0] || null;
  } catch {
    return null;
  }
}

/** Active ad of a placement as stored in the public cache — dates as ISO strings (cache is JSON). */
interface CachedActiveAd {
  id: number;
  format: string;
  mediaUrl: string;
  targetUrl: string;
  altText: string | null;
  placement: string;
  startsAt: string | null;
  endsAt: string | null;
}

// TASK-0569: one cached list per placement (PUBLIC_CACHE_SECONDS, tag `public-ads`). Ad writes below expire the
// tag, so switching an ad off in dashboard/reklamlar removes it on the next request. The schedule
// window and the random pick run per request, outside the cache.
const cachedActiveAdsByPlacement = unstable_cache(
  async (placement: string): Promise<CachedActiveAd[]> => {
    if (!dbAvailable || !db) return [];
    const rows = await db
      .select({
        id: ads.id,
        format: ads.format,
        mediaUrl: ads.mediaUrl,
        targetUrl: ads.targetUrl,
        altText: ads.altText,
        placement: ads.placement,
        startsAt: ads.startsAt,
        endsAt: ads.endsAt,
      })
      .from(ads)
      .where(and(eq(ads.placement, placement), eq(ads.isActive, true)))
      .orderBy(ads.id);
    return rows.map((row) => ({
      ...row,
      startsAt: row.startsAt ? row.startsAt.toISOString() : null,
      endsAt: row.endsAt ? row.endsAt.toISOString() : null,
    }));
  },
  ['public-ads:placement'],
  { revalidate: PUBLIC_CACHE_SECONDS, tags: [PUBLIC_CACHE_TAGS.ads] }
);

// Public: active ads for a placement whose schedule window includes now, in random order.
// Must NEVER throw — a missing/empty ads table must not break a public page.
export async function getActiveAdsByPlacement(placement: string) {
  if (!(AD_PLACEMENTS as readonly string[]).includes(placement)) return [];
  let rows: CachedActiveAd[];
  try {
    rows = await cachedActiveAdsByPlacement(placement);
  } catch {
    // Table may not exist yet (migration not run) — degrade to empty.
    return [];
  }
  const now = Date.now();
  const live = rows.filter(
    (ad) =>
      (!ad.startsAt || new Date(ad.startsAt).getTime() <= now) &&
      (!ad.endsAt || new Date(ad.endsAt).getTime() >= now)
  );
  // Fisher–Yates: rotation per request, as before (was ORDER BY random()).
  for (let i = live.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [live[i], live[j]] = [live[j], live[i]];
  }
  return live.map(({ id, format, mediaUrl, targetUrl, altText, placement: slot }) => ({
    id,
    format,
    mediaUrl,
    targetUrl,
    altText,
    placement: slot,
  }));
}

function toDate(value?: string | null): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function createAd(input: AdInput) {
  if (!dbAvailable || !db) throw new Error('DB unavailable — cannot create ad');
  const [row] = await db
    .insert(ads)
    .values({
      title: input.title.trim(),
      format: input.format,
      mediaUrl: input.mediaUrl.trim(),
      targetUrl: input.targetUrl.trim(),
      placement: input.placement,
      altText: input.altText?.trim() || null,
      advertiser: input.advertiser?.trim() || null,
      isActive: input.isActive ?? false,
      startsAt: toDate(input.startsAt),
      endsAt: toDate(input.endsAt),
    })
    .returning({ id: ads.id });
  invalidatePublicCache(PUBLIC_CACHE_TAGS.ads);
  return row;
}

export async function updateAd(id: number, input: Partial<AdInput>) {
  if (!dbAvailable || !db) return { success: true, source: 'mock' as const };

  const setData: Record<string, unknown> = { updatedAt: new Date() };
  if (input.title !== undefined) setData.title = input.title.trim();
  if (input.format !== undefined) setData.format = input.format;
  if (input.mediaUrl !== undefined) setData.mediaUrl = input.mediaUrl.trim();
  if (input.targetUrl !== undefined) setData.targetUrl = input.targetUrl.trim();
  if (input.placement !== undefined) setData.placement = input.placement;
  if (input.altText !== undefined) setData.altText = input.altText?.trim() || null;
  if (input.advertiser !== undefined) setData.advertiser = input.advertiser?.trim() || null;
  if (input.isActive !== undefined) setData.isActive = input.isActive;
  if (input.startsAt !== undefined) setData.startsAt = toDate(input.startsAt);
  if (input.endsAt !== undefined) setData.endsAt = toDate(input.endsAt);

  await db.update(ads).set(setData).where(eq(ads.id, id));
  invalidatePublicCache(PUBLIC_CACHE_TAGS.ads);
  return { success: true, source: 'db' as const };
}

export async function deleteAd(id: number) {
  if (!dbAvailable || !db) return { success: true, source: 'mock' as const };
  await db.delete(ads).where(eq(ads.id, id));
  invalidatePublicCache(PUBLIC_CACHE_TAGS.ads);
  return { success: true, source: 'db' as const };
}

export async function incrementAdImpression(id: number) {
  if (!dbAvailable || !db) return;
  try {
    await db
      .update(ads)
      .set({ impressions: sql`${ads.impressions} + 1` })
      .where(eq(ads.id, id));
  } catch {
    // tracking is best-effort — never surface to the caller
  }
}

export async function incrementAdClick(id: number) {
  if (!dbAvailable || !db) return;
  try {
    await db
      .update(ads)
      .set({ clicks: sql`${ads.clicks} + 1` })
      .where(eq(ads.id, id));
  } catch {
    // tracking is best-effort
  }
}

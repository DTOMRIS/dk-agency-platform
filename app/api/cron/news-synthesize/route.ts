/**
 * @file app/api/cron/news-synthesize/route.ts
 * @purpose TASK-0571: news writing runs (DeepSeek draft → owner's Telegram ✅/❌) on the web server, called by the
 * Hostinger cron (scripts/cron/news-synthesize.mjs) at 09:00 / 13:00 / 18:00 Baku. Before this, the runs were a
 * GitHub schedule that started 7–9 hours late (the «18:00» run at 01:45 Baku) and lost a run most days
 * (01–05.12: one run a day, 0 on 01.12), so the owner got 7–15 drafts a day instead of 20–30.
 * One call works for at most CALL_BUDGET_MS and answers `more: true` when work is left; the cron script calls
 * again with the same slot. The slot key makes repeated calls share one run cap (SLOT_CAP) and the daily cap.
 * Auth: same CRON_SECRET bearer token as the other /api/cron routes.
 */

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { synthesizeFetchedNews } from '@/lib/news/synthesize';
import { bakuDay } from '@/lib/news/story-policy';

export const dynamic = 'force-dynamic';

/** Drafts per writing slot: three slots share the daily cap of 30 (pipeline-sql DAILY_SYNTHESIS_CAP). */
const SLOT_CAP = 10;
/**
 * Stop starting new AI attempts after this; one attempt is ≤ 2 DeepSeek calls (6–30 s). TASK-0572: the clustering
 * call alone takes ~40 s and an attempt can overrun the budget, so 90 s made the first live call (05.12 18:00)
 * last ~2.5 min and the cron got no usable answer; 50 s keeps a call well under the proxy timeout.
 */
const CALL_BUDGET_MS = 50_000;
const CALL_MAX_ATTEMPTS = 14;

export async function GET(request: NextRequest): Promise<NextResponse> {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!db) {
    return NextResponse.json({ ok: false, error: 'Database unavailable' }, { status: 503 });
  }
  const slot = request.nextUrl.searchParams.get('slot') ?? '';
  if (!/^\d{2}$/.test(slot)) {
    return NextResponse.json({ ok: false, error: 'slot (HH, Baku hour) required' }, { status: 400 });
  }

  const started = Date.now();
  const r = await synthesizeFetchedNews(SLOT_CAP, `hostinger:${bakuDay()}:${slot}`, {
    timeBudgetMs: CALL_BUDGET_MS,
    maxAttempts: CALL_MAX_ATTEMPTS,
  });
  const ok = r.errors.length === 0;
  return NextResponse.json(
    {
      ok,
      seconds: Math.round((Date.now() - started) / 100) / 10,
      synthesized: r.synthesized,
      unpublishable: r.unpublishable,
      skipped: r.skipped,
      mergedReports: r.mergedReports,
      more: r.more,
      errors: r.errors,
      warnings: r.warnings.slice(0, 10),
    },
    { status: ok ? 200 : 500 }
  );
}

/**
 * Weekly e-mail bulletin to newsletter subscribers.
 * TASK-0576 (owner 2026-12-06 «ekle»): scheduled on Hostinger (scripts/cron/weekly-digest.mjs, Monday 10:00
 * Baku); the week's top approved news are added next to new blog posts; an empty week sends nothing.
 * Body: lib/email/weekly-digest.ts. Auth: `Authorization: Bearer CRON_SECRET`.
 */
import { NextRequest, NextResponse } from 'next/server';
import { and, desc, eq, gte, isNotNull, sql } from 'drizzle-orm';
import { db } from '@/lib/db';
import { blogPosts, emailPreferences, newsArticles } from '@/lib/db/schema';
import { sendSmtpEmail } from '@/lib/email/smtp';
import { wrapEmail, BASE_URL } from '@/lib/email/templates';
import { buildWeeklyDigest } from '@/lib/email/weekly-digest';

const SUBJECT = 'DK Agency — Həftəlik bülleten';
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const NEWS_LIMIT = 5;
const POST_LIMIT = 3;

interface DigestResult {
  ok: boolean;
  sent: number;
  failed: number;
  posts: number;
  news: number;
  skipped?: 'empty-week' | 'no-subscribers';
}

export async function GET(request: NextRequest): Promise<NextResponse<DigestResult | { error: string }>> {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: 'Cron xidməti konfiqurasiya edilməyib.' }, { status: 503 });
  }
  if (request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'İcazəsiz.' }, { status: 401 });
  }
  if (!db) {
    return NextResponse.json({ error: 'Verilənlər bazası əlçatmazdır.' }, { status: 503 });
  }

  const since = new Date(Date.now() - WEEK_MS);
  const [posts, news] = await Promise.all([
    db
      .select({ slug: blogPosts.slug, title: blogPosts.title_az, summary: blogPosts.summary_az })
      .from(blogPosts)
      .where(and(eq(blogPosts.status, 'published'), gte(blogPosts.publishedAt, since)))
      .orderBy(desc(blogPosts.publishedAt))
      .limit(POST_LIMIT),
    db
      .select({ slug: newsArticles.slug, title: newsArticles.titleAz, summary: newsArticles.summaryAz })
      .from(newsArticles)
      .where(and(
        eq(newsArticles.status, 'approved'),
        isNotNull(newsArticles.slug),
        sql`trim(coalesce(${newsArticles.titleAz}, '')) <> ''`,
        gte(newsArticles.publishedAt, since),
      ))
      .orderBy(desc(sql`coalesce(${newsArticles.relevanceScore}, 0)`), desc(newsArticles.publishedAt))
      .limit(NEWS_LIMIT),
  ]);

  const newsItems = news.flatMap((n) => (n.slug && n.title ? [{ slug: n.slug, title: n.title, summary: n.summary }] : []));
  const postItems = posts.map((p) => ({ slug: p.slug, title: p.title, summary: p.summary }));
  const counts = { posts: postItems.length, news: newsItems.length };
  const digest = buildWeeklyDigest(newsItems, postItems);
  if (!digest.hasContent) {
    return NextResponse.json({ ok: true, sent: 0, failed: 0, ...counts, skipped: 'empty-week' });
  }

  const subscribers = await db
    .select({ email: emailPreferences.email, unsubscribeToken: emailPreferences.unsubscribeToken })
    .from(emailPreferences)
    .where(eq(emailPreferences.newsletterSubscribed, true));
  if (subscribers.length === 0) {
    return NextResponse.json({ ok: true, sent: 0, failed: 0, ...counts, skipped: 'no-subscribers' });
  }

  const results = await Promise.allSettled(
    subscribers.map((pref) => {
      const unsubscribeUrl = pref.unsubscribeToken != null
        ? `${BASE_URL}/api/email/unsubscribe?token=${pref.unsubscribeToken}&type=newsletter`
        : undefined;
      const html = wrapEmail(digest.html, { unsubscribeUrl, preheader: newsItems[0]?.title ?? postItems[0]?.title });
      return sendSmtpEmail(pref.email, SUBJECT, html, { unsubscribeUrl, listId: 'newsletter.dkagency.com.tr' });
    }),
  );
  const sent = results.filter((r) => r.status === 'fulfilled' && r.value.success).length;
  return NextResponse.json({ ok: true, sent, failed: results.length - sent, ...counts });
}

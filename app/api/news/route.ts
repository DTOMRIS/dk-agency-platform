// public-ok: approved news list (same data as /haberler)
import { normalizeNewsTopic } from '@/lib/news/topics';
import { NextRequest, NextResponse } from 'next/server';
import { getApprovedNewsArticles, type NewsCategoryKey } from '@/lib/repositories/newsRepository';
import { PUBLIC_API_CACHE_CONTROL } from '@/lib/cache/public-cache';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rawCategory = searchParams.get('category');
    const category: NewsCategoryKey = ['finance', 'operations', 'growth', 'market', 'technology'].includes(rawCategory ?? '') ? rawCategory as NewsCategoryKey : 'all';
    const locale = searchParams.get('locale') || 'az';
    const topic = normalizeNewsTopic(searchParams.get('topic'));
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '12'), 1), 50);
    const offset = Math.max(parseInt(searchParams.get('offset') || '0'), 0);

    const { items, total, source } = await getApprovedNewsArticles(
      { category: category === 'all' ? undefined : category, topic, limit, offset },
      locale,
    );

    return NextResponse.json(
      {
        success: true,
        source: `DK Agency News API (${source})`,
        timestamp: new Date().toISOString(),
        pagination: { total, limit, offset, hasMore: offset + limit < total },
        data: items,
      },
      // TASK-0569: anonymous public list — short CDN cache (error response below stays uncached).
      { headers: { ...corsHeaders, 'Cache-Control': PUBLIC_API_CACHE_CONTROL } },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: 'Xəbərlər yüklənərkən xəta baş verdi.' },
      { status: 500, headers: corsHeaders },
    );
  }
}

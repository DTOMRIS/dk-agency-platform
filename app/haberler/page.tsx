import Link from 'next/link';
import { getAlternates } from '@/lib/seo/alternates';
import { normalizeNewsTopic } from '@/lib/news/topics';
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

import AdSlot from '@/components/ads/AdSlot';
import MansetVitrin from '@/components/news/MansetVitrin';
import NewsArchive from '@/components/news/NewsArchive';
import n from '@/components/news/newsroom.module.css';
import {
  getApprovedNewsArticles,
  getMansetNewsArticles,
  getPublicNewsStats,
  getVitrinNewsArticles,
  type NewsCategoryKey,
  type PublicNewsArticle,
} from '@/lib/repositories/newsRepository';
import { normalizeLocale, withLocale } from '@/i18n/config';
import home from '@/components/home/v2/homeV2.module.css';
import { inter } from '@/components/home/v2/font';
import {
  BackLink,
  NewsCover,
  TelegramBand,
  formatInnerDate,
  stripMarkdown,
} from '@/components/inner/InnerParts';
import s from '@/components/inner/inner.module.css';

const PAGE_SIZE = 12;
const CATEGORIES: Array<Exclude<NewsCategoryKey, 'all'>> = [
  'finance',
  'operations',
  'growth',
  'market',
  'technology',
];
const SWATCH: Record<Exclude<NewsCategoryKey, 'all'>, string> = {
  finance: '#3B5BDB',
  operations: '#64748B',
  growth: '#16A34A',
  market: '#D4A017',
  technology: '#3B82F6',
};

/** TASK-0597: generateMetadata (was a static object) so /ru|en|tr/haberler get their own canonical + hreflang set. */
export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale(await getLocale());
  return {
    title: 'Sektor Nəbzi — HoReCa xəbərləri | DK Agency',
    description: 'Azərbaycandan və dünyadan seçilmiş HoReCa xəbərləri — qısa xülasə və mənbə ilə, hər gün yenilənir.',
    alternates: getAlternates(locale, '/haberler'),
  };
}

export default async function HaberlerPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string; topic?: string }>;
}) {
  const params = await searchParams;
  const locale = normalizeLocale(await getLocale());
  const t = await getTranslations({ locale, namespace: 'innerV2.news' });
  const tf = await getTranslations({ locale, namespace: 'franchiseNews' });
  const topic = normalizeNewsTopic(params.topic);
  const tc = await getTranslations({ locale, namespace: 'innerV2.common' });

  const category: NewsCategoryKey = (CATEGORIES as string[]).includes(params.category ?? '')
    ? (params.category as NewsCategoryKey)
    : 'all';
  const requestedPage = Number(params.page || '1');
  const page = Number.isFinite(requestedPage) ? Math.max(1, Math.floor(requestedPage)) : 1;
  const offset = (page - 1) * PAGE_SIZE;
  const firstAllPage = category === 'all' && topic === 'all' && page === 1;

  const [result, vitrin, manset, stats] = await Promise.all([
    getApprovedNewsArticles({ category, topic, limit: PAGE_SIZE, offset }, locale),
    firstAllPage ? getVitrinNewsArticles(1, locale) : Promise.resolve([] as PublicNewsArticle[]),
    firstAllPage ? getMansetNewsArticles(6, locale).catch(() => [] as PublicNewsArticle[]) : Promise.resolve([] as PublicNewsArticle[]),
    getPublicNewsStats().catch(() => null),
  ]);

  const lead: PublicNewsArticle | undefined = !firstAllPage || manset.length > 0 ? undefined : (vitrin[0] ?? result.items[0]);
  const shownInLead = new Set<number>([...manset.map((m) => m.id), ...(lead ? [lead.id] : [])]);
  const rail = firstAllPage ? result.items.filter((item) => !shownInLead.has(item.id)).slice(0, 4) : [];
  const railIds = new Set(rail.map((item) => item.id));
  const grid = result.items.filter((item) => !shownInLead.has(item.id) && !railIds.has(item.id));
  const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));

  const listHref = (cat: NewsCategoryKey, p = 1) => {
    const qs = new URLSearchParams();
    if (cat !== 'all') qs.set('category', cat);
    if (topic !== 'all') qs.set('topic', topic);
    if (p > 1) qs.set('page', String(p));
    const q = qs.toString();
    return withLocale(locale, `/haberler${q ? `?${q}` : ''}`);
  };
  const articleHref = (slug: string) => withLocale(locale, `/haberler/${slug}`);
  const catLabel = (cat: string) =>
    (CATEGORIES as string[]).includes(cat) ? t(`cats.${cat}`) : cat;
  const source = (item: Pick<PublicNewsArticle, 'sourceName'>) => item.sourceName || t('noSource');
  const date = (iso: string) => formatInnerDate(iso, locale, false);

  return (
    <div className={`${s.page} ${n.newsroom} ${inter.className}`}>
      <div className={home.wrap}>
        <div className={s.crumbs}>
          <BackLink href={withLocale(locale, '/')} label={tc('home')} />
        </div>
        <div className={n.header}>
          <div>
            <h1>{t('eyebrow')}</h1>
            <p className={s.lead}>{t('lead')}</p>
          </div>
          {stats ? (
            <div className={n.stats} role="group" aria-label={t('countersLabel')}>
              <div className={s.ctr}>
                <b>{stats.last7Days}</b>
                <span>{t('last7')}</span>
              </div>
              <div className={s.ctr}>
                <b>{stats.total}</b>
                <span>{t('total')}</span>
              </div>
              <div className={s.ctr}>
                <b>{stats.activeSources}</b>
                <span>{t('sources')}</span>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className={s.tabbar}>
        <div className={home.wrap}>
          <nav className={s.tabs} aria-label={t('catsLabel')}>
            {(['all', ...CATEGORIES] as NewsCategoryKey[]).map((cat) => (
              <Link
                key={cat}
                href={withLocale(locale, `/haberler${cat === 'all' ? '' : `?category=${cat}`}`)}
                className={s.pillB}
                aria-current={category === cat && topic === 'all' ? 'page' : undefined}
              >
                {cat !== 'all' ? (
                  <span className={s.sw} style={{ background: SWATCH[cat] }} aria-hidden="true" />
                ) : null}
                {t(`cats.${cat}`)}
              </Link>
            ))}
            <Link href={withLocale(locale, '/haberler?topic=franchise')} className={s.pillB} aria-current={topic === 'franchise' ? 'page' : undefined} data-testid="franchise-news-filter">{tf('filter')}</Link>
          </nav>
        </div>
      </div>

      <div className={home.wrap}>
        <div className={firstAllPage && rail.length > 0 ? s.nwTop : undefined}>
          <div className={`min-w-0 ${n.featured}`}>
            {manset.length > 0 ? (
              <MansetVitrin
                label={t('mansetLabel')}
                featuredLabel={t('featured')}
                prevLabel={t('mansetPrev')}
                nextLabel={t('mansetNext')}
                slideLabels={manset.map((_, i) => t('mansetSlide', { n: i + 1, total: manset.length }))}
                slides={manset.map((item, i) => ({
                  id: item.id,
                  href: articleHref(item.slug),
                  title: item.title,
                  summary: stripMarkdown(item.summary),
                  meta: `${source(item)} · ${date(item.publishedAt)}`,
                  cover: (
                    <NewsCover
                      category={item.category}
                      categoryLabel={catLabel(item.category)}
                      source={source(item)}
                      brand={t('brand')}
                      imageUrl={item.imageUrl}
                      alt={item.title}
                      priority={i === 0}
                      sizes="(max-width: 980px) 100vw, 640px"
                    />
                  ),
                }))}
              />
            ) : !lead && result.items.length === 0 ? (
              <div className={s.empty} style={{ marginTop: 26 }}>
                {category === 'all' ? t('empty') : t('emptyCat')}
              </div>
            ) : lead ? (
              <Link href={articleHref(lead.slug)} className={s.leadStory}>
                <NewsCover
                  category={lead.category}
                  categoryLabel={catLabel(lead.category)}
                  source={source(lead)}
                  brand={t('brand')}
                  imageUrl={lead.imageUrl}
                  alt={lead.title}
                  priority
                  sizes="(max-width: 980px) 100vw, 640px"
                />
                <div className={s.lsBody}>
                  <div className={s.metaRow}>
                    <span className={s.cat}>{t('featured')}</span>
                    <span>
                      {source(lead)} · {date(lead.publishedAt)}
                    </span>
                  </div>
                  <h2>{lead.title}</h2>
                  <p>{stripMarkdown(lead.summary)}</p>
                </div>
              </Link>
            ) : null}
          </div>
          {firstAllPage && rail.length > 0 ? (
            <aside className={n.latest} aria-label={t('feedEyebrow')}>
              <h2>{t('feedEyebrow')}</h2>
              {rail.map((item) => (
                <Link key={item.id} href={articleHref(item.slug)} className={n.latestItem}>
                  <span className={n.thumb}><NewsCover category={item.category} categoryLabel={catLabel(item.category)} source={source(item)} brand={t('brand')} imageUrl={item.imageUrl} alt="" compact sizes="96px" /></span>
                  <span><small>{catLabel(item.category)} · {date(item.publishedAt)}</small><strong>{item.title}</strong></span>
                </Link>
              ))}
            </aside>
          ) : null}
        </div>

        <AdSlot placement="news-inline" className={s.adInline} />

        <NewsArchive
          key={`${category}-${topic}-${page}`}
          initialItems={grid}
          excludedIds={[...shownInLead, ...railIds]}
          initialOffset={offset + PAGE_SIZE}
          total={result.total}
          category={category}
          topic={topic}
          locale={locale}
        />
        {totalPages > 1 ? (
          <nav className={n.pagination} aria-label={t('pagerLabel')}>
            {page > 1 ? <Link href={listHref(category, page - 1)} className={s.pillB}>← {page - 1}</Link> : null}
            <span>{page} / {totalPages}</span>
            {page < totalPages ? <Link href={listHref(category, page + 1)} className={s.pillB}>{page + 1} →</Link> : null}
          </nav>
        ) : null}

        <TelegramBand title={t('tgTitle')} body={t('tgBody')} cta={t('tgCta')} />
      </div>
    </div>
  );
}

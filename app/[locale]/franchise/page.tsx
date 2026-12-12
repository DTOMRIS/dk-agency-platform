import type { Metadata } from 'next';
import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';
import { whatsappHref } from '@/lib/contact-channels';
import BooksPromo from '@/components/books/BooksPromo';
import { getApprovedNewsArticles } from '@/lib/repositories/newsRepository';
import {
  ArrowRight,
  BookOpen,
} from 'lucide-react';

import { normalizeLocale, withLocale } from '@/i18n/config';
import { getAlternates } from '@/lib/seo/alternates';
import { getBlogPostsFromDb } from '@/lib/db/blog-repository';
import {
  breadcrumbNode,
  faqNode,
  jsonLdGraph,
  localeUrl,
  organizationNode,
} from '@/lib/seo/structured-data';
import { inter } from '@/components/home/v2/font';
import { formatInnerDate, stripMarkdown } from '@/components/inner/InnerParts';
import FranchiseSaasLanding from '@/components/franchise/FranchiseSaasLanding';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw ?? await getLocale());
  const t = await getTranslations({ locale, namespace: 'franchisePillar' });
  return {
    title: t('meta.title'),
    description: t('meta.description'),
    alternates: getAlternates(locale, '/franchise'),
  };
}

/** Başlıq/xülasədə franchise keçən yazılar — DB əlçatmazsa səhifə sınmamalıdır. */
async function getFranchisePosts(locale: string) {
  try {
    const { posts } = await getBlogPostsFromDb(
      { status: 'published', limit: 60, offset: 0 },
      locale
    );
    const needle = /franchise|françayz|francayz|franchayz|royalti/i;
    return posts
      .filter((post) =>
        needle.test([post.title, post.summary, post.focusKeyword, ...(post.tags ?? [])].join(' '))
      )
      .slice(0, 3);
  } catch {
    return [];
  }
}

export default async function FranchisePillarPage({
  params,
}: {
  params: Promise<{ locale?: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw ?? await getLocale());
  const t = await getTranslations({ locale, namespace: 'franchisePillar' });
  const ts = await getTranslations({ locale, namespace: 'franchiseSaas' });
  const tf = await getTranslations({ locale, namespace: 'franchiseNews' });
  const [posts, franchiseNews] = await Promise.all([
    getFranchisePosts(locale),
    getApprovedNewsArticles({ topic: 'franchise', limit: 3 }, locale).catch(() => ({ items: [] })),
  ]);

  const faqItems = [0, 1, 2, 3].map(i => ({
    question: ts(`faq.items.${i}.question`),
    answer: ts(`faq.items.${i}.answer`),
  }));
  const jsonLd = jsonLdGraph([
    organizationNode(),
    breadcrumbNode([
      { name: 'DK Agency', url: localeUrl(locale, '/') },
      { name: t('hero.title'), url: localeUrl(locale, '/franchise') },
    ]),
    faqNode(faqItems),
  ]);

  const resources = (
    <div key="franchise-resources" className="mx-auto w-[calc(100%_-_clamp(36px,10vw,152px))] max-w-[1240px] space-y-10 py-14" data-testid="franchise-resources">
      <BooksPromo bookKey="markaniCoxalt" featured />
      {posts.length > 0 && <section aria-labelledby="franchise-blog-title">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 id="franchise-blog-title" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900"><BookOpen size={22} aria-hidden="true" />{t('blog.title')}</h2>
          <Link href={withLocale(locale, '/blog')} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-slate-900">{t('blog.cta')}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{posts.map(post => <Link key={post.slug} href={withLocale(locale, `/blog/${post.slug}`)} className="min-w-0 rounded-xl border border-[#E4DCCD] bg-white p-4 text-slate-900 transition hover:border-slate-700">
          <h3 className="text-base font-bold leading-snug md:text-lg">{post.title}</h3>
          {post.summary && <p className="mt-2 hidden text-sm leading-relaxed text-slate-700 md:line-clamp-2">{post.summary}</p>}
        </Link>)}</div>
      </section>}
      <section aria-labelledby="franchise-news-title" data-testid="franchise-latest-news">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 id="franchise-news-title" className="text-2xl font-bold tracking-tight text-slate-900">{tf('title')}</h2>
          <Link href={withLocale(locale, '/haberler?topic=franchise')} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-slate-900">{tf('all')}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{franchiseNews.items.map(article => <Link key={article.id} href={withLocale(locale, `/haberler/${article.slug}`)} className="min-w-0 rounded-xl border border-[#E4DCCD] bg-white p-4 text-slate-900 transition hover:border-slate-700">
          <p className="text-xs text-slate-600">{formatInnerDate(article.publishedAt, locale, false)}{article.sourceName ? ` · ${article.sourceName}` : ''}</p>
          <h3 className="mt-3 text-base font-bold leading-snug md:text-lg">{article.title}</h3>
          <p className="mt-2 hidden text-sm leading-relaxed text-slate-700 md:line-clamp-2">{stripMarkdown(article.summary)}</p>
        </Link>)}</div>
        {franchiseNews.items.length === 0 && <p className="rounded-2xl border border-[#E4DCCD] bg-white p-6 text-sm text-slate-700">{tf('empty')}</p>}
      </section>
    </div>
  );

  return <div className={inter.className}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    <FranchiseSaasLanding locale={locale} contactHref={whatsappHref(ts('contactMessage'))} demoHref={whatsappHref(ts('operations.demoMessage'))} resources={resources} />
  </div>;
}

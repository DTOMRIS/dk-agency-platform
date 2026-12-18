/** TASK-0575: TQTA books on DK (component: components/books/BooksPage). TASK-0594: canonical/hreflang, OG cover,
 * JSON-LD (ItemList of Book + Offer, FAQPage, breadcrumb) for search and answer engines. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { isLocale, normalizeLocale } from '@/i18n/config';
import BooksPage from '@/components/books/BooksPage';
import { getAlternates } from '@/lib/seo/alternates';
import { SITE_URL, breadcrumbNode, faqNode, jsonLdGraph, localeUrl } from '@/lib/seo/structured-data';
import { BOOKS_PATH, booksItemListNode } from '@/lib/books/books-seo';
import { BOOKS_FAQ_KEYS, TQTA_BOOKS } from '@/lib/books/tqta-books';

interface PageProps {
  params: Promise<{ locale?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'booksPage' });
  const title = `${t('title')} | DK Agency`;
  const cover = TQTA_BOOKS[0];
  return {
    title,
    description: t('lead'),
    alternates: getAlternates(locale, BOOKS_PATH),
    openGraph: {
      title,
      description: t('lead'),
      url: localeUrl(locale, BOOKS_PATH),
      type: 'website',
      images: [{ url: `${SITE_URL}${cover.cover}`, alt: cover.title }],
    },
  };
}

export default async function KitablarPage({ params }: PageProps) {
  const { locale: raw } = await params;
  if (raw !== undefined && !isLocale(raw)) notFound(); // undefined = root mirror (az)
  const locale = normalizeLocale(raw);
  const t = await getTranslations({ locale, namespace: 'booksPage' });
  const jsonLd = jsonLdGraph([
    booksItemListNode(locale, t('title'), (book) => ({ sub: t(`items.${book.key}.sub`), audience: t(`items.${book.key}.for`) })),
    faqNode(BOOKS_FAQ_KEYS.map((n) => ({ question: t(`faq.q${n}`), answer: t(`faq.a${n}`) }))),
    breadcrumbNode([
      { name: 'DK Agency', url: localeUrl(locale, '/') },
      { name: t('title'), url: localeUrl(locale, BOOKS_PATH) },
    ]),
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <BooksPage />
    </>
  );
}

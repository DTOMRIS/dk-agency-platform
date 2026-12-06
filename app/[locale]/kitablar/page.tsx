/** TASK-0575: TQTA books on DK (component: components/books/BooksPage). */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { isLocale, normalizeLocale } from '@/i18n/config';
import BooksPage from '@/components/books/BooksPage';

interface PageProps {
  params: Promise<{ locale?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'booksPage' });
  return { title: `${t('title')} | DK Agency`, description: t('lead') };
}

export default async function KitablarPage({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== undefined && !isLocale(locale)) notFound(); // undefined = root mirror (az)
  return <BooksPage />;
}

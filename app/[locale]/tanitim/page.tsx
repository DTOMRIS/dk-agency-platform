import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { getAlternates } from '@/lib/seo/alternates';
import { normalizeLocale } from '@/i18n/config';
import TanitimStudio from '@/components/tanitim/TanitimStudio';

export async function generateMetadata(): Promise<Metadata> {
  const locale = normalizeLocale(await getLocale());
  const t = await getTranslations({ locale, namespace: 'tanitimPage' });
  return { title: t('meta.title'), description: t('meta.description'), alternates: getAlternates(locale, '/tanitim') };
}
export default function TanitimPage() { return <TanitimStudio />; }

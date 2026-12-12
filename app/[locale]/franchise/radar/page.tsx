import type { Metadata } from 'next';
import FranchiseToolShell from '@/components/franchise/FranchiseToolShell';
import { getLocale, getTranslations } from 'next-intl/server';
import { normalizeLocale } from '@/i18n/config';
import { getAlternates } from '@/lib/seo/alternates';
import FranchiseRadarCatalog from '@/components/franchise/FranchiseRadarCatalog';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw ?? (await getLocale()));
  const t = await getTranslations({ locale, namespace: 'franchiseRadar' });
  return {
    title: t('meta.title'),
    description: t('meta.description'),
    alternates: getAlternates(locale, '/franchise/radar'),
  };
}

export default function FranchiseRadarPage() {
  return (
    <FranchiseToolShell current="radar">
      <FranchiseRadarCatalog />
    </FranchiseToolShell>
  );
}

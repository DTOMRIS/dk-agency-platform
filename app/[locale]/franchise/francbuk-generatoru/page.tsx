import type { Metadata } from 'next';
import FranchiseToolShell from '@/components/franchise/FranchiseToolShell';
import { getLocale, getTranslations } from 'next-intl/server';
import FranchbookGenerator from '@/components/franchise/FranchbookGenerator';
import { normalizeLocale } from '@/i18n/config';
import { getAlternates } from '@/lib/seo/alternates';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw ?? (await getLocale()));
  const t = await getTranslations({ locale, namespace: 'franchiseV2.meta.franchbook' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: getAlternates(locale, '/franchise/francbuk-generatoru'),
  };
}

export default function FranchbookGeneratorPage() {
  return (
    <FranchiseToolShell current="franchbook">
      <FranchbookGenerator />
    </FranchiseToolShell>
  );
}

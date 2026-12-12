import type { Metadata } from 'next';
import FranchiseToolShell from '@/components/franchise/FranchiseToolShell';
import { getLocale, getTranslations } from 'next-intl/server';
import ReadinessQuiz from '@/components/franchise/ReadinessQuiz';
import { normalizeLocale } from '@/i18n/config';
import { getAlternates } from '@/lib/seo/alternates';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw ?? (await getLocale()));
  const t = await getTranslations({ locale, namespace: 'franchiseV2.meta.readiness' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: getAlternates(locale, '/franchise/hazirliq-testi'),
  };
}

export default async function ReadinessTestPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const startImmediately = query?.start === '1';
  return (
    <FranchiseToolShell current="readiness">
      <ReadinessQuiz startImmediately={startImmediately} />
    </FranchiseToolShell>
  );
}

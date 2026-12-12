import type { Metadata } from 'next';
import FranchiseToolShell from '@/components/franchise/FranchiseToolShell';
import s from '@/components/franchise/franchiseTools.module.css';
import { getLocale, getTranslations } from 'next-intl/server';
import RoiCalculator from '@/components/franchise/RoiCalculator';
import LeadForm from '@/components/franchise/LeadForm';
import { normalizeLocale } from '@/i18n/config';
import { getAlternates } from '@/lib/seo/alternates';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw ?? (await getLocale()));
  const t = await getTranslations({ locale, namespace: 'franchiseV2.meta.roi' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: getAlternates(locale, '/franchise/roi-kalkulyatoru'),
  };
}

export default async function RoiPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = normalizeLocale(await getLocale());
  const t = await getTranslations({ locale, namespace: 'franchiseRoi' });
  const query = await searchParams;
  const rawRoyalty = query?.royalty;
  const royalty =
    typeof rawRoyalty === 'string' && rawRoyalty.trim() !== '' ? Number(rawRoyalty) : NaN;
  const initialRoyalty =
    Number.isFinite(royalty) && royalty >= 0 && royalty <= 20 ? royalty : undefined;
  return (
    <FranchiseToolShell current="roi">
      <RoiCalculator initialRoyalty={initialRoyalty} />
      <LeadForm toolSource="roi_calc" />
      <p className={s.disclaimer}>{t('disclaimer')}</p>
    </FranchiseToolShell>
  );
}

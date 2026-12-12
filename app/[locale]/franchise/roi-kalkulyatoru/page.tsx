import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import RoiCalculator from '@/components/franchise/RoiCalculator';
import LeadForm from '@/components/franchise/LeadForm';
import home from '@/components/home/v2/homeV2.module.css';
import { inter } from '@/components/home/v2/font';
import { Crumbs, LiveStatus } from '@/components/inner/InnerParts';
import s from '@/components/inner/inner.module.css';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { getAlternates } from '@/lib/seo/alternates';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw ?? await getLocale());
  const t = await getTranslations({ locale, namespace: 'franchiseV2.meta.roi' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: getAlternates(locale, '/franchise/roi-kalkulyatoru'),
  };
}

/** TASK-0531: v2 frame (owner 10.10: «bu da eski model»). Back → /franchise, same header as the toolkit tools. */
export default async function RoiPage({ searchParams }: { searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const locale = normalizeLocale(await getLocale());
  const t = await getTranslations({ locale, namespace: 'franchiseRoi' });
  const tb = await getTranslations({ locale, namespace: 'pageBack' });
  const query = await searchParams;
  const rawRoyalty = query?.royalty;
  const royalty = typeof rawRoyalty === 'string' && rawRoyalty.trim() !== '' ? Number(rawRoyalty) : NaN;
  const initialRoyalty = Number.isFinite(royalty) && royalty >= 0 && royalty <= 20 ? royalty : undefined;
  return (
    <div className={`${s.page} ${inter.className}`}>
      <div className={home.wrap}>
        <Crumbs backHref={withLocale(locale, '/franchise')} backLabel={tb('franchise')} trail={`${tb('franchise')} / ${t('badge')}`} />
        <div className={s.tpHead}>
          <div style={{ minWidth: 0 }}>
            <div className={s.tpHeadMeta}>
              <span className={home.eyebrow}>
                <span className={home.dot} />
                {t('badge')}
              </span>
              <LiveStatus label={t('live')} />
            </div>
            <h1>{t('title')}</h1>
            <p className={s.lead}>{t('subtitle')}</p>
          </div>
        </div>
        <RoiCalculator initialRoyalty={initialRoyalty} />
        <div className="mt-8">
          <LeadForm toolSource="roi_calc" />
        </div>
        <p className="mt-6 text-center text-[12.5px] text-slate-500">{t('disclaimer')}</p>
      </div>
    </div>
  );
}

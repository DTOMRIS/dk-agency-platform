import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';

import SektorLanding from '@/components/sektor/SektorLanding';
import { getSektorConfig } from '@/lib/data/sektorConfigs';
import PageBack from '@/components/inner/PageBack';

// Only `slug` is read from params — the locale comes from `getLocale()` so this
// page works both at `/[locale]/sektor/[slug]` and via the locale-less root
// mirror `app/sektor/[slug]` (where `params` has no `locale`).
interface SektorPageParams {
  params: Promise<{ slug: string }>;
}

// TASK-0602: no generateStaticParams. It listed only `slug`, so /ru|en|tr/sektor/* were rendered on demand
// as static (ISR) pages; getLocale() reads the request (next-intl header) and that render failed with a 500
// on the live site, while the AZ mirror was prerendered at build. Like every other page, it renders per
// request now — four slugs, no database. Unknown slugs still go to notFound().

export async function generateMetadata({ params }: SektorPageParams): Promise<Metadata> {
  const { slug } = await params;
  const config = getSektorConfig(slug);
  if (!config) {
    return { title: 'Sektor tapılmadı | DK Agency' };
  }

  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: config.namespace });
  const title = t('pageTitle');

  return {
    title,
    description: config.metaDescription,
    openGraph: {
      title,
      description: config.metaDescription,
      type: 'website',
    },
  };
}

export default async function SektorSlugPage({ params }: SektorPageParams) {
  const { slug } = await params;
  const config = getSektorConfig(slug);
  if (!config) {
    notFound();
  }

  return (
    <>
      <PageBack to="sektor" band />
      <SektorLanding config={config} />
    </>
  );
}

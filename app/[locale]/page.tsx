/**
 * Homepage (server). The v2 body is the client component HomeV2; this wrapper exists so the
 * admin-managed «home-mid» ad (dashboard/reklamlar → AdSlot, a server component) can be rendered
 * between the news/market area and the ecosystem orbit. AdSlot returns null without an active ad.
 * @task TASK-0516
 */
import type { Metadata } from 'next';
import AdSlot from '@/components/ads/AdSlot';
import HomeV2 from '@/components/home/v2/HomeV2';
import styles from '@/components/home/v2/homeV2.module.css';
import { getAlternates } from '@/lib/seo/alternates';

/** TASK-0597: /ru, /en, /tr home — canonical + hreflang set (the locale layout only gives `canonical: './'`). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return { alternates: getAlternates((await params).locale, '/') };
}

export default function Home() {
  return <HomeV2 adSlot={<AdSlot placement="home-mid" wrapperClassName={styles.homeAd} />} />;
}

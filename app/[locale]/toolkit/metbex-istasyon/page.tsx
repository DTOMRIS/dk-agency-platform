import type { Metadata } from 'next';
// TASK-0459: əvvəl kök səhifəni import edirdi, kök isə bunu re-export edir → sonsuz dövrə, 500
import MetbexIstasyonPage from '@/components/marketinq-ocagi/metbex-istasyon/MetbexIstasyonPage';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'metbex-istasyon');
}

export default function LocalizedMetbexIstasyonPage() {
  return <MetbexIstasyonPage />;
}

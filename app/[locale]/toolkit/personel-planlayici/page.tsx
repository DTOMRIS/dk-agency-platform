import type { Metadata } from 'next';
// TASK-0459: əvvəl kök səhifəni import edirdi, kök isə bunu re-export edir → sonsuz dövrə, 500
import PersonelPlanlayiciPage from '@/components/marketinq-ocagi/personel-planlayici/PersonelPlanlayiciPage';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'personel-planlayici');
}

export default function LocalizedPersonelPlanlayiciPage() {
  return <PersonelPlanlayiciPage />;
}

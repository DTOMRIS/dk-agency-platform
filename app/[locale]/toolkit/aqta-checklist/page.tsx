import type { Metadata } from 'next';
import AqtaChecklistPage from '@/app/toolkit/aqta-checklist/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'aqta-checklist');
}

export default function LocalizedAqtaChecklistPage() {
  return <AqtaChecklistPage />;
}

import type { Metadata } from 'next';
import BasabasPage from '@/app/toolkit/basabas/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'basabas');
}

export default function LocalizedBasabasPage() {
  return <BasabasPage />;
}

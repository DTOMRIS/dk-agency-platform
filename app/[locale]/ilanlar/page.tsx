import { Suspense } from 'react';
import type { Metadata } from 'next';
import ListingsShowcasePage from '@/components/listings/ListingsShowcasePage';
import { indexMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return indexMetadata((await params).locale, '/ilanlar');
}

export default function LocalizedIlanlarPage() {
  return (
    <Suspense fallback={null}>
      <ListingsShowcasePage />
    </Suspense>
  );
}

import { Suspense } from 'react';
import type { Metadata } from 'next';
import ListingsShowcasePage from '@/components/listings/ListingsShowcasePage';
import { indexMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = indexMetadata('az', '/ilanlar');

export default function IlanlarPage() {
  return (
    <Suspense fallback={null}>
      <ListingsShowcasePage />
    </Suspense>
  );
}

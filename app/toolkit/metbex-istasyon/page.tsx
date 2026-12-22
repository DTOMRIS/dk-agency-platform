import type { Metadata } from 'next';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'metbex-istasyon');

export { default } from '@/app/[locale]/toolkit/metbex-istasyon/page';

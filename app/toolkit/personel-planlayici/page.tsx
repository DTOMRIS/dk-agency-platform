import type { Metadata } from 'next';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'personel-planlayici');

export { default } from '@/app/[locale]/toolkit/personel-planlayici/page';

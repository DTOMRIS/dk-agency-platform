import type { Metadata } from 'next';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'ota-hazirlig-testi');

export { default } from '@/app/[locale]/toolkit/ota-hazirlig-testi/page';

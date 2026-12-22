import type { Metadata } from 'next';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'otel-hazirlig-testi');

export { default } from '@/app/[locale]/toolkit/otel-hazirlig-testi/page';

import type { Metadata } from 'next';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'qonaq-evi-roi-kalkulyatoru');

export { default } from '@/app/[locale]/toolkit/qonaq-evi-roi-kalkulyatoru/page';

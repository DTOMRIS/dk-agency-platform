import type { Metadata } from 'next';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'whatsapp-template-paketi');

export { default } from '@/app/[locale]/toolkit/whatsapp-template-paketi/page';

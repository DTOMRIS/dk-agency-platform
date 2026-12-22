import type { Metadata } from 'next';
import { indexMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = indexMetadata('az', '/marketinq');

export { default } from '@/app/[locale]/marketinq/page';

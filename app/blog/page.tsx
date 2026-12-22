import type { Metadata } from 'next';
import { indexMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = indexMetadata('az', '/blog');

export { default } from '@/app/[locale]/blog/page';

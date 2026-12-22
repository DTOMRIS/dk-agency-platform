import type { Metadata } from 'next';
import { toolMetadata } from '@/lib/seo/page-meta';

export { default } from '@/app/toolkit/excel-sablonlar/page';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'excel-sablonlar');
}

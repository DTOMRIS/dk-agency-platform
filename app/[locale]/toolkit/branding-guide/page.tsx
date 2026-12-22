import type { Metadata } from 'next';
import BrandingGuidePage from '@/app/toolkit/branding-guide/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'branding-guide');
}

export default function LocalizedBrandingGuidePage() {
  return <BrandingGuidePage />;
}

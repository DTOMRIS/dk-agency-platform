import type { Metadata } from 'next';
import ToolkitPage from '@/app/toolkit/page';
import { indexMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return indexMetadata((await params).locale, '/toolkit');
}

export default function LocalizedToolkitPage() {
  return <ToolkitPage />;
}

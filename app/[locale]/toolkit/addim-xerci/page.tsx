import type { Metadata } from 'next';
import AddimXerciPage from '@/app/toolkit/addim-xerci/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'addim-xerci');
}

export default function LocalizedAddimXerciPage() {
  return <AddimXerciPage />;
}

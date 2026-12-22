import type { Metadata } from 'next';
import MenuMatrixPage from '@/app/toolkit/menu-matrix/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'menu-matrix');
}

export default function LocalizedMenuMatrixPage() {
  return <MenuMatrixPage />;
}

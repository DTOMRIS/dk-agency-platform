import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getAlternates } from '@/lib/seo/alternates';
import SegmentMessages from '@/components/i18n/SegmentMessages';

/** TASK-0597: /ru|en|tr/toolkit — canonical + hreflang set. The AZ root mirror has its own layout (app/toolkit/layout.tsx). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return { alternates: getAlternates((await params).locale, '/toolkit') };
}

export default function LocalizedToolkitLayout({ children }: { children: ReactNode }) {
  return <SegmentMessages segment="toolkit">{children}</SegmentMessages>; // TASK-0601
}

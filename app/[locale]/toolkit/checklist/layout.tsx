import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { toolMetadata } from '@/lib/seo/page-meta';

/** The page is a client component and cannot export metadata (TASK-0603). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'checklist');
}

export default function LocalizedChecklistLayout({ children }: { children: ReactNode }) {
  return children;
}

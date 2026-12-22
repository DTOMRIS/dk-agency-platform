import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { indexMetadata } from '@/lib/seo/page-meta';

/** The page is a client component and cannot export metadata (TASK-0603). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return indexMetadata((await params).locale, '/elaqe');
}

export default function LocalizedElaqeLayout({ children }: { children: ReactNode }) {
  return children;
}

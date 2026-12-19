import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getAlternates } from '@/lib/seo/alternates';

/** TASK-0597: /ru|en|tr/blog — canonical + hreflang set. The AZ root mirror has its own layout (app/blog/layout.tsx). */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return { alternates: getAlternates((await params).locale, '/blog') };
}

export default function LocalizedBlogLayout({ children }: { children: ReactNode }) {
  return children;
}

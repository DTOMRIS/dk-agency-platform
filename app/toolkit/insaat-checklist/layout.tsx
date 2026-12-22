import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { toolMetadata } from '@/lib/seo/page-meta';

/**
 * Bu route-un page.tsx-i 'use client'-dir və metadata ixrac edə bilmir.
 * Başlıq/təsvir prefiksiz AZ ünvanı üçün buradan verilir.
 */
export const metadata: Metadata = toolMetadata('az', 'insaat-checklist');

export default function ToolkitInsaatChecklistLayout({ children }: { children: ReactNode }) {
  return children;
}

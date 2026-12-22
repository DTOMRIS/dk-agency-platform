import type { ReactNode } from 'react';
import SegmentMessages from '@/components/i18n/SegmentMessages';

/** No `alternates` here: Next.js would hand this section's canonical to every tool page below it (TASK-0603). */
export default function LocalizedToolkitLayout({ children }: { children: ReactNode }) {
  return <SegmentMessages segment="toolkit">{children}</SegmentMessages>; // TASK-0601
}

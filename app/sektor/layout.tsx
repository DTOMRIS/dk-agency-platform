import type { ReactNode } from 'react';
import SegmentMessages from '@/components/i18n/SegmentMessages';

/** TASK-0601: adds the «sektor» translation namespaces (lib/i18n/client-messages) for this segment only. */
export default function SektorMessagesLayout({ children }: { children: ReactNode }) {
  return <SegmentMessages segment="sektor">{children}</SegmentMessages>;
}

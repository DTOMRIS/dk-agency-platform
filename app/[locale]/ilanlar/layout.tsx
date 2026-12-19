import type { ReactNode } from 'react';
import SegmentMessages from '@/components/i18n/SegmentMessages';

/** TASK-0601: adds the «ilanlar» translation namespaces (lib/i18n/client-messages) for this segment only. */
export default function IlanlarMessagesLayout({ children }: { children: ReactNode }) {
  return <SegmentMessages segment="ilanlar">{children}</SegmentMessages>;
}

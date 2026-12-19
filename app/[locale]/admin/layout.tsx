import type { ReactNode } from 'react';
import SegmentMessages from '@/components/i18n/SegmentMessages';

/** TASK-0601: adds the «admin» translation namespaces (lib/i18n/client-messages) for this segment only. */
export default function AdminMessagesLayout({ children }: { children: ReactNode }) {
  return <SegmentMessages segment="admin">{children}</SegmentMessages>;
}

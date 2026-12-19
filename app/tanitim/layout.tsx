import type { ReactNode } from 'react';
import SegmentMessages from '@/components/i18n/SegmentMessages';

/** TASK-0601: adds the «tanitim» translation namespaces (lib/i18n/client-messages) for this segment only. */
export default function TanitimMessagesLayout({ children }: { children: ReactNode }) {
  return <SegmentMessages segment="tanitim">{children}</SegmentMessages>;
}

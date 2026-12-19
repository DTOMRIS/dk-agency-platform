/**
 * @file components/i18n/SegmentMessages.tsx
 * @purpose TASK-0601: adds a route segment's translation namespaces (lib/i18n/client-messages) on top of the
 *          global ones the root layout sends. Server component — only the segment's own JSON is serialized.
 */
import type { ReactNode } from 'react';
import { getMessages } from 'next-intl/server';
import { segmentClientMessages, type MessageSegment } from '@/lib/i18n/client-messages';
import MergeMessages from './MergeMessages';

export default async function SegmentMessages({ segment, children }: { segment: MessageSegment; children: ReactNode }) {
  const messages = (await getMessages()) as Record<string, unknown>;
  return <MergeMessages extra={segmentClientMessages(messages, segment)}>{children}</MergeMessages>;
}

'use client';

/**
 * @file components/i18n/MergeMessages.tsx
 * @purpose TASK-0601: a nested provider replaces the parent's messages (use-intl IntlProvider), so this merges
 *          the parent's global messages with the segment's extra namespaces on the client.
 */
import { useMemo, type ReactNode } from 'react';
import { NextIntlClientProvider, useLocale, useMessages } from 'next-intl';

type Messages = Record<string, unknown>;

export default function MergeMessages({ extra, children }: { extra: Messages; children: ReactNode }) {
  const locale = useLocale();
  const parent = useMessages() as unknown as Messages;
  const messages = useMemo(() => ({ ...parent, ...extra }), [parent, extra]);
  return (
    <NextIntlClientProvider locale={locale} messages={messages as Parameters<typeof NextIntlClientProvider>[0]['messages']}>
      {children}
    </NextIntlClientProvider>
  );
}

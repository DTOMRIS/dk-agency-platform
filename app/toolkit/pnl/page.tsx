import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import PnlPage from '@/app/[locale]/toolkit/pnl/page';
import azMessages from '@/messages/az.json';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'pnl');

export default function PublicPnlPage() {
  return (
    <NextIntlClientProvider locale="az" messages={azMessages}>
      <PnlPage />
    </NextIntlClientProvider>
  );
}

import type { Metadata } from 'next';
import PnlPage from '../pnl/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'pnl-simulator');
}

export default function LocalePnlSimulatorPage() {
  return <PnlPage />;
}

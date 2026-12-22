import type { Metadata } from 'next';
import HotelReadinessQuiz from '@/components/toolkit/HotelReadinessQuiz';
import ToolPageShell from '@/components/toolkit/ToolPageShell';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'otel-hazirlig-testi');
}

export default function HotelReadinessTestPage() {
  return (
    <ToolPageShell slug="otel-hazirlig-testi" maxWidth={768}>
      <HotelReadinessQuiz />
    </ToolPageShell>
  );
}

import type { Metadata } from 'next';
import OtaReadinessQuiz from '@/components/toolkit/OtaReadinessQuiz';
import ToolPageShell from '@/components/toolkit/ToolPageShell';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'ota-hazirlig-testi');
}

export default function OtaReadinessPage() {
  return (
    <ToolPageShell slug="ota-hazirlig-testi" maxWidth={768}>
      <OtaReadinessQuiz />
    </ToolPageShell>
  );
}

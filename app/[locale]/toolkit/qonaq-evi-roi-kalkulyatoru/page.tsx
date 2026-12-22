import type { Metadata } from 'next';
import GuesthouseRoiCalculator from '@/components/toolkit/GuesthouseRoiCalculator';
import ToolPageShell from '@/components/toolkit/ToolPageShell';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'qonaq-evi-roi-kalkulyatoru');
}

export default function GuesthouseRoiPage() {
  return (
    <ToolPageShell slug="qonaq-evi-roi-kalkulyatoru" showHeader maxWidth={1200}>
      <GuesthouseRoiCalculator />
    </ToolPageShell>
  );
}

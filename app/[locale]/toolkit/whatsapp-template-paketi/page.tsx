import type { Metadata } from 'next';
import WhatsappTemplatesPanel from '@/components/toolkit/WhatsappTemplatesPanel';
import ToolPageShell from '@/components/toolkit/ToolPageShell';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'whatsapp-template-paketi');
}

export default function WhatsappTemplatesPage() {
  return (
    <ToolPageShell slug="whatsapp-template-paketi" maxWidth={768}>
      <WhatsappTemplatesPanel />
    </ToolPageShell>
  );
}

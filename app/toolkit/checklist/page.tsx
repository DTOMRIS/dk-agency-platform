import type { Metadata } from 'next';
import ChecklistPage from '@/app/[locale]/toolkit/checklist/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'checklist');

export default function PublicChecklistPage() {
  return <ChecklistPage />;
}

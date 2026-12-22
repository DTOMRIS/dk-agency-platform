/**
 * /toolkit — tool directory (v2 design, TASK-0514). Metadata: lib/seo/page-meta.ts;
 * app/[locale]/toolkit/page.tsx re-renders this page for /ru, /en, /tr.
 */
import type { Metadata } from 'next';
import ToolkitDirectory from '@/components/toolkit/ToolkitDirectory';
import { indexMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = indexMetadata('az', '/toolkit');

export default function ToolkitPage() {
  return <ToolkitDirectory />;
}

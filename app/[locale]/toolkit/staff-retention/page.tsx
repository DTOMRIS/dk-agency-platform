import type { Metadata } from 'next';
import StaffRetentionPage from '@/app/toolkit/staff-retention/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'staff-retention');
}

export default function LocalizedStaffRetentionPage() {
  return <StaffRetentionPage />;
}

import type { Metadata } from 'next';
import DeliveryCalcPage from '@/app/toolkit/delivery-calc/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return toolMetadata((await params).locale, 'delivery-calc');
}

export default function LocalizedDeliveryCalcPage() {
  return <DeliveryCalcPage />;
}

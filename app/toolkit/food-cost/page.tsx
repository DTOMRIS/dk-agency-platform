import type { Metadata } from 'next';
import FoodCostPage from '@/app/[locale]/toolkit/food-cost/page';
import { toolMetadata } from '@/lib/seo/page-meta';

export const metadata: Metadata = toolMetadata('az', 'food-cost');

export default function PublicFoodCostPage() {
  return <FoodCostPage />;
}

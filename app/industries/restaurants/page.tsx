import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/restaurants', {
    title: 'Restaurant Marketing for Reservations and Direct Online Orders | Amplipath',
    description:
      'Restaurant and food service marketing turning local searches into visits, table bookings and direct orders across single and multi-location venues.',
    canonicalUrl: '/industries/restaurants',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="restaurant"
      routePath="/industries/restaurants"
      breadcrumbName="Restaurants & Food Service"
    />
  );
}

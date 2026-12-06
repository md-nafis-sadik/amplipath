import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/home-services', {
    title: 'Roofing Marketing for Local Leads and Booked Estimates | Amplipath',
    description:
      'Roofing marketing helping contractors reach homeowners and commercial property managers with service-area pages, local search, ads and estimate follow-up.',
    canonicalUrl: '/industries/home-services',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="roofing"
      routePath="/industries/home-services"
      breadcrumbName="Roofing Contractors"
    />
  );
}

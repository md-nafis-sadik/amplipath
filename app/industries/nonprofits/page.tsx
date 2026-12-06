import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/nonprofits', {
    title: 'Nonprofit Marketing for Donor Acquisition and Recurring Giving | Amplipath',
    description:
      'Digital fundraising and nonprofit marketing — donation pages, donor email journeys, Google Ad Grants and separate volunteer signup paths.',
    canonicalUrl: '/industries/nonprofits',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="nonprofit"
      routePath="/industries/nonprofits"
      breadcrumbName="Nonprofits & Charities"
    />
  );
}

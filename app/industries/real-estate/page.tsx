import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/real-estate', {
    title: 'Real Estate Marketing for Buyer and Seller Leads | Amplipath',
    description:
      'Property websites and local campaigns connecting buyer viewing requests, seller valuations and developer enquiries to the right agent.',
    canonicalUrl: '/industries/real-estate',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="realestate"
      routePath="/industries/real-estate"
      breadcrumbName="Real Estate"
    />
  );
}

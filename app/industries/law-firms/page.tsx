import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/law-firms', {
    title: 'Law Firm Marketing for Qualified Consultations | Amplipath',
    description:
      'Law firm marketing that builds practice area pages, manages local search and Google Ads, and connects calls and forms to your intake process.',
    canonicalUrl: '/industries/law-firms',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="law"
      routePath="/industries/law-firms"
      breadcrumbName="Law Firms"
    />
  );
}

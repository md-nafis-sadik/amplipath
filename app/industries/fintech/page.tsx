import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/fintech', {
    title: 'Fintech Marketing for Customer Acquisition and Qualified Applications | Amplipath',
    description:
      'Financial services and fintech marketing connecting search content, compliance-reviewed messaging, landing pages and application tracking.',
    canonicalUrl: '/industries/fintech',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="fintech"
      routePath="/industries/fintech"
      breadcrumbName="Financial Services & Fintech"
    />
  );
}

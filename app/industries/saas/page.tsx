import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/saas', {
    title: 'SaaS Marketing for Qualified Demos and Trial-to-Paid Growth | Amplipath',
    description:
      'B2B SaaS and tech startup marketing connecting search acquisition, landing pages, demo booking, onboarding and revenue reporting.',
    canonicalUrl: '/industries/saas',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="saas"
      routePath="/industries/saas"
      breadcrumbName="SaaS & Tech Startups"
    />
  );
}

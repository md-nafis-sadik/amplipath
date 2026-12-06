import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/healthcare', {
    title: 'Healthcare Marketing for Clinics and Medical Practices | Amplipath',
    description:
      'Healthcare marketing connecting local search, service and provider pages and appointment booking with privacy-aware measurement.',
    canonicalUrl: '/industries/healthcare',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="healthcare"
      routePath="/industries/healthcare"
      breadcrumbName="Healthcare & Wellness"
    />
  );
}

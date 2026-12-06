import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/gaming', {
    title: 'App and Game Marketing for Installs, Downloads and Retention | Amplipath',
    description:
      'Steam wishlist campaigns, App Store Optimization and mobile user acquisition built around post-install retention and store-specific reporting.',
    canonicalUrl: '/industries/gaming',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="game"
      routePath="/industries/gaming"
      breadcrumbName="Mobile Apps & Games"
    />
  );
}

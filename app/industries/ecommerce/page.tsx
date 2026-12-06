import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/ecommerce', {
    title: 'Ecommerce Marketing Agency — Shopify, WooCommerce and Amazon | Amplipath',
    description:
      'Ecommerce marketing for Shopify, WooCommerce and Amazon — combining product feeds, ecommerce SEO, Google Shopping, paid social, checkout and repeat-purchase email.',
    canonicalUrl: '/industries/ecommerce',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="ecommerce"
      routePath="/industries/ecommerce"
      breadcrumbName="Ecommerce"
    />
  );
}

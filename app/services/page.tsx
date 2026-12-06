import type { Metadata } from 'next';
import ServicesClient from '@/components/ServicesClient';
import { SERVICES_DIRECTORY_FAQS } from '@/data/pageFaqs';
import JsonLd from '@/components/JsonLd';
import { getPageMetadata } from '@/lib/seo';
import { buildBreadcrumbSchema, buildFaqPageSchema } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/services', {
    title: 'Digital Marketing, Technology and AI Services | Amplipath',
    description:
      'Explore Amplipath’s 70+ services across search, AI search (GEO/AEO), paid media, content, web development, mobile apps, AI automation and African markets.',
    ogImage: '/images/services-og.jpg',
  });
}

export default function ServicesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);
  const faqSchema = buildFaqPageSchema(SERVICES_DIRECTORY_FAQS);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <ServicesClient />
    </>
  );
}

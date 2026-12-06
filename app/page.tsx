import type { Metadata } from 'next';
import { getPageMetadata } from '@/lib/seo';
import HomePageClient from '@/components/HomePageClient';
import { STATIC_HOMEPAGE_FAQS } from '@/data/pageFaqs';
import JsonLd from '@/components/JsonLd';
import { dedupeFaqs, getLivePageFaqs } from '@/lib/faqs';
import { buildFaqPageSchema, buildOrganizationSchema } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/', {
    title: 'Amplipath | Digital Marketing, Web Development & AI Agency',
    description:
      'Amplipath helps businesses attract customers through SEO, AI search visibility and paid advertising, and builds the websites, mobile apps and CRM workflows behind them.',
  });
}

export default async function HomePage() {
  const faqs = dedupeFaqs(await getLivePageFaqs('/', STATIC_HOMEPAGE_FAQS));
  const orgSchema = buildOrganizationSchema();
  const faqSchema = buildFaqPageSchema(faqs);

  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={faqSchema} />
      <HomePageClient initialFaqs={faqs} />
    </>
  );
}

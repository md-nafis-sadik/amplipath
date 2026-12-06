import React from 'react';
import AiClient from '@/components/AiClient';
import { STATIC_AI_FAQS } from '@/data/pageFaqs';
import JsonLd from '@/components/JsonLd';
import { dedupeFaqs, getLivePageFaqs } from '@/lib/faqs';
import { buildBreadcrumbSchema, buildFaqPageSchema } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export default async function AiPage() {
  const faqs = dedupeFaqs(await getLivePageFaqs('/ai', STATIC_AI_FAQS));
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'AI & Technology', path: '/ai' },
  ]);
  const faqSchema = buildFaqPageSchema(faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <AiClient initialFaqs={faqs} />
    </>
  );
}

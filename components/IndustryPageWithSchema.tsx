import React from 'react';
import { INDUSTRIES_DATA } from '@/data/industriesData';
import IndustryPageTemplate from '@/components/IndustryPageTemplate';
import JsonLd from '@/components/JsonLd';
import { dedupeFaqs } from '@/lib/faqs';
import { buildBreadcrumbSchema, buildFaqPageSchema } from '@/lib/schema';

interface Props {
  industryKey: string;
  routePath: string;
  breadcrumbName: string;
}

export default function IndustryPageWithSchema({ industryKey, routePath, breadcrumbName }: Props) {
  const raw = INDUSTRIES_DATA[industryKey] || Object.values(INDUSTRIES_DATA)[0];
  const faqs = dedupeFaqs(raw.faqs || []);
  const data = { ...raw, faqs };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
    { name: breadcrumbName, path: routePath },
  ]);
  const faqSchema = buildFaqPageSchema(faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <IndustryPageTemplate data={data} industryKey={industryKey} />
    </>
  );
}

import React from 'react';
import { SERVICES_DATA, ServiceDetail } from '@/data/servicesData';
import { getParentCategory } from '@/data/parentCategories';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import JsonLd from '@/components/JsonLd';
import { dedupeFaqs, getLivePageFaqs } from '@/lib/faqs';
import { buildBreadcrumbSchema, buildFaqPageSchema, buildServiceSchema } from '@/lib/schema';

interface Props {
  serviceId: string;
  baseServiceKey: string;
  canonicalPath: string;
  eye: string;
  shortTitle: string;
  h1Override?: string;
  subOverride?: string;
  metaDescription: string;
  statsOverride?: Array<{ n: string; l: string }>;
}

export default async function ServiceCategoryPageWithSchema({
  serviceId,
  baseServiceKey,
  canonicalPath,
  eye,
  shortTitle,
  h1Override,
  subOverride,
  metaDescription,
  statsOverride,
}: Props) {
  const baseData = SERVICES_DATA[baseServiceKey] || Object.values(SERVICES_DATA)[0];
  const parentCat = getParentCategory(serviceId);
  const liveFaqs = dedupeFaqs(await getLivePageFaqs(canonicalPath, baseData.faqs || []));

  const data: ServiceDetail = {
    ...baseData,
    eye,
    shortTitle,
    h1: h1Override || parentCat?.h1 || baseData.h1,
    sub: subOverride || parentCat?.sub || baseData.sub,
    stats: statsOverride || baseData.stats,
    faqs: liveFaqs,
  };

  const serviceSchema = buildServiceSchema({
    name: shortTitle,
    description: metaDescription,
    path: canonicalPath,
    serviceType: shortTitle,
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: shortTitle, path: canonicalPath },
  ]);

  const faqSchema = buildFaqPageSchema(liveFaqs);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <ServicePageTemplate data={data} serviceId={serviceId} parentCategory={parentCat || undefined} />
    </>
  );
}

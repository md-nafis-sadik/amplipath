import React from 'react';
import { newServicesData } from '@/data/newServicesData';
import NewServicePageTemplate from '@/components/NewServicePageTemplate';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildFaqPageSchema, buildServiceSchema } from '@/lib/schema';
import { getParentCategoryForChild } from '@/data/parentCategories';

export default function NewServicePageWithSchema({ slug }: { slug: string }) {
  const service = newServicesData.find((s) => s.slug === slug)!;
  const path = `/services/${service.slug}`;
  const parentCat = getParentCategoryForChild(service.slug);

  const serviceSchema = buildServiceSchema({
    name: service.shortTitle,
    description: service.metaDescription,
    path,
    serviceType: service.shortTitle,
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    ...(parentCat ? [{ name: parentCat.categoryName, path: `/services/${parentCat.id}` }] : []),
    { name: service.shortTitle, path },
  ]);

  const faqSchema = buildFaqPageSchema(service.faqs.map(([q, a]) => ({ q, a })));

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <NewServicePageTemplate service={service} />
    </>
  );
}

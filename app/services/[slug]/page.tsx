import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICES_DATA, ServiceDetail } from '@/data/servicesData';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import JsonLd from '@/components/JsonLd';
import prisma from '@/lib/prisma';
import { dedupeFaqs, getLivePageFaqs } from '@/lib/faqs';
import { getParentCategoryForChild } from '@/data/parentCategories';
import { buildBreadcrumbSchema, buildFaqPageSchema, buildServiceSchema } from '@/lib/schema';

const CATEGORY_ALIAS_MAP: Record<string, string> = {
  'search-geo-aeo': 'seo',
  'search-seo': 'seo',
  'ai-marketing': 'aiprompt',
  'social-paid-ads': 'fbads',
  'paid-ads': 'fbads',
  'content-strategy': 'content',
  'niche-growth': 'game',
  'niche-services': 'game',
  'analytics-strategy': 'analytics',
  'web-tech': 'webdev',
  'web-development': 'webdev',
  'ai-development': 'aidev',
};

// Helper to normalize slugs to match SERVICES_DATA keys
function resolveServiceData(slug: string): { data: ServiceDetail; serviceId: string } | null {
  if (!slug) return null;
  const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();

  // 0. Explicit category alias match
  if (CATEGORY_ALIAS_MAP[decodedSlug] && SERVICES_DATA[CATEGORY_ALIAS_MAP[decodedSlug]]) {
    const key = CATEGORY_ALIAS_MAP[decodedSlug];
    return { data: SERVICES_DATA[key], serviceId: key };
  }

  // 1. Direct match (e.g. "seo", "mobileapp", "crm", "aiconsult", "crowdfund", "affiliate", "guestpost")
  if (SERVICES_DATA[decodedSlug]) {
    return { data: SERVICES_DATA[decodedSlug], serviceId: decodedSlug };
  }

  // 2. Normalize: remove dashes and underscores
  const cleanSlug = decodedSlug.replace(/[-_\s]/g, '');
  for (const [key, val] of Object.entries(SERVICES_DATA)) {
    const cleanKey = key.toLowerCase().replace(/[-_\s]/g, '');
    if (cleanKey === cleanSlug) {
      return { data: val, serviceId: key };
    }
  }

  // 3. Match against shortTitle or eye
  for (const [key, val] of Object.entries(SERVICES_DATA)) {
    const eyeClean = (val.eye || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const shortClean = (val.shortTitle || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if ((eyeClean && eyeClean === cleanSlug) || (shortClean && shortClean === cleanSlug)) {
      return { data: val, serviceId: key };
    }
  }

  // 4. Substring / partial match
  for (const [key, val] of Object.entries(SERVICES_DATA)) {
    const eyeClean = (val.eye || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (eyeClean && (eyeClean.includes(cleanSlug) || cleanSlug.includes(eyeClean))) {
      return { data: val, serviceId: key };
    }
  }

  return null;
}

export function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const resolved = resolveServiceData(params.slug);
  if (!resolved) {
    return {
      title: 'Service | AMPLIPATH',
    };
  }

  const { data } = resolved;
  const canonicalUrl = `/services/${params.slug}`;

  // Query live SEO configuration from MySQL with static fallback
  let dbSeo: any = null;
  try {
    dbSeo = await prisma.pageSeo.findUnique({
      where: { pagePath: canonicalUrl },
    });
  } catch (err) {
    // DB offline fallback
  }

  const pageTitle = dbSeo?.seoTitle || data.metaTitle || `${data.shortTitle || data.eye} | AMPLIPATH`;
  const pageDesc =
    dbSeo?.metaDescription ||
    data.metaDescription ||
    data.sub ||
    'Measurable growth delivered through specialized digital marketing and technology solutions from AMPLIPATH.';
  const ogImg = dbSeo?.ogImage || '/images/services-og.jpg';
  const noIndex = dbSeo?.noIndex || false;

  return {
    title: pageTitle,
    description: pageDesc,
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    alternates: {
      canonical: dbSeo?.canonicalUrl || canonicalUrl,
    },
    openGraph: {
      title: dbSeo?.ogTitle || pageTitle,
      description: dbSeo?.ogDescription || pageDesc,
      url: canonicalUrl,
      type: 'website',
      siteName: 'AMPLIPATH',
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: dbSeo?.ogTitle || pageTitle,
      description: dbSeo?.ogDescription || pageDesc,
      images: [ogImg],
    },
  };
}

export default async function ServiceDynamicPage({ params }: { params: { slug: string } }) {
  const resolved = resolveServiceData(params.slug);
  if (!resolved) {
    notFound();
  }

  const canonicalUrl = `/services/${params.slug}`;
  const liveFaqs = dedupeFaqs(await getLivePageFaqs(canonicalUrl, resolved.data.faqs));
  const parentCat = getParentCategoryForChild(resolved.serviceId);

  const serviceData = {
    ...resolved.data,
    faqs: liveFaqs,
  };

  const serviceTitle = serviceData.shortTitle || serviceData.eye || serviceData.h1;
  const serviceDesc =
    serviceData.metaDescription ||
    serviceData.sub ||
    'Measurable growth delivered through specialized digital marketing and technology solutions from AMPLIPATH.';

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    ...(parentCat ? [{ name: parentCat.categoryName, path: `/services/${parentCat.id}` }] : []),
    { name: serviceTitle, path: canonicalUrl },
  ];

  const serviceSchema = buildServiceSchema({
    name: serviceTitle,
    description: serviceDesc,
    path: canonicalUrl,
    serviceType: serviceTitle,
  });
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);
  const faqSchema = buildFaqPageSchema(liveFaqs);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <ServicePageTemplate data={serviceData} serviceId={resolved.serviceId} />
    </>
  );
}

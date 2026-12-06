import type { FaqEntry } from '@/lib/faqs';

export const SITE_URL = 'https://amplipath.com';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const SOCIAL_LINKS = [
  'https://facebook.com/amplipath',
  'https://instagram.com/amplipath',
  'https://x.com/amplipaths',
  'https://linkedin.com/company/amplipath',
  'https://www.pinterest.com/Amplipaths',
  'https://youtube.com/@amplipath',
];

/**
 * Builds the site-wide Organization JSON-LD entity for Amplipath.
 */
export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'Amplipath',
    legalName: 'AMPLIPATH, LLC',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logo-horizontal.jpg`,
    },
    founder: {
      '@type': 'Person',
      name: 'Adebayo Ogungbemile',
      url: 'https://www.linkedin.com/in/adebayo-ogungbemile/',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '7 Igele Maroko St, Opp Ayadi Junction',
      addressLocality: 'Ondo',
      addressRegion: 'Ondo State',
      addressCountry: 'NG',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@amplipath.com',
      contactType: 'customer support',
    },
    sameAs: SOCIAL_LINKS,
  };
}

/**
 * Builds a FAQPage JSON-LD object directly from the rendered FAQ entries.
 */
export function buildFaqPageSchema(faqs: FaqEntry[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

/**
 * Builds a BreadcrumbList JSON-LD object.
 */
export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

/**
 * Builds a Service JSON-LD object referencing the Amplipath Organization @id.
 */
export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}) {
  const url = params.path.startsWith('http') ? params.path : `${SITE_URL}${params.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url,
    serviceType: params.serviceType || params.name,
    areaServed: 'Worldwide',
    provider: {
      '@id': ORGANIZATION_ID,
      '@type': 'Organization',
      name: 'Amplipath',
      url: SITE_URL,
    },
  };
}

import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Search, GEO and AEO Services | AMPLIPATH',
  description: 'Search Engine Optimization, GEO and AI search optimization services from AMPLIPATH.',
  alternates: {
    canonical: '/services/search-seo',
  },
  openGraph: {
    title: 'Search, GEO and AEO Services | AMPLIPATH',
    description: 'Search Engine Optimization, GEO and AI search optimization services from AMPLIPATH.',
    url: '/services/search-seo',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="search-seo"
      baseServiceKey="seo"
      canonicalPath="/services/search-seo"
      eye="Search & GEO/AEO Services"
      shortTitle="Search & GEO/AEO"
      h1Override="Search, GEO and AEO services"
      metaDescription="Search Engine Optimization, GEO and AI search optimization services from AMPLIPATH."
      statsOverride={[
        { n: 'Organic SEO', l: 'Technical, on-page & content' },
        { n: 'AI Search', l: 'GEO & AEO visibility' },
        { n: 'Local Search', l: 'Maps & Business Profile' },
        { n: 'Measurement', l: 'Search Console & attribution' },
      ]}
    />
  );
}

import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Search & GEO/AEO Services | AMPLIPATH',
  description: 'Search Engine Optimization and Generative Engine Optimization (GEO/AEO) for modern search and AI engines by AMPLIPATH.',
  alternates: {
    canonical: '/services/search-seo',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="search-geo-aeo"
      baseServiceKey="seo"
      canonicalPath="/services/search-geo-aeo"
      eye="Search & GEO/AEO Services"
      shortTitle="Search & GEO/AEO"
      h1Override="Be discoverable everywhere your customers search — on Google and modern AI engines."
      subOverride="Custom SEO and Generative Engine Optimization engineered to capture first-page rankings and build lasting organic visibility across Google, Bing, ChatGPT, and Gemini."
      metaDescription="Search Engine Optimization and Generative Engine Optimization (GEO/AEO) for modern search and AI engines by AMPLIPATH."
      statsOverride={[
        { n: 'Organic SEO', l: 'Technical, on-page & content' },
        { n: 'AI Search', l: 'GEO & AEO visibility' },
        { n: 'Local Search', l: 'Maps & Business Profile' },
        { n: 'Measurement', l: 'Search Console & attribution' },
      ]}
    />
  );
}

import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Web & Tech Development Services | AMPLIPATH',
  description: 'Custom web development, e-commerce stores, web applications, and technical infrastructure by AMPLIPATH.',
  alternates: {
    canonical: '/services/web-development',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="web-tech"
      baseServiceKey="webdev"
      canonicalPath="/services/web-tech"
      eye="Web & Technology Services"
      shortTitle="Web & Tech"
      h1Override="High-performance websites and digital infrastructure built for conversion and scale."
      subOverride="Fast, secure, search-optimized web applications and e-commerce platforms engineered to scale your traffic and convert visitors into long-term customers."
      metaDescription="Custom web development, e-commerce stores, web applications, and technical infrastructure by AMPLIPATH."
      statsOverride={[
        { n: 'Platforms', l: 'Next.js, WordPress & Shopify' },
        { n: 'Testing', l: 'Mobile & speed verification' },
        { n: 'Handover', l: 'CMS training & documentation' },
        { n: 'Tracking', l: 'Forms, CRM & analytics ready' },
      ]}
    />
  );
}

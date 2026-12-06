import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Web & Tech Development Services | AMPLIPATH',
  description: 'Custom web development, e-commerce stores, web applications, and technical infrastructure by AMPLIPATH.',
  alternates: {
    canonical: '/services/web-development',
  },
  openGraph: {
    title: 'Web & Tech Development Services | AMPLIPATH',
    description: 'Custom web development, e-commerce stores, web applications, and technical infrastructure by AMPLIPATH.',
    url: '/services/web-development',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="web-development"
      baseServiceKey="webdev"
      canonicalPath="/services/web-development"
      eye="Web & Technology Services"
      shortTitle="Web & Tech"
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

import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Content Marketing & Growth Strategy | AMPLIPATH',
  description: 'Enterprise content marketing, search strategy, conversion copywriting, and digital PR campaigns engineered for organic authority and sustainable growth.',
  alternates: {
    canonical: '/services/content-strategy',
  },
  openGraph: {
    title: 'Content Marketing & Growth Strategy | AMPLIPATH',
    description: 'Enterprise content marketing, search strategy, conversion copywriting, and digital PR campaigns engineered for organic authority and sustainable growth.',
    url: '/services/content-strategy',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="content-strategy"
      baseServiceKey="content"
      canonicalPath="/services/content-strategy"
      eye="Content, Email & PR Services"
      shortTitle="Content & Strategy"
      metaDescription="Enterprise content marketing, search strategy, conversion copywriting, and digital PR campaigns engineered for organic authority and sustainable growth."
      statsOverride={[
        { n: 'Editorial', l: 'Search-led content plans' },
        { n: 'Conversion', l: 'Landing page copywriting' },
        { n: 'Lifecycle', l: 'Email & CRM flows' },
        { n: 'Outreach', l: 'Digital PR & authority' },
      ]}
    />
  );
}

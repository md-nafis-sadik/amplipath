import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Social Media Marketing & Management | AMPLIPATH',
  description: 'Organic social strategy, content calendars, community management and social channel growth from AMPLIPATH.',
  alternates: {
    canonical: '/services/social-media',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="social-media"
      baseServiceKey="smm"
      canonicalPath="/services/social-media"
      eye="Social Media Services"
      shortTitle="Social Media"
      h1Override="Social media marketing and management services"
      metaDescription="Organic social strategy, content calendars, community management and social channel growth from AMPLIPATH."
      statsOverride={[
        { n: 'Strategy', l: 'Channel & content planning' },
        { n: 'Publishing', l: 'Scheduled posts & formats' },
        { n: 'Community', l: 'Comments & inbox triage' },
        { n: 'Reporting', l: 'Monthly performance review' },
      ]}
    />
  );
}

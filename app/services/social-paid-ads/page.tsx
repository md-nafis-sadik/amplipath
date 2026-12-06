import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Social & Paid Advertising Services | AMPLIPATH',
  description: 'High-converting social advertising, Google PPC, and programmatic campaigns engineered by AMPLIPATH.',
  alternates: {
    canonical: '/services/paid-ads',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="social-paid-ads"
      baseServiceKey="fbads"
      canonicalPath="/services/social-paid-ads"
      eye="Social & Paid Advertising Services"
      shortTitle="Social & Paid Ads"
      h1Override="High-impact social campaigns and paid acquisition that maximize every dollar spent."
      subOverride="Full-funnel paid advertising across Meta, TikTok, YouTube, Google, and LinkedIn — managed by certified specialists with transparent monthly reporting."
      metaDescription="High-converting social advertising, Google PPC, and programmatic campaigns engineered by AMPLIPATH."
      statsOverride={[
        { n: 'Channels', l: 'Meta, TikTok, LinkedIn & Google' },
        { n: 'Creative', l: 'Structured ad testing' },
        { n: 'Tracking', l: 'Pixel & conversion setup' },
        { n: 'Reporting', l: 'Lead quality & ROAS' },
      ]}
    />
  );
}

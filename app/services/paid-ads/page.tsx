import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Social & Paid Advertising Services | AMPLIPATH',
  description: 'High-converting social advertising, Google PPC, and programmatic campaigns engineered by AMPLIPATH.',
  alternates: {
    canonical: '/services/paid-ads',
  },
  openGraph: {
    title: 'Social & Paid Advertising Services | AMPLIPATH',
    description: 'High-converting social advertising, Google PPC, and programmatic campaigns engineered by AMPLIPATH.',
    url: '/services/paid-ads',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="paid-ads"
      baseServiceKey="fbads"
      canonicalPath="/services/paid-ads"
      eye="Social & Paid Advertising Services"
      shortTitle="Social & Paid Ads"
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

import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Analytics & Strategy Services | AMPLIPATH',
  description: 'Enterprise web analytics, marketing strategy, and decision-ready data infrastructure engineered for measurable ROI by AMPLIPATH.',
  alternates: {
    canonical: '/services/analytics-strategy',
  },
  openGraph: {
    title: 'Analytics & Strategy Services | AMPLIPATH',
    description: 'Enterprise web analytics, marketing strategy, and decision-ready data infrastructure engineered for measurable ROI by AMPLIPATH.',
    url: '/services/analytics-strategy',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="analytics-strategy"
      baseServiceKey="analytics"
      canonicalPath="/services/analytics-strategy"
      eye="Analytics & Strategy Services"
      shortTitle="Analytics & Strategy"
      h1Override="Data architecture and marketing strategy that turn insights into scalable revenue."
      subOverride="From GA4 and Looker Studio data infrastructure to comprehensive go-to-market strategies, we eliminate guesswork and build decision-ready systems that scale your growth predictably."
      metaDescription="Enterprise web analytics, marketing strategy, and decision-ready data infrastructure engineered for measurable ROI by AMPLIPATH."
      statsOverride={[
        { n: 'Tracking', l: 'GA4 & Tag Manager setup' },
        { n: 'Attribution', l: 'CRM & pipeline reporting' },
        { n: 'PR & Links', l: 'Brand & authority building' },
        { n: 'Dashboards', l: 'Custom metric reporting' },
      ]}
    />
  );
}

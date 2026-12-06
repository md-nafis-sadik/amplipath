import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'AI Marketing & Prompt Strategy | AMPLIPATH',
  description: 'AI prompt strategy, personalized marketing workflows, brand persona engineering, and AI-driven campaign management from AMPLIPATH.',
  alternates: {
    canonical: '/services/ai-marketing',
  },
  openGraph: {
    title: 'AI Marketing & Prompt Strategy | AMPLIPATH',
    description: 'AI prompt strategy, personalized marketing workflows, brand persona engineering, and AI-driven campaign management from AMPLIPATH.',
    url: '/services/ai-marketing',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="ai-marketing"
      baseServiceKey="aiprompt"
      canonicalPath="/services/ai-marketing"
      eye="AI Marketing Services"
      shortTitle="AI Marketing"
      metaDescription="AI prompt strategy, personalized marketing workflows, brand persona engineering, and AI-driven campaign management from AMPLIPATH."
      statsOverride={[
        { n: 'Prompts', l: 'Workflow prompt systems' },
        { n: 'Brand Voice', l: 'Consistent guidelines' },
        { n: 'Lifecycle', l: 'Email & CRM automation' },
        { n: 'Review', l: 'Human editorial oversight' },
      ]}
    />
  );
}

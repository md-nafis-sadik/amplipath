import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'AI Development & Consulting Services | AMPLIPATH',
  description: 'Custom AI software, autonomous agent systems, automated workflows, and enterprise AI consulting from AMPLIPATH.',
  alternates: {
    canonical: '/services/ai-development',
  },
  openGraph: {
    title: 'AI Development & Consulting Services | AMPLIPATH',
    description: 'Custom AI software, autonomous agent systems, automated workflows, and enterprise AI consulting from AMPLIPATH.',
    url: '/services/ai-development',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="ai-development"
      baseServiceKey="aidev"
      canonicalPath="/services/ai-development"
      eye="AI Development & Consulting Services"
      shortTitle="AI Development"
      metaDescription="Custom AI software, autonomous agent systems, automated workflows, and enterprise AI consulting from AMPLIPATH."
      statsOverride={[
        { n: 'Custom AI', l: 'Apps & LLM integrations' },
        { n: 'Agents', l: 'Workflow & CRM automation' },
        { n: 'Chatbots', l: 'Knowledge & lead routing' },
        { n: 'Governance', l: 'Human review & testing' },
      ]}
    />
  );
}

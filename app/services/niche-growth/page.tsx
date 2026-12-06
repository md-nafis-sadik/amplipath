import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Niche & Growth Marketing Services | AMPLIPATH',
  description: 'Specialist marketing services for games, mobile apps, education, podcasts, and emerging markets by AMPLIPATH.',
  alternates: {
    canonical: '/services/niche-services',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="niche-growth"
      baseServiceKey="game"
      canonicalPath="/services/niche-growth"
      eye="Niche & Growth Services"
      shortTitle="Niche & Growth"
      h1Override="Specialist marketing services for high-growth sectors most agencies overlook."
      subOverride="Game marketing, Steam optimization, app launches, course marketing, music promotion, and crypto — specialized playbooks for specialized industries."
      metaDescription="Specialist marketing services for games, mobile apps, education, podcasts, and emerging markets by AMPLIPATH."
      statsOverride={[
        { n: 'Games & Apps', l: 'Steam, iOS & Android growth' },
        { n: 'Education', l: 'Course & creator funnels' },
        { n: 'Audio & Books', l: 'Podcast, music & publishing' },
        { n: 'Markets', l: 'Dedicated regional support' },
      ]}
    />
  );
}

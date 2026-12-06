import { Metadata } from 'next';
import ServiceCategoryPageWithSchema from '@/components/ServiceCategoryPageWithSchema';

export const metadata: Metadata = {
  title: 'Niche & Growth Marketing Services | AMPLIPATH',
  description: 'Specialist marketing services for games, mobile apps, education, podcasts, and emerging markets by AMPLIPATH.',
  alternates: {
    canonical: '/services/niche-services',
  },
  openGraph: {
    title: 'Niche & Growth Marketing Services | AMPLIPATH',
    description: 'Specialist marketing services for games, mobile apps, education, podcasts, and emerging markets by AMPLIPATH.',
    url: '/services/niche-services',
  },
};

export default function ServicePage() {
  return (
    <ServiceCategoryPageWithSchema
      serviceId="niche-services"
      baseServiceKey="game"
      canonicalPath="/services/niche-services"
      eye="Niche & Growth Services"
      shortTitle="Niche & Growth"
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

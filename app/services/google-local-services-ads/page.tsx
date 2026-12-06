import { Metadata } from 'next';
import { newServicesData } from '@/data/newServicesData';
import NewServicePageWithSchema from '@/components/NewServicePageWithSchema';

const service = newServicesData.find((s) => s.slug === 'google-local-services-ads')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: {
    canonical: `/services/${service.slug}`,
  },
};

export default function ServicePage() {
  return <NewServicePageWithSchema slug="google-local-services-ads" />;
}

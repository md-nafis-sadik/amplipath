import type { Metadata } from 'next';
import IndustryPageWithSchema from '@/components/IndustryPageWithSchema';
import { getPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('/industries/education', {
    title: 'Online Course Marketing for Udemy, Teachable, Kajabi and Thinkific | Amplipath',
    description:
      'Course and education marketing helping creators attract students on Udemy, Teachable, Kajabi, Thinkific and independent course sites.',
    canonicalUrl: '/industries/education',
    ogImage: '/images/industries-og.jpg',
  });
}

export default function IndustryPage() {
  return (
    <IndustryPageWithSchema
      industryKey="course"
      routePath="/industries/education"
      breadcrumbName="Courses & Education"
    />
  );
}

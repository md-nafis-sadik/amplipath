import React from 'react';
import AboutClient from '@/components/AboutClient';
import { STATIC_ABOUT_FAQS } from '@/data/pageFaqs';
import JsonLd from '@/components/JsonLd';
import prisma from '@/lib/prisma';
import { dedupeFaqs, getLivePageFaqs } from '@/lib/faqs';
import { buildBreadcrumbSchema, buildFaqPageSchema } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const faqs = dedupeFaqs(await getLivePageFaqs('/about', STATIC_ABOUT_FAQS));

  let team: any[] = [];
  try {
    team = await prisma.teamMember.findMany({
      where: { isDeleted: false, isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
  } catch {
    team = [];
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);
  const faqSchema = buildFaqPageSchema(faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <AboutClient initialFaqs={faqs} initialTeam={team} />
    </>
  );
}

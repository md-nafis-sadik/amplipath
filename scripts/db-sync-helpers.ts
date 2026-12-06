import type { PrismaClient } from '@prisma/client';
import { SERVICES_DATA } from '../data/servicesData';
import { INDUSTRIES_DATA } from '../data/industriesData';
import {
  AFRICA_FAQS,
  SERVICES_DIRECTORY_FAQS,
  STATIC_ABOUT_FAQS,
  STATIC_AI_FAQS,
  STATIC_HOMEPAGE_FAQS,
} from '../data/pageFaqs';

export interface PageSeoInput {
  pagePath: string;
  pageName: string;
  pageType: 'core' | 'service' | 'industry';
  seoTitle: string;
  metaDescription: string;
  ogImage?: string;
  breadcrumbTitle?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface RawFaq {
  q: string;
  a: string;
}

export const CORE_PAGES_SEO: PageSeoInput[] = [
  {
    pagePath: '/',
    pageName: 'Homepage',
    pageType: 'core',
    seoTitle: 'Amplipath | Digital Marketing, Web Development & AI Agency',
    metaDescription:
      'Amplipath helps businesses attract customers through SEO, AI search visibility and paid advertising, and builds the websites, mobile apps and CRM workflows behind them.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/about',
    pageName: 'About Us',
    pageType: 'core',
    seoTitle: 'About Amplipath | Integrated Marketing, Technology & AI',
    metaDescription:
      'Meet Amplipath, a global digital marketing, web development and AI agency combining SEO, PPC, software, mobile apps and AI automation to help businesses grow.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/services',
    pageName: 'Services Hub',
    pageType: 'core',
    seoTitle: 'Digital Marketing, Technology and AI Services | Amplipath',
    metaDescription:
      'Explore Amplipath’s 70+ services across search, AI search (GEO/AEO), paid media, content, web development, mobile apps, AI automation and African markets.',
    ogImage: '/images/services-og.jpg',
  },
  {
    pagePath: '/work',
    pageName: 'Portfolio & Case Studies',
    pageType: 'core',
    seoTitle: 'Our Work | Client Case Studies & Results | Amplipath',
    metaDescription:
      'Explore Amplipath case studies across websites, search, paid media, growth strategy, AI automation and app development, with measurable client outcomes.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/blog',
    pageName: 'Blog & Insights',
    pageType: 'core',
    seoTitle: 'Blog & Insights: SEO, AI Search and Growth | Amplipath',
    metaDescription:
      'Practical guides on SEO, GEO and AEO, paid ads, websites and AI automation from Adebayo Ogungbemile and the Amplipath team.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/ai',
    pageName: 'AI & Technology',
    pageType: 'core',
    seoTitle: 'AI & Technology Solutions for Business | Amplipath',
    metaDescription:
      'Explore Amplipath’s AI and technology solutions, including intelligent automation, AI agents, chatbots, software integrations and application development.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/contact',
    pageName: 'Contact Us',
    pageType: 'core',
    seoTitle: 'Contact Amplipath | Request a Free Proposal Today',
    metaDescription:
      'Hire Amplipath for digital marketing, SEO, PPC, website and mobile app development, analytics, AI automation, and integrated growth solutions tailored to your business.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/careers',
    pageName: 'Careers & Open Roles',
    pageType: 'core',
    seoTitle: 'Careers at Amplipath | Work with Global Growth Specialists',
    metaDescription:
      'Join the Amplipath team of digital marketing, web development, SEO, and AI specialists. Explore our remote and contract career opportunities.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/free-audit',
    pageName: 'Free Growth Audit',
    pageType: 'core',
    seoTitle: 'Free Growth & Digital Marketing Audit | Amplipath',
    metaDescription:
      'Request a free, in-depth growth audit for your website, search ranking, paid media, and conversion performance from Amplipath.',
    ogImage: '/images/logo-horizontal.jpg',
  },
  {
    pagePath: '/industries',
    pageName: 'Industries We Serve',
    pageType: 'core',
    seoTitle: 'Industries We Serve | Amplipath Marketing & AI Solutions',
    metaDescription:
      'Amplipath delivers tailored marketing and technology solutions across SaaS, ecommerce, course, game, healthcare, real estate and more, including Africa markets.',
    ogImage: '/images/industries-og.jpg',
  },
];

export const INDUSTRY_KEY_TO_ROUTE: Record<string, string> = {
  law: '/industries/law-firms',
  game: '/industries/gaming',
  course: '/industries/education',
  realestate: '/industries/real-estate',
  roofing: '/industries/home-services',
  restaurant: '/industries/restaurants',
  nonprofit: '/industries/nonprofits',
  ecommerce: '/industries/ecommerce',
  fintech: '/industries/fintech',
  healthcare: '/industries/healthcare',
  saas: '/industries/saas',
};

const INDUSTRY_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  ecommerce: {
    title: 'Ecommerce Marketing Agency — Shopify, WooCommerce and Amazon | Amplipath',
    description:
      'Ecommerce marketing for Shopify, WooCommerce and Amazon — combining product feeds, ecommerce SEO, Google Shopping, paid social, checkout and repeat-purchase email.',
  },
  course: {
    title: 'Online Course Marketing for Udemy, Teachable, Kajabi and Thinkific | Amplipath',
    description:
      'Course and education marketing helping creators attract students on Udemy, Teachable, Kajabi, Thinkific and independent course sites.',
  },
  fintech: {
    title: 'Fintech Marketing for Customer Acquisition and Qualified Applications | Amplipath',
    description:
      'Financial services and fintech marketing connecting search content, compliance-reviewed messaging, landing pages and application tracking.',
  },
  game: {
    title: 'App and Game Marketing for Installs, Downloads and Retention | Amplipath',
    description:
      'Steam wishlist campaigns, App Store Optimization and mobile user acquisition built around post-install retention and store-specific reporting.',
  },
  healthcare: {
    title: 'Healthcare Marketing for Clinics and Medical Practices | Amplipath',
    description:
      'Healthcare marketing connecting local search, service and provider pages and appointment booking with privacy-aware measurement.',
  },
  roofing: {
    title: 'Roofing Marketing for Local Leads and Booked Estimates | Amplipath',
    description:
      'Roofing marketing helping contractors reach homeowners and commercial property managers with service-area pages, local search, ads and estimate follow-up.',
  },
  law: {
    title: 'Law Firm Marketing for Qualified Consultations | Amplipath',
    description:
      'Law firm marketing that builds practice area pages, manages local search and Google Ads, and connects calls and forms to your intake process.',
  },
  nonprofit: {
    title: 'Nonprofit Marketing for Donor Acquisition and Recurring Giving | Amplipath',
    description:
      'Digital fundraising and nonprofit marketing — donation pages, donor email journeys, Google Ad Grants and separate volunteer signup paths.',
  },
  realestate: {
    title: 'Real Estate Marketing for Buyer and Seller Leads | Amplipath',
    description:
      'Property websites and local campaigns connecting buyer viewing requests, seller valuations and developer enquiries to the right agent.',
  },
  restaurant: {
    title: 'Restaurant Marketing for Reservations and Direct Online Orders | Amplipath',
    description:
      'Restaurant and food service marketing turning local searches into visits, table bookings and direct orders across single and multi-location venues.',
  },
  saas: {
    title: 'SaaS Marketing for Qualified Demos and Trial-to-Paid Growth | Amplipath',
    description:
      'B2B SaaS and tech startup marketing connecting search acquisition, landing pages, demo booking, onboarding and revenue reporting.',
  },
};

export const SERVICE_CATEGORY_FAQ_SOURCES: Array<{
  pagePath: string;
  category: string;
  baseServiceKey: string;
}> = [
  { pagePath: '/services/ai-development', category: 'AI Development & Automation', baseServiceKey: 'aidev' },
  { pagePath: '/services/ai-marketing', category: 'AI Marketing & Prompts', baseServiceKey: 'aiprompt' },
  { pagePath: '/services/analytics-strategy', category: 'Analytics & Strategy', baseServiceKey: 'analytics' },
  { pagePath: '/services/content-strategy', category: 'Content Strategy', baseServiceKey: 'content' },
  { pagePath: '/services/niche-growth', category: 'Niche Growth Services', baseServiceKey: 'game' },
  { pagePath: '/services/niche-services', category: 'Niche Services', baseServiceKey: 'game' },
  { pagePath: '/services/paid-ads', category: 'Paid Advertising', baseServiceKey: 'fbads' },
  { pagePath: '/services/search-geo-aeo', category: 'Search & GEO/AEO', baseServiceKey: 'seo' },
  { pagePath: '/services/search-seo', category: 'Search & SEO', baseServiceKey: 'seo' },
  { pagePath: '/services/social-media', category: 'Social Media Marketing', baseServiceKey: 'smm' },
  { pagePath: '/services/social-paid-ads', category: 'Social & Paid Ads', baseServiceKey: 'fbads' },
  { pagePath: '/services/web-development', category: 'Web & Tech Development', baseServiceKey: 'webdev' },
  { pagePath: '/services/web-tech', category: 'Web & Tech', baseServiceKey: 'webdev' },
];

export function normalizeFaqQuestion(q: string): string {
  return (q || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[?!.,:;]+$/, '');
}

/**
 * Upserts a single PageSeo record without touching unrelated fields or deleting rows.
 */
export async function upsertPageSeoRecord(prisma: PrismaClient, input: PageSeoInput): Promise<void> {
  await prisma.pageSeo.upsert({
    where: { pagePath: input.pagePath },
    update: {
      pageName: input.pageName,
      seoTitle: input.seoTitle,
      metaDescription: input.metaDescription,
      ogTitle: input.seoTitle,
      ogDescription: input.metaDescription,
      ...(input.ogImage ? { ogImage: input.ogImage } : {}),
      ...(input.breadcrumbTitle ? { breadcrumbTitle: input.breadcrumbTitle } : {}),
    },
    create: {
      pagePath: input.pagePath,
      pageName: input.pageName,
      pageType: input.pageType,
      seoTitle: input.seoTitle,
      metaDescription: input.metaDescription,
      ogTitle: input.seoTitle,
      ogDescription: input.metaDescription,
      ogImage: input.ogImage || '/images/logo-horizontal.jpg',
      breadcrumbTitle: input.breadcrumbTitle || null,
      ctaText: input.ctaText || null,
      ctaLink: input.ctaLink || null,
    },
  });
}

/**
 * Creates a reusable FAQ syncer that caches existing FaqItem rows by normalized
 * question text so re-seeding avoids creating duplicate FaqItem entries.
 */
export async function createFaqSyncer(prisma: PrismaClient) {
  const existingFaqs = await prisma.faqItem.findMany({
    where: { isDeleted: false },
    orderBy: { id: 'asc' },
  });

  const faqByNorm = new Map<string, (typeof existingFaqs)[number]>();
  for (const row of existingFaqs) {
    const key = normalizeFaqQuestion(row.question);
    if (key && !faqByNorm.has(key)) {
      faqByNorm.set(key, row);
    }
  }

  return async function syncPathFaqs(pagePath: string, category: string, faqs: RawFaq[]): Promise<number> {
    if (!faqs || faqs.length === 0) return 0;

    await prisma.pageFaq.deleteMany({ where: { pagePath } });

    const seenOnPage = new Set<string>();
    let sortIdx = 0;

    for (const f of faqs) {
      const normQ = normalizeFaqQuestion(f.q);
      if (!normQ || seenOnPage.has(normQ)) continue;
      seenOnPage.add(normQ);

      const existing = faqByNorm.get(normQ);
      const saved = existing
        ? await prisma.faqItem.update({
            where: { id: existing.id },
            data: {
              question: f.q,
              answer: f.a,
              category,
              sortOrder: sortIdx,
            },
          })
        : await prisma.faqItem.create({
            data: {
              question: f.q,
              answer: f.a,
              category,
              sortOrder: sortIdx,
            },
          });

      faqByNorm.set(normQ, saved);

      await prisma.pageFaq.create({
        data: {
          pagePath,
          faqId: saved.id,
          sortOrder: sortIdx,
        },
      });
      sortIdx++;
    }

    return sortIdx;
  };
}

/**
 * Syncs all PageSeo and PageFaq records for core pages, services, and industries.
 * Safe for production: leaves blogs, case studies, team, jobs, and admins untouched.
 */
export async function syncSeoAndFaqs(prisma: PrismaClient) {
  const syncPathFaqs = await createFaqSyncer(prisma);

  for (const cp of CORE_PAGES_SEO) {
    await upsertPageSeoRecord(prisma, cp);
  }
  console.log(`✅ ${CORE_PAGES_SEO.length} core pages SEO synced.`);

  await syncPathFaqs('/', 'Homepage', STATIC_HOMEPAGE_FAQS);
  await syncPathFaqs('/about', 'About Us', STATIC_ABOUT_FAQS);
  await syncPathFaqs('/services', 'Services Directory', SERVICES_DIRECTORY_FAQS);
  await syncPathFaqs('/ai', 'AI & Technology', STATIC_AI_FAQS);
  await syncPathFaqs('/services/africa', 'Africa Market Entry', AFRICA_FAQS);
  await syncPathFaqs('/services/africa-market', 'Africa Market Entry', AFRICA_FAQS);

  for (const hub of SERVICE_CATEGORY_FAQ_SOURCES) {
    const svc = SERVICES_DATA[hub.baseServiceKey];
    if (svc?.faqs?.length) {
      await syncPathFaqs(hub.pagePath, hub.category, svc.faqs);
    }
  }
  console.log('✅ Core pages & service hub FAQs synced.');

  const serviceKeys = Object.keys(SERVICES_DATA);
  for (const slug of serviceKeys) {
    const svc = SERVICES_DATA[slug];
    const pathUrl = `/services/${slug}`;
    const seoTitle = svc.metaTitle || `${svc.h1} | Amplipath`;
    const metaDescription = svc.metaDescription || svc.sub || `Professional ${svc.h1} services from Amplipath.`;

    await upsertPageSeoRecord(prisma, {
      pagePath: pathUrl,
      pageName: svc.h1,
      pageType: 'service',
      seoTitle,
      metaDescription,
      ogImage: '/images/services-og.jpg',
      breadcrumbTitle: svc.shortTitle || svc.h1,
      ctaText: 'Speak With Our Team',
      ctaLink: '/contact',
    });

    if (svc.faqs?.length) {
      await syncPathFaqs(pathUrl, svc.h1, svc.faqs);
    }
  }
  console.log(`✅ ${serviceKeys.length} services SEO & FAQs synced.`);

  const indKeys = Object.keys(INDUSTRIES_DATA);
  for (const slug of indKeys) {
    const ind = INDUSTRIES_DATA[slug];
    const pathUrl = INDUSTRY_KEY_TO_ROUTE[slug] || `/industries/${slug}`;
    const metaOverride = INDUSTRY_SEO_OVERRIDES[slug];
    const seoTitle = metaOverride?.title || `${ind.h1} | Amplipath`;
    const metaDescription =
      metaOverride?.description || ind.sub || `Specialized marketing, SEO, and technology solutions for ${ind.h1}.`;

    await upsertPageSeoRecord(prisma, {
      pagePath: pathUrl,
      pageName: ind.h1,
      pageType: 'industry',
      seoTitle,
      metaDescription,
      ogImage: '/images/industry-og.jpg',
      breadcrumbTitle: ind.h1,
      ctaText: 'Speak With An Industry Specialist',
      ctaLink: '/contact',
    });

    if (ind.faqs?.length) {
      await syncPathFaqs(pathUrl, ind.h1, ind.faqs);
    }
  }
  console.log(`✅ ${indKeys.length} industries SEO & FAQs synced.`);
}

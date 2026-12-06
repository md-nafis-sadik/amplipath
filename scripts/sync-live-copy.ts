import { PrismaClient } from '@prisma/client';
import { syncSeoAndFaqs } from './db-sync-helpers';

const prisma = new PrismaClient();

/**
 * Production-safe sync script: updates PageSeo, FaqItem, and PageFaq records
 * from the codebase copy/SEO data without overwriting blogs, case studies,
 * team members, job listings, or admin users.
 */
async function main() {
  console.log('🔄 Syncing PageSeo and PageFaq data to database...');
  await syncSeoAndFaqs(prisma);
  console.log('🎉 Database SEO & FAQ sync complete (blogs, case studies, team, and jobs untouched).');
}

main()
  .catch((err) => {
    console.error('❌ Database sync error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

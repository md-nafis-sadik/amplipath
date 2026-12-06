import prisma from '@/lib/prisma';

export interface FaqEntry {
  q: string;
  a: string;
}

/**
 * Normalizes an FAQ question for duplicate detection by collapsing whitespace
 * and stripping trailing punctuation.
 */
export function normalizeFaqQuestion(q: string): string {
  return (q || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[?!.,:;]+$/, '');
}

/**
 * Deduplicates FAQ entries by normalized question text while preserving order.
 */
export function dedupeFaqs<T extends FaqEntry>(faqs: T[]): T[] {
  const seen = new Set<string>();
  const result: T[] = [];

  for (const item of faqs) {
    if (!item?.q) continue;
    const key = normalizeFaqQuestion(item.q);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }

  return result;
}

/**
 * Retrieves live FAQs mapped to a given page path in serial order.
 * Falls back to provided fallback FAQs if DB is empty or offline.
 */
export async function getLivePageFaqs(
  pagePath: string,
  fallbackFaqs: FaqEntry[] = []
): Promise<FaqEntry[]> {
  try {
    const cleanPath = pagePath.replace(/\/$/, '') || '/';

    const pageFaqs = await prisma.pageFaq.findMany({
      where: {
        pagePath: cleanPath,
        faq: { isDeleted: false },
      },
      include: {
        faq: true,
      },
      orderBy: [
        { sortOrder: 'asc' },
        { faq: { sortOrder: 'asc' } },
        { faq: { id: 'asc' } },
      ],
    });

const COPY_RELEASE_CUTOFF = new Date('2026-12-06T16:00:00.000Z');

    if (pageFaqs.length > 0) {
      const hasUpdatedDbFaqs = pageFaqs.some((pf) => pf.faq.updatedAt >= COPY_RELEASE_CUTOFF);
      if (hasUpdatedDbFaqs || fallbackFaqs.length === 0) {
        return dedupeFaqs(
          pageFaqs.map((pf) => ({
            q: pf.faq.question,
            a: pf.faq.answer,
          }))
        );
      }
    }
  } catch (err) {
    console.error(`Error querying FAQs for ${pagePath}:`, err);
  }

  return dedupeFaqs(fallbackFaqs);
}

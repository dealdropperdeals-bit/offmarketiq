import type { Lead as PrismaLead } from "@prisma/client";
import { prisma } from "@/db/prisma";
import { scoreBusinessLead } from "@/lib/scoring/business-lead-scoring";
import { ensureLeadSeed } from "@/lib/server/seed";
import { safeJsonParse } from "@/lib/utils";
import type { BusinessLead } from "@/types/scanner";

export function mapDbLead(record: PrismaLead): BusinessLead {
  const baseLead = {
    id: record.id,
    marketSlug: record.marketSlug,
    businessName: record.businessName,
    niche: record.niche as BusinessLead["niche"],
    city: record.city,
    state: record.state,
    zip: record.zip,
    streetAddress: record.streetAddress,
    phone: record.phone,
    websiteUrl: record.websiteUrl,
    googleRating: record.googleRating,
    reviewCount: record.reviewCount,
    yearsInBusiness: record.yearsInBusiness,
    employeeEstimate: record.employeeEstimate,
    claimedGoogleProfileFlag: record.claimedGoogleProfileFlag,
    hasWebsiteFlag: record.hasWebsiteFlag,
    adsActiveFlag: record.adsActiveFlag,
    lowReviewFlag: record.lowReviewFlag,
    lowRatingFlag: record.lowRatingFlag,
    opportunitySignals: safeJsonParse<string[]>(record.opportunitySignals, []),
    sourceName: record.sourceName,
    saved: record.saved,
    hidden: record.hidden,
    tags: safeJsonParse<string[]>(record.tags, []),
    notes: record.notes ?? "",
  };

  const scoring = scoreBusinessLead({
    ...baseLead,
    visibilityScore: record.visibilityScore,
    opportunityScore: record.opportunityScore,
    leadScore: record.leadScore,
    scoreReasons: safeJsonParse(record.scoreReasons, []),
  });

  return {
    ...baseLead,
    ...scoring,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}

export async function getLeadCatalog() {
  await ensureLeadSeed(prisma);

  const records = await prisma.lead.findMany({
    orderBy: [{ leadScore: "desc" }, { reviewCount: "asc" }],
  });

  return records.map(mapDbLead);
}

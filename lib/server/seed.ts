import type { PrismaClient } from "@prisma/client";
import { generateDemoBusinessLeads } from "@/lib/demo/business-leads";
import { serializeJson } from "@/lib/utils";

export async function ensureLeadSeed(prisma: PrismaClient) {
  const count = await prisma.lead.count();

  if (count > 0) {
    return;
  }

  const leads = generateDemoBusinessLeads();

  await prisma.lead.createMany({
    data: leads.map((lead) => ({
      id: lead.id,
      marketSlug: lead.marketSlug,
      businessName: lead.businessName,
      niche: lead.niche,
      city: lead.city,
      state: lead.state,
      zip: lead.zip,
      streetAddress: lead.streetAddress,
      phone: lead.phone,
      websiteUrl: lead.websiteUrl,
      googleRating: lead.googleRating,
      reviewCount: lead.reviewCount,
      yearsInBusiness: lead.yearsInBusiness,
      employeeEstimate: lead.employeeEstimate,
      claimedGoogleProfileFlag: lead.claimedGoogleProfileFlag,
      hasWebsiteFlag: lead.hasWebsiteFlag,
      adsActiveFlag: lead.adsActiveFlag,
      lowReviewFlag: lead.lowReviewFlag,
      lowRatingFlag: lead.lowRatingFlag,
      opportunitySignals: serializeJson(lead.opportunitySignals),
      visibilityScore: lead.visibilityScore,
      opportunityScore: lead.opportunityScore,
      leadScore: lead.leadScore,
      scoreReasons: serializeJson(lead.scoreReasons),
      sourceName: lead.sourceName,
      saved: lead.saved ?? false,
      hidden: lead.hidden ?? false,
      tags: serializeJson(lead.tags ?? []),
      notes: lead.notes || null,
    })),
  });
}

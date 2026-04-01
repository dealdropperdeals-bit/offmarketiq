import type { BusinessLead, ScoreReason } from "@/types/scanner";
import { clamp } from "@/lib/utils";

export const businessScoringWeights = {
  visibility: {
    noWebsite: 28,
    unclaimedProfile: 18,
    lowReviews: 18,
    lowRating: 10,
    adsInactive: 10,
    profileCompleteness: 16,
  },
  opportunity: {
    categoryFit: 16,
    businessStability: 12,
    lowCompetitionSignals: 14,
    reviewGap: 16,
    noWebsite: 18,
    unclaimedProfile: 12,
    adsInactive: 12,
  },
  finalMix: {
    visibility: 0.45,
    opportunity: 0.55,
  },
};

function pushReason(list: ScoreReason[], reason: ScoreReason | null) {
  if (reason) {
    list.push(reason);
  }
}

export function scoreBusinessLead<
  T extends Omit<BusinessLead, "createdAt" | "updatedAt">
>(lead: T) {
  const visibilityReasons: ScoreReason[] = [];
  const opportunityReasons: ScoreReason[] = [];
  const completenessSignals = [
    Boolean(lead.phone),
    Boolean(lead.websiteUrl),
    Boolean(lead.googleRating),
    Boolean(lead.reviewCount >= 0),
    Boolean(lead.streetAddress),
  ].filter(Boolean).length;
  const completenessScore = (completenessSignals / 5) * 100;
  const categoryFit = ["Roofer", "Plumber", "HVAC"].includes(lead.niche) ? 84 : 74;
  const stabilityScore = clamp(lead.yearsInBusiness * 4, 20, 100);
  const lowCompetitionScore = lead.adsActiveFlag ? 35 : 76;

  let visibilityScore = 0;
  let opportunityScore = 0;

  if (!lead.hasWebsiteFlag) {
    visibilityScore += businessScoringWeights.visibility.noWebsite;
    opportunityScore += businessScoringWeights.opportunity.noWebsite;
    pushReason(visibilityReasons, {
      label: "No website detected",
      value: "Missing web presence",
      weight: businessScoringWeights.visibility.noWebsite,
      impact: "positive",
      description: "Businesses without a website often have obvious website and SEO upgrade needs.",
    });
  }

  if (!lead.claimedGoogleProfileFlag) {
    visibilityScore += businessScoringWeights.visibility.unclaimedProfile;
    opportunityScore += businessScoringWeights.opportunity.unclaimedProfile;
    pushReason(visibilityReasons, {
      label: "Unclaimed profile",
      value: "Google profile looks unmanaged",
      weight: businessScoringWeights.visibility.unclaimedProfile,
      impact: "positive",
      description: "An unmanaged profile is usually an easy first value proposition.",
    });
  }

  if (lead.lowReviewFlag) {
    visibilityScore += businessScoringWeights.visibility.lowReviews;
    opportunityScore += businessScoringWeights.opportunity.reviewGap;
    pushReason(opportunityReasons, {
      label: "Low review count",
      value: `${lead.reviewCount} Google reviews`,
      weight: businessScoringWeights.opportunity.reviewGap,
      impact: "positive",
      description: "Thin review volume makes reputation and conversion improvements easier to pitch.",
    });
  }

  if (lead.lowRatingFlag) {
    visibilityScore += businessScoringWeights.visibility.lowRating;
    pushReason(visibilityReasons, {
      label: "Rating under target",
      value: `${lead.googleRating?.toFixed(1) ?? "n/a"} stars`,
      weight: businessScoringWeights.visibility.lowRating,
      impact: "positive",
      description: "Lower ratings can signal service, review, or messaging issues to address.",
    });
  }

  if (!lead.adsActiveFlag) {
    visibilityScore += businessScoringWeights.visibility.adsInactive;
    opportunityScore += businessScoringWeights.opportunity.adsInactive;
    pushReason(opportunityReasons, {
      label: "Ads appear inactive",
      value: "Low paid visibility signal",
      weight: businessScoringWeights.opportunity.adsInactive,
      impact: "positive",
      description: "Inactive advertising often means paid search or paid social outreach can resonate.",
    });
  }

  visibilityScore +=
    ((100 - completenessScore) / 100) * businessScoringWeights.visibility.profileCompleteness;
  pushReason(visibilityReasons, {
    label: "Profile completeness",
    value: `${Math.round(completenessScore)}% complete`,
    weight: businessScoringWeights.visibility.profileCompleteness,
    impact: completenessScore < 80 ? "positive" : "neutral",
    description: "Incomplete listings and web data often point to easier visibility wins.",
  });

  opportunityScore += (categoryFit / 100) * businessScoringWeights.opportunity.categoryFit;
  opportunityScore +=
    (stabilityScore / 100) * businessScoringWeights.opportunity.businessStability;
  opportunityScore +=
    (lowCompetitionScore / 100) *
    businessScoringWeights.opportunity.lowCompetitionSignals;

  pushReason(opportunityReasons, {
    label: "Niche fit",
    value: lead.niche,
    weight: businessScoringWeights.opportunity.categoryFit,
    impact: "positive",
    description: "Scanner #1 prioritizes local service niches that commonly buy websites, SEO, ads, and reputation help.",
  });

  pushReason(opportunityReasons, {
    label: "Business stability",
    value: `${lead.yearsInBusiness} years in business`,
    weight: businessScoringWeights.opportunity.businessStability,
    impact: lead.yearsInBusiness >= 4 ? "positive" : "neutral",
    description: "Established businesses are more likely to have budget and urgency together.",
  });

  pushReason(opportunityReasons, {
    label: "Competitive whitespace",
    value: lead.adsActiveFlag ? "Some ads activity detected" : "No obvious ads activity",
    weight: businessScoringWeights.opportunity.lowCompetitionSignals,
    impact: !lead.adsActiveFlag ? "positive" : "neutral",
    description: "A quieter acquisition footprint can make outreach and quick wins more compelling.",
  });

  const normalizedVisibility = clamp(Math.round(visibilityScore));
  const normalizedOpportunity = clamp(Math.round(opportunityScore));
  const leadScore = clamp(
    Math.round(
      normalizedVisibility * businessScoringWeights.finalMix.visibility +
        normalizedOpportunity * businessScoringWeights.finalMix.opportunity,
    ),
  );

  return {
    visibilityScore: normalizedVisibility,
    opportunityScore: normalizedOpportunity,
    leadScore,
    scoreReasons: [...visibilityReasons, ...opportunityReasons]
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 6),
    opportunitySignals: [
      !lead.hasWebsiteFlag ? "no website" : null,
      !lead.claimedGoogleProfileFlag ? "unclaimed profile" : null,
      lead.lowReviewFlag ? "low reviews" : null,
      lead.lowRatingFlag ? "low rating" : null,
      !lead.adsActiveFlag ? "ads inactive" : null,
    ].filter(Boolean) as string[],
  };
}

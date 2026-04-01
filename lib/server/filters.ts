import type { BusinessLead, LeadFilters } from "@/types/scanner";

export function filterLead(lead: BusinessLead, filters: LeadFilters) {
  if (lead.city !== filters.city || lead.state !== filters.state) {
    return false;
  }

  if (filters.zip && lead.zip !== filters.zip) {
    return false;
  }

  if (filters.niche !== "all" && lead.niche !== filters.niche) {
    return false;
  }

  if (!filters.includeHidden && lead.hidden) {
    return false;
  }

  if (filters.savedOnly && !lead.saved) {
    return false;
  }

  if (filters.noWebsiteOnly && lead.hasWebsiteFlag) {
    return false;
  }

  if (filters.unclaimedOnly && lead.claimedGoogleProfileFlag) {
    return false;
  }

  if (filters.lowReviewsOnly && !lead.lowReviewFlag) {
    return false;
  }

  if (filters.adsInactiveOnly && lead.adsActiveFlag) {
    return false;
  }

  if (lead.reviewCount < filters.minimumReviews) {
    return false;
  }

  if ((lead.googleRating ?? 0) > filters.maximumRating) {
    return false;
  }

  if (lead.leadScore < filters.minLeadScore) {
    return false;
  }

  return true;
}

export function summarizeLeads(leads: BusinessLead[]) {
  return {
    totalLeads: leads.length,
    highOpportunityLeads: leads.filter((lead) => lead.opportunityScore >= 68).length,
    noWebsiteLeads: leads.filter((lead) => !lead.hasWebsiteFlag).length,
    lowReviewLeads: leads.filter((lead) => lead.lowReviewFlag).length,
    savedLeads: leads.filter((lead) => lead.saved).length,
  };
}

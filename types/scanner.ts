export type MarketOption = {
  city: string;
  state: string;
  label: string;
};

export type NicheOption = "Roofer" | "Plumber" | "HVAC" | "Med Spa" | "Dentist";

export type ScoreImpact = "positive" | "neutral" | "negative";

export type ScoreReason = {
  label: string;
  value: string;
  weight: number;
  impact: ScoreImpact;
  description: string;
};

export type BusinessLead = {
  id: string;
  marketSlug: string;
  businessName: string;
  niche: NicheOption;
  city: string;
  state: string;
  zip: string;
  streetAddress: string;
  phone: string | null;
  websiteUrl: string | null;
  googleRating: number | null;
  reviewCount: number;
  yearsInBusiness: number;
  employeeEstimate: number;
  claimedGoogleProfileFlag: boolean;
  hasWebsiteFlag: boolean;
  adsActiveFlag: boolean;
  lowReviewFlag: boolean;
  lowRatingFlag: boolean;
  opportunitySignals: string[];
  visibilityScore: number;
  opportunityScore: number;
  leadScore: number;
  scoreReasons: ScoreReason[];
  sourceName: string;
  saved: boolean;
  hidden: boolean;
  tags: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type LeadFilters = {
  city: string;
  state: string;
  zip: string;
  niche: NicheOption | "all";
  minLeadScore: number;
  noWebsiteOnly: boolean;
  unclaimedOnly: boolean;
  lowReviewsOnly: boolean;
  adsInactiveOnly: boolean;
  savedOnly: boolean;
  includeHidden: boolean;
  minimumReviews: number;
  maximumRating: number;
};

export type ScanSummary = {
  totalLeads: number;
  highOpportunityLeads: number;
  noWebsiteLeads: number;
  lowReviewLeads: number;
  savedLeads: number;
};

export type ScanResponse = {
  leads: BusinessLead[];
  summary: ScanSummary;
  filters: LeadFilters;
  adapter: string;
  generatedAt: string;
  markets: MarketOption[];
  niches: Array<NicheOption | "all">;
};

export type PricingTier = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export type ProductConfig = {
  id: string;
  productName: string;
  shortDescription: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  pricingLabel: string;
  domainPlaceholder: string;
  metaTitle: string;
  metaDescription: string;
  exportPrefix: string;
  defaultMarket: MarketOption;
  defaultNiche: NicheOption;
  accent: {
    primary: string;
    secondary: string;
    surface: string;
    glow: string;
  };
  entityLabels: {
    singular: string;
    plural: string;
    savedPlural: string;
  };
  scoreLabels: {
    lead: string;
    visibility: string;
    opportunity: string;
  };
  defaultFilters: LeadFilters;
  pricing: PricingTier[];
  heroStats: Array<{ value: string; label: string }>;
  features: Array<{ title: string; description: string }>;
  useCases: string[];
  faq: Array<{ question: string; answer: string }>;
};

export type DemoLeadSeed = Omit<
  BusinessLead,
  "createdAt" | "updatedAt" | "saved" | "hidden" | "tags" | "notes"
> & {
  saved?: boolean;
  hidden?: boolean;
  tags?: string[];
  notes?: string;
};

import type { ProductConfig } from "@/types/scanner";

export const productConfig: ProductConfig = {
  id: "local-b2b-lead-scanner",
  productName: "Local B2B Lead Scanner",
  shortDescription:
    "Find local businesses that need marketing help before your competitors do.",
  headline: "Find local businesses that are easiest to help and easiest to close",
  subheadline:
    "Scan a city and niche, uncover high-potential local business leads, and prioritize outreach with transparent opportunity scoring.",
  primaryCta: "Run a Lead Scan",
  secondaryCta: "Explore the Workflow",
  pricingLabel: "Beta placeholder pricing",
  domainPlaceholder: "localb2bleadscanner.com",
  metaTitle: "Local B2B Lead Scanner | Marketing Prospecting Scanner",
  metaDescription:
    "Scan Orlando and other markets for local B2B leads by niche, spot weak web presence and low-review opportunities, and export your best-fit outreach list.",
  exportPrefix: "local-b2b-leads",
  defaultMarket: {
    city: "Orlando",
    state: "FL",
    label: "Orlando, FL",
  },
  defaultNiche: "Roofer",
  accent: {
    primary: "#67e8f9",
    secondary: "#fbbf24",
    surface: "#0f172a",
    glow: "rgba(103, 232, 249, 0.28)",
  },
  entityLabels: {
    singular: "business lead",
    plural: "business leads",
    savedPlural: "saved business leads",
  },
  scoreLabels: {
    lead: "Lead Score",
    visibility: "Visibility Score",
    opportunity: "Opportunity Score",
  },
  defaultFilters: {
    city: "Orlando",
    state: "FL",
    zip: "",
    niche: "Roofer",
    minLeadScore: 55,
    noWebsiteOnly: false,
    unclaimedOnly: false,
    lowReviewsOnly: false,
    adsInactiveOnly: false,
    savedOnly: false,
    includeHidden: false,
    minimumReviews: 0,
    maximumRating: 5,
  },
  pricing: [
    {
      name: "Starter",
      price: "$79",
      blurb: "Solo operators prospecting one city and niche at a time.",
      features: [
        "1 active market view",
        "Unlimited demo scans",
        "Save, tag, note, and export leads",
      ],
    },
    {
      name: "Pro",
      price: "$199",
      blurb: "Agencies and freelancers running repeat outbound every week.",
      featured: true,
      features: [
        "5 active market views",
        "Priority exports and lead lists",
        "Shared scoring presets placeholder",
      ],
    },
    {
      name: "Team",
      price: "$449",
      blurb: "Sales teams coordinating prospecting across multiple reps.",
      features: [
        "Unlimited saved views",
        "Team notes and tags",
        "White-label reporting placeholder",
      ],
    },
  ],
  heroStats: [
    { value: "5 cities", label: "seeded for instant demo mode" },
    { value: "100 leads", label: "ready across core local niches" },
    { value: "1 config", label: "to reskin the next scanners fast" },
  ],
  features: [
    {
      title: "Spot the easiest wins",
      description:
        "Prioritize businesses with weak websites, thin reviews, unclaimed profiles, and low ad visibility.",
    },
    {
      title: "Explainable lead scoring",
      description:
        "Every score is transparent so sales teams can trust the shortlist and tailor the pitch faster.",
    },
    {
      title: "Fast outreach workflow",
      description:
        "Save, hide, tag, note, and export without forcing teams into heavyweight CRM setup.",
    },
    {
      title: "Clone-ready product system",
      description:
        "Config, adapters, dashboard shell, and deployment docs are structured to power all 5 scanners.",
    },
  ],
  useCases: [
    "Lead gen agencies prospecting local service businesses",
    "Freelancers offering websites, SEO, paid ads, or reputation services",
    "Outbound teams building niche + city lead lists fast",
    "Operators testing which verticals are easiest to close",
  ],
  faq: [
    {
      question: "Is this using live data yet?",
      answer:
        "This MVP is demo-first with a reusable source adapter boundary. Real data providers can be plugged in later without changing the dashboard workflow.",
    },
    {
      question: "What drives the score?",
      answer:
        "Lead Score blends visibility gaps and opportunity signals like missing websites, low review counts, unclaimed profiles, ad inactivity, and business stability.",
    },
    {
      question: "Can this structure power the other scanners?",
      answer:
        "Yes. Product metadata, landing sections, score rendering, save/hide/tag/note behavior, exports, and deployment notes are designed to be reused across all 5 scanners.",
    },
  ],
};

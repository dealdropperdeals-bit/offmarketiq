import type { DemoLeadSeed, MarketOption, NicheOption } from "@/types/scanner";
import { scoreBusinessLead } from "@/lib/scoring/business-lead-scoring";
import { slugify } from "@/lib/utils";

const marketSeeds: Array<
  MarketOption & {
    zips: string[];
    streets: string[];
  }
> = [
  {
    city: "Orlando",
    state: "FL",
    label: "Orlando, FL",
    zips: ["32801", "32803", "32806", "32810", "32819"],
    streets: ["Orange", "Mills", "Colonial", "Curry Ford", "Lee"],
  },
  {
    city: "Tampa",
    state: "FL",
    label: "Tampa, FL",
    zips: ["33602", "33604", "33607", "33610", "33612"],
    streets: ["Florida", "Nebraska", "Gandy", "Hillsborough", "Fletcher"],
  },
  {
    city: "Jacksonville",
    state: "FL",
    label: "Jacksonville, FL",
    zips: ["32202", "32205", "32207", "32208", "32210"],
    streets: ["Blanding", "Atlantic", "Normandy", "Merrill", "San Juan"],
  },
  {
    city: "Atlanta",
    state: "GA",
    label: "Atlanta, GA",
    zips: ["30303", "30310", "30311", "30314", "30318"],
    streets: ["Peachtree", "Cascade", "Moreland", "Campbellton", "Metropolitan"],
  },
  {
    city: "Dallas",
    state: "TX",
    label: "Dallas, TX",
    zips: ["75204", "75208", "75211", "75216", "75228"],
    streets: ["Jefferson", "Illinois", "Buckner", "Ferguson", "Kiest"],
  },
];

const niches: NicheOption[] = ["Roofer", "Plumber", "HVAC", "Med Spa", "Dentist"];

const nameParts = {
  Roofer: ["Summit", "BluePeak", "Oakline", "Ironclad", "Prime Crest"],
  Plumber: ["TrueFlow", "CopperLine", "Rapid Rooter", "Anchor", "Mainline"],
  HVAC: ["CoolGrid", "AirSure", "Peak Comfort", "SkyTemp", "Northwind"],
  "Med Spa": ["Glowmark", "Luma", "Velvet Skin", "Revive", "Aesthetica"],
  Dentist: ["BrightPath", "Oak Dental", "SmileCore", "Heritage Dental", "Civic Smile"],
};

function pick<T>(list: T[], seed: number) {
  return list[seed % list.length];
}

function range(seed: number, min: number, max: number) {
  const span = max - min + 1;
  return min + (seed % span);
}

function createLeadSeed(marketIndex: number, itemIndex: number): DemoLeadSeed {
  const market = marketSeeds[marketIndex];
  const seed = marketIndex * 43 + itemIndex * 19 + 7;
  const niche = pick(niches, seed);
  const street = pick(market.streets, seed);
  const zip = pick(market.zips, seed + 1);
  const number = 700 + marketIndex * 120 + itemIndex * 9;
  const businessName = `${pick(nameParts[niche], seed)} ${niche}`;
  const hasWebsiteFlag = itemIndex % 3 !== 0;
  const claimedGoogleProfileFlag = itemIndex % 4 !== 0;
  const adsActiveFlag = itemIndex % 5 === 0;
  const reviewCount = range(seed * 3, 2, 58);
  const googleRating = Number((3.3 + ((seed % 17) / 10)).toFixed(1));
  const lowReviewFlag = reviewCount < 18;
  const lowRatingFlag = googleRating < 4.2;
  const yearsInBusiness = range(seed * 5, 1, 18);
  const employeeEstimate = range(seed * 7, 3, niche === "Dentist" ? 28 : 16);

  const baseLead = {
    id: `${slugify(market.city)}-${slugify(niche)}-${itemIndex + 1}`,
    marketSlug: `${slugify(market.city)}-${market.state.toLowerCase()}`,
    businessName,
    niche,
    city: market.city,
    state: market.state,
    zip,
    streetAddress: `${number} ${street} Ave`,
    phone: `(${range(seed, 200, 999)}) ${range(seed * 2, 200, 999)}-${range(seed * 4, 1000, 9999)}`,
    websiteUrl: hasWebsiteFlag ? `https://${slugify(businessName)}.com` : null,
    googleRating,
    reviewCount,
    yearsInBusiness,
    employeeEstimate,
    claimedGoogleProfileFlag,
    hasWebsiteFlag,
    adsActiveFlag,
    lowReviewFlag,
    lowRatingFlag,
    opportunitySignals: [],
    visibilityScore: 0,
    opportunityScore: 0,
    leadScore: 0,
    scoreReasons: [],
    sourceName:
      itemIndex % 2 === 0
        ? "Demo Local Search + GBP Snapshot"
        : "Demo SERP + Web Presence Overlay",
    saved: itemIndex % 11 === 0,
    hidden: itemIndex % 23 === 0,
    tags:
      itemIndex % 7 === 0
        ? ["quick audit", "website gap"]
        : itemIndex % 9 === 0
          ? ["reputation"]
          : [],
    notes:
      itemIndex % 8 === 0
        ? "Strong fit for website + local SEO outreach."
        : "",
  };

  const scoring = scoreBusinessLead(baseLead);

  return {
    ...baseLead,
    ...scoring,
  };
}

export const seededMarkets = marketSeeds.map(({ city, state, label }) => ({
  city,
  state,
  label,
}));

export const seededNiches = ["all", ...niches] as Array<NicheOption | "all">;

export function generateDemoBusinessLeads() {
  const leads: DemoLeadSeed[] = [];

  for (let marketIndex = 0; marketIndex < marketSeeds.length; marketIndex += 1) {
    for (let itemIndex = 0; itemIndex < 20; itemIndex += 1) {
      leads.push(createLeadSeed(marketIndex, itemIndex));
    }
  }

  return leads.sort((a, b) => b.leadScore - a.leadScore);
}

import { z } from "zod";
import { productConfig } from "@/lib/config/product";
import type { LeadFilters } from "@/types/scanner";

const booleanFromString = z
  .union([z.boolean(), z.string()])
  .transform((value) => value === true || value === "true");

const numberFromString = z
  .union([z.number(), z.string()])
  .transform((value) => {
    const parsed = typeof value === "number" ? value : Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  });

export const scanFilterSchema = z.object({
  city: z.string().default(productConfig.defaultFilters.city),
  state: z.string().default(productConfig.defaultFilters.state),
  zip: z.string().default(""),
  niche: z.enum(["all", "Roofer", "Plumber", "HVAC", "Med Spa", "Dentist"]).default(
    productConfig.defaultFilters.niche,
  ),
  minLeadScore: numberFromString.default(productConfig.defaultFilters.minLeadScore),
  noWebsiteOnly: booleanFromString.default(false),
  unclaimedOnly: booleanFromString.default(false),
  lowReviewsOnly: booleanFromString.default(false),
  adsInactiveOnly: booleanFromString.default(false),
  savedOnly: booleanFromString.default(false),
  includeHidden: booleanFromString.default(false),
  minimumReviews: numberFromString.default(0),
  maximumRating: numberFromString.default(5),
});

export function parseFilters(input: Record<string, unknown>): LeadFilters {
  return scanFilterSchema.parse(input);
}

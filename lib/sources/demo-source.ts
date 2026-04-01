import { filterLead } from "@/lib/server/filters";
import { getLeadCatalog } from "@/lib/server/catalog";
import type { LeadSourceAdapter } from "@/lib/sources/types";
import type { LeadFilters } from "@/types/scanner";

export const demoLeadSource: LeadSourceAdapter = {
  key: "demo-local-b2b-source",
  label: "Seeded Demo B2B Source",
  async scan(filters: LeadFilters) {
    const catalog = await getLeadCatalog();
    return catalog.filter((lead) => filterLead(lead, filters));
  },
};

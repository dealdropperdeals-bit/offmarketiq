import type { BusinessLead, LeadFilters } from "@/types/scanner";

export type LeadSourceAdapter = {
  key: string;
  label: string;
  scan: (filters: LeadFilters) => Promise<BusinessLead[]>;
};

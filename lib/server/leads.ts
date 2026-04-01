import { productConfig } from "@/lib/config/product";
import { seededMarkets, seededNiches } from "@/lib/demo/business-leads";
import { prisma } from "@/db/prisma";
import { mapDbLead } from "@/lib/server/catalog";
import { summarizeLeads } from "@/lib/server/filters";
import { ensureLeadSeed } from "@/lib/server/seed";
import { getActiveSourceAdapter } from "@/lib/sources";
import { serializeJson } from "@/lib/utils";
import type { LeadFilters, ScanResponse } from "@/types/scanner";

export { getLeadCatalog } from "@/lib/server/catalog";

export async function runLeadScan(filters: LeadFilters): Promise<ScanResponse> {
  await ensureLeadSeed(prisma);

  const adapter = getActiveSourceAdapter();
  const leads = await adapter.scan(filters);

  return {
    leads,
    summary: summarizeLeads(leads),
    filters,
    adapter: adapter.label,
    generatedAt: new Date().toISOString(),
    markets: seededMarkets,
    niches: seededNiches,
  };
}

export async function getDashboardBootstrap() {
  return runLeadScan(productConfig.defaultFilters);
}

export async function updateLeadSaved(id: string, saved: boolean) {
  const updated = await prisma.lead.update({
    where: { id },
    data: { saved },
  });
  return mapDbLead(updated);
}

export async function updateLeadHidden(id: string, hidden: boolean) {
  const updated = await prisma.lead.update({
    where: { id },
    data: { hidden },
  });
  return mapDbLead(updated);
}

export async function updateLeadNotes(id: string, notes: string) {
  const updated = await prisma.lead.update({
    where: { id },
    data: { notes },
  });
  return mapDbLead(updated);
}

export async function updateLeadTags(id: string, tags: string[]) {
  const updated = await prisma.lead.update({
    where: { id },
    data: { tags: serializeJson(tags.filter(Boolean)) },
  });
  return mapDbLead(updated);
}

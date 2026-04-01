import { NextResponse } from "next/server";
import { productConfig } from "@/lib/config/product";
import { buildLeadCsv } from "@/lib/export/csv";
import { parseFilters } from "@/lib/query";
import { getLeadCatalog, runLeadScan } from "@/lib/server/leads";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filters = parseFilters(Object.fromEntries(searchParams.entries()));
  const scope = searchParams.get("scope") ?? "current";

  const scan = await runLeadScan(filters);
  const leads =
    scope === "saved"
      ? scan.leads.filter((lead) => lead.saved)
      : scope === "all"
        ? await getLeadCatalog()
        : scan.leads;
  const csv = buildLeadCsv(leads);
  const timestamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${productConfig.exportPrefix}-${scope}-${timestamp}.csv"`,
    },
  });
}

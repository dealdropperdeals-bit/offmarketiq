import { NextResponse } from "next/server";
import { parseFilters } from "@/lib/query";
import { runLeadScan } from "@/lib/server/leads";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filters = parseFilters(Object.fromEntries(searchParams.entries()));
  const response = await runLeadScan(filters);

  return NextResponse.json(response);
}

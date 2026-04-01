import { NextResponse } from "next/server";
import { z } from "zod";
import { updateLeadSaved } from "@/lib/server/leads";

const schema = z.object({
  saved: z.boolean(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const body = schema.parse(await request.json());
  const { id } = await context.params;
  const lead = await updateLeadSaved(id, body.saved);

  return NextResponse.json({ lead });
}

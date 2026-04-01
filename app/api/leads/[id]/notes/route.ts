import { NextResponse } from "next/server";
import { z } from "zod";
import { updateLeadNotes } from "@/lib/server/leads";

const schema = z.object({
  notes: z.string(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const body = schema.parse(await request.json());
  const { id } = await context.params;
  const lead = await updateLeadNotes(id, body.notes);

  return NextResponse.json({ lead });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { updateLeadTags } from "@/lib/server/leads";

const schema = z.object({
  tags: z.array(z.string()),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const body = schema.parse(await request.json());
  const { id } = await context.params;
  const lead = await updateLeadTags(id, body.tags);

  return NextResponse.json({ lead });
}

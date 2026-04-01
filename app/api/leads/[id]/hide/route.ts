import { NextResponse } from "next/server";
import { z } from "zod";
import { updateLeadHidden } from "@/lib/server/leads";

const schema = z.object({
  hidden: z.boolean(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const body = schema.parse(await request.json());
  const { id } = await context.params;
  const lead = await updateLeadHidden(id, body.hidden);

  return NextResponse.json({ lead });
}

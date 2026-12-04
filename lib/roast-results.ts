import "server-only";
import { cache } from "react";
import { z } from "zod";
import { roastAIDataSchema } from "@/lib/schemas";
import { createServiceClient } from "@/lib/supabase/server";
import type { RoastPublic } from "@/lib/types";

const roastId = z.uuid();
const publicFields = roastAIDataSchema.pick({
  score: true,
  score_label: true,
  savage_summary: true,
  free_points: true,
});

type RoastResult =
  | { status: "missing" }
  | { status: "incomplete" }
  | { status: "ready"; roast: RoastPublic };

// Faqat egasi (viewerId) ko'ra oladi. Boshqalar va login qilmaganlar uchun "missing".
export const readRoastResult = cache(async (id: string, viewerId: string | null): Promise<RoastResult> => {
  if (!roastId.safeParse(id).success || viewerId === null) return { status: "missing" };

  const { data, error } = await createServiceClient()
    .from("roasts")
    .select("id,url,screenshot_url,ai_data,is_paid,flagged,user_id")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error("Could not read roast result.", { cause: error });
  if (!data || data.flagged === true || data.user_id !== viewerId) return { status: "missing" };
  if (data.ai_data === null) return { status: "incomplete" };

  const isPaid = data.is_paid === true;
  const fields = publicFields.parse(data.ai_data);
  const paidSolution = isPaid
    ? roastAIDataSchema.shape.paid_solution.parse(data.ai_data.paid_solution)
    : null;

  return {
    status: "ready",
    roast: {
      id: data.id,
      url: data.url,
      screenshot_url: data.screenshot_url,
      ...fields,
      is_paid: isPaid,
      paid_solution: paidSolution,
    },
  };
});

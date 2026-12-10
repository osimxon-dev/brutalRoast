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
  | { status: "ready"; roast: RoastPublic; isOwner: boolean };

/**
 * Bepul qism (ball, xulosa, 3 ta fikr) havolasi bor har kimga ochiq: ulashish va OG preview uchun.
 * Pullik qism (paid_solution) faqat is_paid=true VA ko'ruvchi roast egasi bo'lsa qaytadi.
 * viewerId: joriy foydalanuvchi id'si, login qilmagan bo'lsa null.
 */
export const readRoastResult = cache(async (id: string, viewerId: string | null): Promise<RoastResult> => {
  if (!roastId.safeParse(id).success) return { status: "missing" };

  const { data, error } = await createServiceClient()
    .from("roasts")
    .select("id,url,screenshot_url,ai_data,is_paid,flagged,user_id")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error("Could not read roast result.", { cause: error });
  if (!data || data.flagged === true) return { status: "missing" };
  if (data.ai_data === null) return { status: "incomplete" };

  const isPaid = data.is_paid === true;
  const isOwner = viewerId !== null && data.user_id === viewerId;
  const fields = publicFields.parse(data.ai_data);
  const paidSolution =
    isPaid && isOwner ? roastAIDataSchema.shape.paid_solution.parse(data.ai_data.paid_solution) : null;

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
    isOwner,
  };
});

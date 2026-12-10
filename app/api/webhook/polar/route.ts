import { webhooks } from "@polar-sh/sdk/2026-10";
import { z } from "zod";
import { logMetric } from "@/lib/metric";
import { polarConfig } from "@/lib/polar-config";
import { createServiceClient } from "@/lib/supabase/server";

const roastId = z.uuid();

type Outcome = "unlocked" | "locked" | "ignored" | "error";

function respond(status: number, body: string) {
  return new Response(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

/**
 * Polar webhook: faqat imzolangan order.paid va order.refunded roastni o'zgartiradi.
 * Imzo noto'g'ri bo'lsa 403, tanilmagan hodisa 202, bazadagi xatoda 500 (Polar qayta yuboradi).
 * Boshqa mahsulot, metadata yo'q yoki egasi mos kelmasa 202 "ignored".
 */
export async function POST(request: Request) {
  const config = polarConfig();
  if (!config) return respond(503, "Payments are not open yet.");

  const body = await request.text();

  let event: Awaited<ReturnType<typeof webhooks.validateEvent>>;
  try {
    event = await webhooks.validateEvent(body, Object.fromEntries(request.headers), config.webhookSecret);
  } catch (error) {
    if (error instanceof webhooks.PolarWebhookVerificationError) return respond(403, "Invalid signature.");
    if (error instanceof webhooks.PolarWebhookUnknownTypeError) return respond(202, "Ignored.");
    if (error instanceof webhooks.PolarWebhookError) return respond(400, "Invalid payload.");
    return respond(500, "Unable to process the event.");
  }

  if (event.type !== "order.paid" && event.type !== "order.refunded") return respond(202, "Ignored.");

  const startedAt = Date.now();
  const done = (status: Outcome, roast: string | undefined, http: number, text: string) => {
    logMetric({ service: "polar", op: event.type, status, durationMs: Date.now() - startedAt, roast_id: roast });
    return respond(http, text);
  };

  const order = event.data;
  const roast = roastId.safeParse(order.metadata?.roast_id);
  const userId = order.metadata?.user_id;
  if (order.product_id !== config.productId || !roast.success || typeof userId !== "string") {
    return done("ignored", undefined, 202, "Ignored.");
  }
  const id = roast.data;

  const externalId = order.customer?.external_id;
  if (externalId != null && externalId !== userId) return done("ignored", id, 202, "Ignored.");

  const supabase = createServiceClient();
  const { data: row, error: readError } = await supabase.from("roasts").select("user_id").eq("id", id).maybeSingle();
  if (readError) return done("error", id, 500, "Unable to process the event.");
  if (!row || row.user_id !== userId) return done("ignored", id, 202, "Ignored.");

  if (event.type === "order.paid") {
    const { error } = await supabase
      .from("roasts")
      .update({ is_paid: true })
      .eq("id", id)
      .eq("is_paid", false)
      .not("ai_data", "is", null);
    if (error) return done("error", id, 500, "Unable to process the event.");
    return done("unlocked", id, 200, "OK.");
  }

  const fullRefund = order.status === "refunded" || order.refundable_amount === 0;
  if (!fullRefund) return done("ignored", id, 202, "Ignored.");

  const { error } = await supabase.from("roasts").update({ is_paid: false }).eq("id", id).eq("is_paid", true);
  if (error) return done("error", id, 500, "Unable to process the event.");
  return done("locked", id, 200, "OK.");
}

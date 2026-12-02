import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getLemonSqueezySettings } from "@/lib/lemonsqueezy";
import { createServiceClient } from "@/lib/supabase/server";

const eventSchema = z.object({
  meta: z.object({ event_name: z.string(), custom_data: z.unknown().optional() }),
  data: z.unknown().optional(),
});

const orderSchema = z.object({
  type: z.literal("orders"),
  attributes: z.object({
    store_id: z.number().int().positive(),
    status: z.string(),
    test_mode: z.boolean(),
    first_order_item: z.object({ variant_id: z.number().int().positive() }),
  }),
});

const customDataSchema = z.object({ roast_id: z.uuid() });

function received() {
  return NextResponse.json({ received: true });
}

export async function POST(request: Request) {
  const settings = getLemonSqueezySettings();
  if (!settings) {
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  }

  const signature = request.headers.get("x-signature");
  if (!signature || !/^[a-f0-9]{64}$/i.test(signature)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  const rawBody = Buffer.from(await request.arrayBuffer());
  const digest = createHmac("sha256", settings.secret).update(rawBody).digest();
  if (!timingSafeEqual(digest, Buffer.from(signature, "hex"))) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody.toString("utf8"));
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const event = eventSchema.safeParse(body);
  if (!event.success) {
    return NextResponse.json({ error: "Invalid webhook event." }, { status: 400 });
  }
  if (event.data.meta.event_name !== "order_created") return received();

  const order = orderSchema.safeParse(event.data.data);
  if (!order.success) {
    return NextResponse.json({ error: "Invalid order." }, { status: 400 });
  }

  const { store_id, status, test_mode, first_order_item } = order.data.attributes;
  if (
    status !== "paid" ||
    test_mode !== settings.testMode ||
    store_id !== settings.storeId ||
    first_order_item.variant_id !== settings.variantId
  ) {
    return received();
  }

  const customData = customDataSchema.safeParse(event.data.meta.custom_data);
  if (!customData.success) {
    return NextResponse.json({ error: "Invalid roast ID." }, { status: 400 });
  }

  try {
    const { error } = await createServiceClient()
      .from("roasts")
      .update({ is_paid: true })
      .eq("id", customData.data.roast_id)
      .eq("is_paid", false)
      .not("ai_data", "is", null);

    if (error) throw error;
    return received();
  } catch {
    return NextResponse.json({ error: "Could not unlock the report." }, { status: 500 });
  }
}

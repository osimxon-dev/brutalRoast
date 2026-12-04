import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseOrigin } from "@/lib/supabase/url";

export function createServiceClient() {
  const url = supabaseOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env o'rnatilmagan");
  return createClient(url, key, { auth: { persistSession: false } });
}

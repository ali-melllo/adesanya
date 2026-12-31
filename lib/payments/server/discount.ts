import { PaymentError } from "@/lib/payments/server/errors";
import { db } from "@/lib/supabase/server";

export async function discountPercent(input: unknown): Promise<number> {
  if (!input) return 0;
  const code = String(input).trim().toUpperCase();
  const { data: d } = await db().from("discounts").select("*").eq("code", code).maybeSingle();
  const invalid = new PaymentError("invalid_request", "That discount code isn’t valid.");
  if (!d || !d.active || (d.expires_at && Date.parse(d.expires_at) < Date.now())) throw invalid;
  if (d.max_uses !== null) {
    const { count } = await db().from("orders").select("id", { count: "exact", head: true }).eq("status", "paid").eq("data->>discount", code);
    if ((count ?? 0) >= d.max_uses) throw invalid;
  }
  return d.percent;
}

import type { ServerOrder } from "@/lib/payments/server/store";
import { db } from "@/lib/supabase/server";

/** Safe to retry: codes are reserved once, and the email has an idempotency key. */
export async function onOrderPaid(order: ServerOrder): Promise<void> {
  const { data, error } = await db().rpc("claim_stock", { p_order: order.id, p_items: order.items });
  if (error) throw error;
  const names = new Map(order.items.map((i) => [i.productId, i.name]));
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": order.id },
    body: JSON.stringify({
      from: process.env.FROM_EMAIL, to: order.email, subject: "Your adesanya order",
      text: (data as { product_id: string; secret: string }[]).map((s) => `${names.get(s.product_id)}: ${s.secret}`).join("\n"),
    }),
  });
  if (!res.ok) throw new Error(`Email failed: ${res.status}`);
}

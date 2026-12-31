import { createClient } from "@supabase/supabase-js";
import type { Product } from "@/lib/data/products";

/** Server only: the service role key bypasses RLS. */
export function db() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env vars are missing");
  return createClient(url, key, {
    auth: { persistSession: false },
    // Prices and stock must never come from the Next.js data cache.
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function toProduct(r: any): Product {
  return { id: r.id, name: r.name, description: r.description, category: r.category, price: r.price_cents / 100,
    originalPrice: r.original_price_cents ? r.original_price_cents / 100 : undefined, image: r.image,
    rating: Number(r.rating), reviews: r.reviews, inStock: r.in_stock, delivery: r.delivery,
    badge: r.badge ?? undefined, highlights: r.highlights ?? undefined, maxQuantity: r.max_quantity ?? undefined };
}

export async function findProduct(id: string) {
  const { data, error } = await db().from("products").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? toProduct(data) : undefined;
}

export async function findRelated(category: string, excludeId: string) {
  const { data, error } = await db().from("products").select("*").eq("category", category).neq("id", excludeId).limit(4);
  if (error) throw error;
  return data.map(toProduct);
}

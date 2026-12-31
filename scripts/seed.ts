import { createClient } from "@supabase/supabase-js";
import { DEMO_PRODUCTS } from "../lib/data/products";

const sb = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const cents = (n?: number) => (n ? Math.round(n * 100) : null);
sb.from("products").upsert(DEMO_PRODUCTS.map((p) => ({
  id: p.id, name: p.name, description: p.description, category: p.category, price_cents: cents(p.price),
  original_price_cents: cents(p.originalPrice), image: p.image, rating: p.rating, reviews: p.reviews,
  in_stock: p.inStock, delivery: p.delivery, badge: p.badge ?? null, highlights: p.highlights ?? null,
  max_quantity: p.maxQuantity ?? null,
}))).then(({ error }) => { if (error) throw error; console.log("seeded", DEMO_PRODUCTS.length); });

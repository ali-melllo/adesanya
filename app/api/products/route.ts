import { NextResponse } from "next/server";
import { db, toProduct } from "@/lib/supabase/server";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const page = Math.max(1, Math.trunc(Number(q.get("page"))) || 1);
  const limit = Math.min(100, Math.max(1, Math.trunc(Number(q.get("limit"))) || 12));
  let query = db().from("catalog").select("*", { count: "exact" });
  const category = q.get("category");
  const sort = q.get("sort");
  if (sort === "discount") query = query.gt("discount_pct", 0);
  if (category) query = query.eq("category", category);
  const { data, count, error } = await (sort ? query.order(sort === "discount" ? "discount_pct" : "sold", { ascending: false }) : query).order("id").range((page - 1) * limit, page * limit - 1);
  if (error) return NextResponse.json({ error: { message: "Couldn’t load products." } }, { status: 500 });
  return NextResponse.json({ items: data.map(toProduct), total: count ?? 0 },
    { headers: { "Cache-Control": "no-store" } });
}

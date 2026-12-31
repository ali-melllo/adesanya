import { StatBoard } from "@/components/sections/stat-board";
import { db } from "@/lib/supabase/server";

export async function StatsSection() {
  const [{ data }, { count: members }, { data: decks }] = await Promise.all([
    db().from("catalog").select("category,discount_pct").limit(1000),
    db().from("users").select("*", { count: "exact", head: true }),
    db().from("home_cards").select("id:category_id,label,color_from,color_to,icons").eq("active", true).order("position"),
  ]);
  const rows = data ?? [];
  const counts: Record<string, number> = {};
  for (const r of rows) counts[r.category] = (counts[r.category] ?? 0) + 1;
  return (
    <section aria-label="Marketplace statistics" className="container-page relative z-20 -mt-38 mb-8 md:-mt-22">
      <StatBoard products={rows.length} members={members ?? 0} discount={Math.max(0, ...rows.map((r) => r.discount_pct))} counts={counts} decks={decks ?? []} />
    </section>
  );
}

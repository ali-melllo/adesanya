import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";
import { db } from "@/lib/supabase/server";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let ids: string[] = [];
  try {
    const { data } = await db().from("products").select("id").limit(5000);
    ids = (data ?? []).map((p) => p.id);
  } catch {}
  return ["", "/shop", "/offers", "/roadmap", "/faq", "/privacy", "/terms", ...ids.map((id) => `/shop/${id}`)].map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly" }));
}

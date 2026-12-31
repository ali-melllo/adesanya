import { checkPassword, getUserId, hashPassword, startSession } from "@/lib/auth";
import { PaymentError } from "@/lib/payments/server/errors";
import { handle, limit, readJson } from "@/lib/payments/server/http";
import { db } from "@/lib/supabase/server";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";
const PAGE = 10;

export async function GET(req: Request) {
  return handle(async () => {
    const id = await getUserId();
    if (!id) return { user: null };
    const page = Math.max(1, Math.trunc(Number(new URL(req.url).searchParams.get("page"))) || 1);
    const { data: user } = await db().from("users").select("username,created_at").eq("id", id).single();
    const { data: rows, count, error } = await db().from("orders").select("data", { count: "exact" })
      .eq("user_id", id).order("created_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
    if (error) throw error;
    const { data: codes } = await db().from("stock").select("order_id,secret").in("order_id", rows.map((r) => r.data.id));
    const { data: paid } = await db().from("orders").select("data->totalUsdCents").eq("user_id", id).eq("status", "paid");
    return {
      user, pages: Math.max(1, Math.ceil((count ?? 0) / PAGE)),
      spentCents: (paid ?? []).reduce((t, r) => t + Number(r.totalUsdCents), 0), paidCount: paid?.length ?? 0,
      orders: rows.map(({ data: o }) => ({ id: o.id, status: o.status, name: o.productName, cents: o.totalUsdCents, createdAt: o.createdAt, wallet: o.walletAddress, txHash: o.payment?.txHash,
        codes: (codes ?? []).filter((c) => c.order_id === o.id).map((c) => c.secret) })),
    };
  });
}

export async function POST(req: Request) {
  return handle(async () => {
    await limit(req, "auth", 8);
    const b = ((await readJson(req)) ?? {}) as { mode?: string; username?: string; password?: string };
    const username = String(b.username ?? "").trim().toLowerCase(), password = String(b.password ?? "");
    if (!/^[a-z0-9_]{3,20}$/.test(username) || password.length < 8 || password.length > 128)
      throw new PaymentError("invalid_request", "Use a 3–20 character username (letters, numbers, _) and a password of 8+ characters.");
    if ((process.env.SESSION_SECRET?.length ?? 0) < 32) throw new PaymentError("not_configured", "Set SESSION_SECRET (32+ characters) in .env and restart.", 503);
    if (b.mode === "register") {
      const { data, error } = await db().from("users").insert({ username, password_hash: hashPassword(password) }).select("id").single();
      if (error && error.code !== "23505") throw error;
      if (error) throw new PaymentError("conflict", "That username is taken.", 409);
      await startSession(data.id);
    } else {
      const { data } = await db().from("users").select("id,password_hash").eq("username", username).maybeSingle();
      if (!data || !checkPassword(password, data.password_hash)) throw new PaymentError("invalid_request", "Wrong username or password.", 401);
      await startSession(data.id);
    }
    return { ok: true };
  });
}

export async function DELETE() {
  return handle(async () => { (await cookies()).delete("session"); return { ok: true }; });
}

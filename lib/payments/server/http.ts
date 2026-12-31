import { NextResponse } from "next/server";
import { db } from "@/lib/supabase/server";
import { PaymentError } from "@/lib/payments/server/errors";

const headers = { "Cache-Control": "no-store" };

export async function handle<T>(fn: () => Promise<T>): Promise<NextResponse> {
  try {
    return NextResponse.json(await fn(), { headers });
  } catch (error) {
    if (error instanceof PaymentError) {
      return NextResponse.json({ error: { code: error.code, message: error.message } }, { status: error.status, headers });
    }
    console.error("[payments] unexpected error", error);
    return NextResponse.json({ error: { code: "internal", message: process.env.NODE_ENV === "production" ? "Something went wrong. Please try again." : String((error as { message?: unknown }).message ?? error) } }, { status: 500, headers });
  }
}

export async function limit(req: Request, name: string, max: number) {
  // Trust this header only behind a proxy that sets it (e.g. Vercel).
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const { data, error } = await db().rpc("hit", { p_key: `${name}:${ip}`, p_max: max, p_secs: 60 });
  if (error) throw error;
  if (!data) throw new PaymentError("conflict", "Too many requests. Wait a minute and try again.", 429);
}

export const readJson = (req: Request): Promise<unknown> => req.json().catch(() => null);

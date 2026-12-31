import { getUserId } from "@/lib/auth";
import { handle, limit, readJson } from "@/lib/payments/server/http";
import { applyDiscount, toPublicOrder } from "@/lib/payments/server/orders";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  return handle(async () => {
    await limit(req, "discount", 10);
    const body = (await readJson(req)) as { code?: unknown } | null;
    return { order: toPublicOrder(await applyDiscount(id, body?.code, await getUserId())) };
  });
}

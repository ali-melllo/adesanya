import { getUserId } from "@/lib/auth";
import { PaymentError } from "@/lib/payments/server/errors";
import { handle, limit, readJson } from "@/lib/payments/server/http";
import { quoteOrder, toPublicOrder } from "@/lib/payments/server/orders";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  return handle(async () => {
    await limit(req, "quote", 20);
    if (!(await getUserId())) throw new PaymentError("invalid_request", "Log in to pay.", 401);
    const body = (await readJson(req)) as { currency?: unknown } | null;
    return { order: toPublicOrder(await quoteOrder(id, body?.currency)) };
  });
}

import { getUserId } from "@/lib/auth";
import { handle, limit, readJson } from "@/lib/payments/server/http";
import { createOrder, toPublicOrder } from "@/lib/payments/server/orders";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  return handle(async () => {
    await limit(req, "create", 5);
    return { order: toPublicOrder(await createOrder(await readJson(req), await getUserId())) };
  });
}

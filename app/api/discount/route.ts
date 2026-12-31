import { discountPercent } from "@/lib/payments/server/discount";
import { handle, limit } from "@/lib/payments/server/http";

export async function GET(req: Request) {
  return handle(async () => {
    await limit(req, "discount", 10);
    return { percent: await discountPercent(new URL(req.url).searchParams.get("code")) };
  });
}

import { db } from "@/lib/supabase/server";
import type { Order } from "@/lib/payments/types";

/** Internal order: the public Order plus the full email. */
export type ServerOrder = Omit<Order, "emailMasked"> & { email: string };

export interface OrderStore {
  get(id: string): Promise<ServerOrder | undefined>;
  save(order: ServerOrder): Promise<void>;
  /** Atomically reserve a tx hash for one order. Returns false if another order already owns it. */
  claimTxHash(hash: string, orderId: string): Promise<boolean>;
}

export const orderStore: OrderStore = {
  async get(id) {
    const { data, error } = await db().from("orders").select("data").eq("id", id).maybeSingle();
    if (error) throw error;
    return data?.data as ServerOrder | undefined;
  },
  async save(order) {
    const { error } = await db().from("orders").upsert({ id: order.id, status: order.status, data: order });
    if (error) throw error;
  },
  async claimTxHash(hash, orderId) {
    const { error } = await db().from("tx_claims").insert({ tx_hash: hash, order_id: orderId });
    if (!error) return true;
    if (error.code !== "23505") throw error;
    const { data } = await db().from("tx_claims").select("order_id").eq("tx_hash", hash).single();
    return data?.order_id === orderId;
  },
};

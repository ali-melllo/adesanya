"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getApiErrorMessage, useApplyDiscountMutation } from "@/lib/features/orders/orders-api";

export function DiscountBox({ id, applied }: { id: string; applied?: string }) {
  const [code, setCode] = useState("");
  const [apply, { error, isLoading }] = useApplyDiscountMutation();
  return (
    <form className="space-y-1" onSubmit={(e) => { e.preventDefault(); apply({ id, code }); }}>
      <div className="flex gap-2 pr-8">
        <input aria-label="Discount code" placeholder="Discount code" value={code} onChange={(e) => setCode(e.target.value)} className="h-10 min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 text-sm" />
        <Button type="submit" variant="outline" disabled={isLoading}>Apply</Button>
      </div>
      {applied ? <p className="text-xs text-green">{applied} applied</p> : null}
      {error ? <p role="alert" className="text-xs text-primary">{getApiErrorMessage(error)}</p> : null}
    </form>
  );
}

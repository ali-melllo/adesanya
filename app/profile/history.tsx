"use client";
import { Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Me } from "@/lib/features/auth/auth-api";
import { formatCents, shortAddress } from "@/lib/format";

export function CopyChip({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" aria-label={`Copy ${label}`} onClick={async () => { try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); } catch {} }}
      className="inline-flex max-w-full items-center gap-1 rounded-full bg-surface-2 px-2 py-1 font-mono text-[11px]">
      <span className="truncate">{label === "code" ? value : shortAddress(value as `0x${string}`)}</span>{done ? <Check className="size-3 shrink-0 text-green" /> : <Copy className="size-3 shrink-0" />}
    </button>
  );
}

export function History({ orders }: { orders: Me["orders"] }) {
  return (
    <ul className="mt-3 divide-y divide-border rounded-2xl border border-border bg-surface">
      {orders.map((o) => (
        <li key={o.id} className="space-y-1 px-4 py-3">
          <Link href={`/orders/${o.id}`} className="flex items-center gap-3 text-sm">
            <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${o.status === "paid" ? "bg-green" : o.status === "failed" || o.status === "expired" ? "bg-primary" : "bg-amber-400"}`} />
            <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{o.name}</span><span className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleDateString("en-US")}, {o.status}</span></span>
            <span className="font-display font-bold">{formatCents(o.cents)}</span>
          </Link>
          <div className="flex flex-wrap gap-2 pl-5"><CopyChip value={o.wallet} label="wallet" />{o.codes.map((c) => <CopyChip key={c} value={c} label="code" />)}</div>
        </li>
      ))}
    </ul>
  );
}

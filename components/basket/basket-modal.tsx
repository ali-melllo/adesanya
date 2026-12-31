"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useCheckCodeMutation } from "@/lib/features/auth/auth-api";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { LoginGate } from "@/components/ui/login-gate";
import { useGetProductsQuery } from "@/lib/features/products/products-api";
import { Button } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { useWallet } from "@/components/wallet/wallet-context";
import { basket } from "@/lib/features/basket/basket-slice";
import { getApiErrorMessage, useCreateOrderMutation } from "@/lib/features/orders/orders-api";
import { formatPrice } from "@/lib/format";
import type { RootState } from "@/lib/store";

export function BasketModal() {
  const close = () => dispatch(basket.setOpen(false));
  const [code, setCode] = useState("");
  const [percent, setPercent] = useState(0);
  const [check, { error: codeError }] = useCheckCodeMutation();
  const items = useSelector((s: RootState) => s.basket.items);
  const dispatch = useDispatch();
  const open = useSelector((s: RootState) => s.basket.open);
  const { data: live } = useGetProductsQuery({ page: 1, limit: 100 }, { skip: !open });
  useEffect(() => { if (live) dispatch(basket.sync(live.items)); }, [live, dispatch]);
  const router = useRouter();
  const wallet = useWallet();
  const [create, { isLoading, error }] = useCreateOrderMutation();
  const [email, setEmail] = useState("");
  const total = items.reduce((t, i) => t + i.price * i.quantity, 0);

  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallet.isConnected) return wallet.openModal();
    if (!wallet.isCorrectChain) return void wallet.switchToTargetChain();
    if (!wallet.address || wallet.chainId === null) return;
    const res = await create({ email, walletAddress: wallet.address, code: percent ? code : undefined, chainId: wallet.chainId,
      items: items.map((i) => ({ productId: i.id, quantity: i.quantity })) });
    if ("data" in res && res.data) { dispatch(basket.hydrate([])); close(); router.push(`/orders/${res.data.id}`); }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => dispatch(basket.setOpen(o))}>
      <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto">
      <DialogTitle>Basket</DialogTitle>
      {!items.length ? <p className="mt-3">Your basket is empty. <Link href="/shop" onClick={close} className="text-primary underline">Explore the shop</Link></p> : <>
      <ul className="mt-6 space-y-3">
        {items.map((i) => (
          <li key={i.id} className="flex items-center gap-3 rounded-xl border border-border p-3">
            <Media src={i.image} alt={i.name} sizes="64px" className="size-16 shrink-0 rounded-lg" />
            <span className="flex-1 text-sm">{i.name}<br />{formatPrice(i.price)}</span>
            <input type="number" aria-label={`Quantity of ${i.name}`} min={1} max={i.max} value={i.quantity}
              onChange={(e) => dispatch(basket.setQuantity({ id: i.id, quantity: Math.trunc(Number(e.target.value)) || 1 }))}
              className="w-16 rounded-lg border border-border bg-surface p-2" />
            <Button variant="ghost" size="sm" onClick={() => dispatch(basket.remove(i.id))}>Remove</Button>
          </li>
        ))}
      </ul>
      <form onSubmit={pay} className="mt-6 space-y-3">
        <div className="flex gap-2">
          <input aria-label="Discount code" placeholder="Discount code" value={code} onChange={(e) => { setCode(e.target.value); setPercent(0); }} className="h-10 flex-1 rounded-lg border border-border bg-surface px-3" />
          <Button type="button" variant="outline" onClick={async () => { const r = await check(code); setPercent("data" in r && r.data ? r.data.percent : 0); }}>Apply</Button>
        </div>
        {codeError ? <p role="alert" className="text-sm text-primary">{getApiErrorMessage(codeError)}</p> : null}
        <div className="sticky -bottom-6 space-y-2 bg-background py-3">
        <p className="text-lg font-bold">Total {formatPrice(Math.round(total * (100 - percent)) / 100)}{percent ? ` (${percent}% off)` : ""}</p>
        <input type="email" required aria-label="Delivery email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-10 w-full rounded-lg border border-border bg-surface px-3" />
        <label className="flex gap-2 text-xs"><input type="checkbox" required />
          <span>I agree to the <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</span></label>
        <LoginGate onNavigate={close}><Button type="submit" className="w-full" disabled={isLoading}>
          {!wallet.isConnected ? "Connect wallet" : !wallet.isCorrectChain ? "Switch network" : "Continue to payment"}
        </Button></LoginGate>
        </div>
        {error ? <p role="alert" className="text-sm text-primary">{getApiErrorMessage(error)}</p> : null}
      </form>
      </>}
      </DialogContent>
    </Dialog>
  );
}

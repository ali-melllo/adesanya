"use client";
import { ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { basket, type BasketItem } from "@/lib/features/basket/basket-slice";
import type { RootState } from "@/lib/store";

export function BasketLink() {
  const n = useSelector((s: RootState) => s.basket.items.reduce((t, i) => t + i.quantity, 0));
  const dispatch = useDispatch();
  return (
    <button type="button" onClick={() => dispatch(basket.setOpen(true))} aria-label={`Basket, ${n} items`} className="relative p-2">
      <ShoppingBag className="size-5" aria-hidden="true" />
      {n > 0 ? <span className="absolute -right-1 -top-1 rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">{n}</span> : null}
    </button>
  );
}

export function AddToBasket({ item, disabled, className = "mt-4" }: { item: Omit<BasketItem, "quantity">; disabled?: boolean; className?: string }) {
  const dispatch = useDispatch();
  return <Button variant="outline" size="sm" className={`relative z-10 ${className}`} disabled={disabled} onClick={() => { dispatch(basket.add(item)); dispatch(basket.setOpen(true)); }}>Add to basket</Button>;
}

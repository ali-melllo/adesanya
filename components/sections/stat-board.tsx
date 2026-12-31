"use client";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface Board { products: number; members: number; discount: number; counts: Record<string, number>; decks: Deck[] }

export interface Deck { id: string; label: string; color_from: string; color_to: string; icons: string[] }

/** Each category is a small card deck that shuffles itself, so it moves without any hover. */
export function StatBoard({ products, members, discount, counts, decks }: Board) {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setTick((v) => v + 1), 700);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <div className="flex h-76 flex-col gap-2 rounded-[2rem] border border-border bg-background/95 p-3 shadow-2xl md:h-44">
      <p className="flex justify-center gap-4 text-xs font-semibold md:gap-8">
        <span><b className="font-display text-sm text-primary">{products}</b> products</span>
        <span><b className="font-display text-sm text-primary">{members}</b> members</span>
        {discount > 0 ? <span>up to <b className="font-display text-sm text-primary">{discount}%</b> off</span> : null}
      </p>
      <ul className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-2 md:grid-cols-6 md:grid-rows-1">
        {decks.map(({ id, label, color_from, color_to, icons }, d) => {
          // One deck deals at a time, rolling across the board.
          const top = Math.floor((tick + 5 - d) / 6) % Math.max(1, icons.length);
          return (
            <m.li key={id} initial={{ opacity: 0, y: 30, rotate: d % 2 ? 8 : -8 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} whileTap={{ scale: 0.9, rotate: -4 }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: d * 0.08 }} className="min-h-0">
              <Link href={`/shop?category=${id}`} style={{ backgroundImage: `linear-gradient(to bottom, ${color_from}, ${color_to})` }} className={`relative flex h-full flex-col items-center justify-between overflow-hidden rounded-2xl p-2 ring-1 ring-border`}>
                <AnimatePresence initial={false}>
                  <m.span key={top} className="absolute inset-x-1 bottom-7 top-1 grid place-items-center" initial={{ y: 40, scale: 0.5, opacity: 0 }} animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }} exit={{ x: 60, y: -30, rotate: 35, opacity: 0 }} transition={{ type: "spring", stiffness: 240, damping: 18 }}>
                    <img src={icons[top]} alt="" className="absolute size-full object-contain p-1 drop-shadow-[0_8px_10px_rgb(0_0_0/0.35)]" />
                  </m.span>
                </AnimatePresence>
                <span className="absolute inset-x-0 bottom-0 bg-background/85 py-1 text-center text-[11px] font-bold leading-tight backdrop-blur">{label}<span className="block text-[10px] font-medium text-muted-foreground">{counts[id] ?? 0} items</span></span>
              </Link>
            </m.li>
          );
        })}
      </ul>
    </div>
  );
}

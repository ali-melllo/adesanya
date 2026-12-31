"use client";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Media } from "@/components/ui/media";
import { CATEGORY_BY_ID, type Product } from "@/lib/data/products";
import { useGetProductsQuery } from "@/lib/features/products/products-api";
import { formatPrice } from "@/lib/format";

/** The front card: foil border, moving shine, and layers that float at different depths. */
function Face({ p, front }: { p: Product; front: boolean }) {
  const off = p.originalPrice && p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  return (
    <div className="relative h-full overflow-hidden rounded-[2rem] p-[2px] shadow-[0_30px_60px_-12px_rgb(40_0_20/0.7)] [transform-style:preserve-3d]">
      <m.span aria-hidden="true" className="absolute -inset-1/2 bg-[conic-gradient(#fff,#ff5fb0,#7c5cff,#33d6ff,#fff3a0,#fff)]" animate={front ? { rotate: 360 } : { rotate: 0 }} transition={front ? { repeat: Infinity, ease: "linear", duration: 6 } : { duration: 0.3 }} />
      <div className="relative flex h-full flex-col rounded-[calc(2rem-2px)] bg-white p-2.5 text-zinc-900 dark:bg-zinc-950 dark:text-white">
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl bg-linear-to-br from-primary/30 to-blue/30">
          <Media src={p.image} alt={p.name} sizes="260px" className="size-full" />
          {front ? <m.span aria-hidden="true" className="absolute inset-y-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/50 to-transparent" animate={{ left: ["-50%", "140%"] }} transition={{ repeat: Infinity, duration: 1.4, repeatDelay: 2 }} /> : null}
          {off > 0 ? <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-1 text-[11px] font-black text-white">-{off}%</span> : null}
          <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur">{CATEGORY_BY_ID[p.category].label}</span>
        </div>
        <div className="px-1.5 pb-1 pt-2.5 [transform:translateZ(30px)]">
          <p className="truncate font-display text-sm font-extrabold md:text-base">{p.name}</p>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-display text-xl font-black">{formatPrice(p.price)}</span>
            {p.rating > 0 ? <span className="flex items-center gap-1 text-xs"><Star className="size-3 fill-amber-400 text-amber-400" />{p.rating}</span> : null}
            <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-red-600 to-primary text-white"><ArrowUpRight className="size-4" /></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroDeck() {
  const { data, isError } = useGetProductsQuery({ page: 1, limit: 6, sort: "popular" });
  const items = data?.items ?? [];
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  const dragged = useRef(false);
  const n = items.length;
  const move = (d: number) => setAt((v) => (v + d + n) % n);
  useEffect(() => {
    if (reduce || hold || n < 2) return;
    const t = setInterval(() => setAt((v) => (v + 1) % n), 3200);
    return () => clearInterval(t);
  }, [reduce, hold, n]);

  const px = useMotionValue(0), py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 });
  const box = "relative mx-auto h-[21rem] w-full max-w-md md:h-[27rem]";
  const card = "absolute left-1/2 top-3 -ml-[6.5rem] h-[18.5rem] w-52 md:-ml-32 md:h-96 md:w-64";

  if (isError || (data && !n)) return <div className={`${box} grid place-items-center text-center text-sm text-white`}><Link href="/shop" className="underline">Browse the shop</Link></div>;
  if (!data) return <div className={box} role="status" aria-label="Loading products"><div className={`${card} shimmer rounded-[2rem]`} /></div>;

  return (
    <div className={`${box} touch-pan-y select-none [-webkit-tap-highlight-color:transparent] [perspective:1100px] [&_img]:pointer-events-none`} onPointerEnter={() => setHold(true)}
      onPointerLeave={() => { setHold(false); px.set(0); py.set(0); }}
      onPointerMove={(e) => { if (reduce || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5); }}>
      <m.div className="size-full [transform-style:preserve-3d]" style={{ rotateX: rx, rotateY: ry }}
        onPanStart={() => { dragged.current = true; }}
        onPanEnd={(_, i) => { if (Math.abs(i.offset.x) > 40) move(i.offset.x < 0 ? 1 : -1); setTimeout(() => { dragged.current = false; }, 0); }}>
        {items.map((p, i) => {
          let o = (i - at + n) % n;
          if (o > n / 2) o -= n;
          const far = Math.abs(o), front = o === 0;
          return (
            <m.div key={p.id} className={card} style={{ zIndex: 10 - far }}
              initial={reduce ? false : { opacity: 0, y: 160, rotateX: 45, scale: 0.6, filter: "blur(24px)" }}
              animate={{ opacity: far > 2 ? 0 : 1, x: `${o * 46}%`, y: 0, z: -far * 160, rotateY: o * -28, rotateX: 0, scale: 1, filter: `blur(${far * 1.5}px)` }}
              transition={{ type: "spring", stiffness: 90, damping: 17, delay: reduce ? 0 : far * 0.08 }}>
              <m.div className="size-full [transform-style:preserve-3d]" animate={front && !reduce ? { y: [0, -9, 0] } : { y: 0 }} transition={front ? { repeat: Infinity, duration: 3.2, ease: "easeInOut" } : undefined}>
                <Link href={`/shop/${p.id}`} draggable={false} tabIndex={far > 2 ? -1 : 0} aria-label={front ? `View ${p.name}` : `Show ${p.name}`} className={`block size-full [transform-style:preserve-3d] ${far > 2 ? "pointer-events-none" : ""}`}
                  onClick={(e) => { if (dragged.current) e.preventDefault(); else if (!front) { e.preventDefault(); setAt(i); } }}>
                  <Face p={p} front={front} />
                </Link>
              </m.div>
            </m.div>
          );
        })}
      </m.div>
      <div className="absolute inset-x-0 -bottom-4 z-20 flex justify-center gap-1.5">
        <AnimatePresence>
          {items.map((p, i) => <m.button key={p.id} type="button" aria-label={`Show ${p.name}`} aria-current={i === at} onClick={() => setAt(i)} className="h-2 rounded-full bg-white" animate={{ width: i === at ? 26 : 8, opacity: i === at ? 1 : 0.5 }} />)}
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { STEPS } from "./steps";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { milestones } from "@/lib/data/landing-page";

const label = { completed: "Shipped", "in-progress": "Cooking now", upcoming: "Up next" };
const tints = ["bg-primary text-white", "bg-amber-300 text-black", "bg-sky-300 text-black", "bg-lime-300 text-black", "bg-violet-300 text-black"];
const Mascot = ({ className }: { className: string }) => (
  <m.img src="/images/mascot/mascot.webp" alt="" className={className} animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }} transition={{ repeat: Infinity, duration: 3.5 }} />
);

/** One pinned stage: scrolling ticks off a card's steps, then the next card lands on top in 3D. */
function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ card: 0, done: 0 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.2", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const pos = Math.min(v * milestones.length, milestones.length - 0.001);
    const card = Math.max(0, Math.floor(pos));
    const count = STEPS[milestones[card]!.id]?.length ?? 0;
    // All steps are ticked at 75% of a card's scroll, leaving a pause before the next one.
    setAt({ card, done: Math.min(count, Math.floor(((pos - card) / 0.75) * count)) });
  });
  const current = milestones[at.card]!;
  return (
    <div ref={ref} className="container-page relative mt-12 max-w-5xl" style={{ height: `${milestones.length * 170}dvh` }}>
      <div className="sticky top-20 flex h-[calc(100dvh-11.5rem)] flex-col gap-4 md:top-24 md:grid md:h-[calc(100dvh-8rem)] md:grid-cols-2 md:items-center md:gap-10">
        <ol className="relative mt-8 h-56 shrink-0 [perspective:1200px] md:mt-0 md:h-104">
          {milestones.map((s, i) => {
            const depth = at.card - i;
            return (
              <m.li key={s.id} aria-current={depth === 0 ? "step" : undefined} className={`absolute inset-0 flex origin-top flex-col justify-between rounded-[2.5rem] p-6 shadow-[0_-12px_40px_rgb(0_0_0/0.35)] md:p-10 ${tints[i % tints.length]}`}
                style={{ zIndex: i }} initial={false}
                animate={depth < 0 ? { y: "130%", rotateX: -45, scale: 1.08, opacity: 0 } : { y: -depth * 14, rotateX: depth ? 6 : 0, scale: 1 - depth * 0.06, opacity: depth > 3 ? 0 : 1 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}>
                <div className="flex items-start justify-between"><span className="font-display text-5xl font-black opacity-40">0{i + 1}</span><span className="rounded-full bg-black/80 px-3 py-1 text-xs font-bold text-white">{label[s.status]}</span></div>
                <div><h2 className="font-display text-2xl font-black md:text-5xl">{s.title}</h2><p className="mt-1 text-sm">{s.description}</p></div>
              </m.li>
            );
          })}
        </ol>
        <ul key={current.id} aria-label={`${current.title} steps`} className="flex min-h-0 flex-1 flex-col justify-center gap-2 md:flex-none">
          {(STEPS[current.id] ?? []).map((t, k) => (
            <m.li key={t} initial={{ opacity: 0, x: 40 }} animate={{ opacity: k < at.done ? 1 : 0.2, x: k < at.done ? 0 : 40 }} transition={{ type: "spring", stiffness: 220, damping: 20 }} className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-3 py-2.5 text-sm font-bold shadow-md">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs text-white">{k < at.done && current.status === "completed" ? "✓" : k + 1}</span>{t}
            </m.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Roadmap() {
  return (
    <main id="main" className="pb-16">
      <header className="container-page grid min-h-[70dvh] place-content-center justify-items-center text-center">
        <h1 className="font-display text-[18vw] font-black uppercase leading-[0.85] md:text-9xl">
          {["Road", "to the", "moon"].map((w, i) => <m.span key={w} className={`block ${i === 1 ? "text-primary" : ""}`} initial={{ y: 60, opacity: 0, rotate: 6 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ delay: i * 0.12, type: "spring" }}>{w}</m.span>)}
        </h1>
        <Mascot className="mt-4 h-44 object-contain md:h-60" />
        <p className="max-w-sm text-muted-foreground">Scroll to see what our mascot has built, and what comes next.</p>
      </header>
      <div aria-hidden="true" className="-rotate-2 overflow-hidden bg-primary py-3 font-display text-xl font-black uppercase text-white">
        <m.div className="flex w-max gap-8 whitespace-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, ease: "linear", duration: 18 }}>
          {Array.from({ length: 12 }, (_, i) => <span key={i}>Keys ★ Gift cards ★ Accounts ★</span>)}
        </m.div>
      </div>
      <Stack />
      <div className="text-center"><Mascot className="mx-auto h-32 object-contain" /><Button asChild size="lg" className="mt-4"><Link href="/shop">Explore the shop</Link></Button></div>
    </main>
  );
}

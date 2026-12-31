"use client";
import { m } from "framer-motion";
import { Compass, Home, Map, Tag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [["/", "Home", Home], ["/roadmap", "Roadmap", Map], ["/shop", "Explore", Compass], ["/offers", "Offers", Tag], ["/profile", "Profile", User]] as const;

export function BottomNav() {
  const path = usePathname();
  const active = tabs.findIndex(([h]) => (h === "/" ? path === "/" : path.startsWith(h)));
  const x = `${active < 0 ? -20 : active * 20 + 10}%`;
  const Icon = tabs[active]?.[2];
  return (
    <>
      <div data-nav-glow aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-36 bg-linear-to-t from-blue/30 via-blue/10 dark:from-blue/55 dark:via-blue/20 to-transparent md:hidden" />
      <nav aria-label="Bottom" className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md md:hidden">
        <span aria-hidden="true" style={{ left: x }} className="nav-move absolute -top-5 z-10 size-12 -translate-x-1/2">
          {Icon ? (
            <m.span key={active} className="grid size-full place-items-center bg-linear-to-br from-primary to-blue text-white shadow-xl shadow-primary/40"
              initial={{ borderRadius: "50%" }} animate={{ y: [0, 6, -20, 3, 0], scaleX: [1, 1.3, 0.8, 1.15, 1], scaleY: [1, 0.7, 1.25, 0.88, 1], borderRadius: ["50%", "42%", "50% 50% 38% 38%", "40%", "50%"] }}
              transition={{ duration: 0.65, times: [0, 0.18, 0.5, 0.78, 1], ease: "easeInOut" }}>
              <m.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}><Icon className="size-5" /></m.span>
            </m.span>
          ) : null}
        </span>
        <ul style={{ "--x": x } as React.CSSProperties} className="nav-notch grid grid-cols-5 rounded-3xl bg-background/70 shadow-2xl backdrop-blur-xl">
          {tabs.map(([href, label, TabIcon], i) => (
            <li key={href}>
              <Link href={href} aria-current={i === active ? "page" : undefined} className={`flex h-16 flex-col items-center justify-end gap-1 pb-2 text-[10px] font-semibold ${i === active ? "text-primary" : ""}`}>
                <m.span whileTap={{ scale: 0.6, rotate: -20 }} animate={{ y: i === active ? 10 : 0, opacity: i === active ? 0 : 1 }}><TabIcon className="size-5" aria-hidden="true" /></m.span>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

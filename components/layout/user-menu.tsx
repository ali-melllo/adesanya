"use client";
import { AnimatePresence, m } from "framer-motion";
import { User } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useMeQuery, useSignOutMutation } from "@/lib/features/auth/auth-api";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const { data } = useMeQuery(1);
  const [signOut] = useSignOutMutation();
  const close = () => setOpen(false);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const item = "block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-2";
  return (
    <div className="relative">
      <button type="button" aria-label="Account menu" aria-expanded={open} onClick={() => setOpen(!open)} className="p-2"><User className="size-5" /></button>
      <AnimatePresence>
        {open ? <m.div key="overlay" aria-hidden="true" onClick={close} className="fixed inset-0 z-40 h-dvh bg-black/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /> : null}
        {open ? (
          <m.div key="menu" initial={{ opacity: 0, scale: 0.9, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -8 }} transition={{ duration: 0.18 }}
            className="absolute right-0 top-full z-50 mt-2 w-52 origin-top-right rounded-2xl border border-border bg-background p-2 text-foreground shadow-2xl">
            {[["/profile", data?.user?.username ?? "Log in"], ["/offers", "Offers"], ["/roadmap", "Roadmap"], ["/faq", "FAQ"]].map(([href, label]) => <Link key={href} href={href!} onClick={close} className={item}>{label}</Link>)}
            <span aria-disabled="true" className="flex cursor-not-allowed items-center justify-between px-3 py-2 text-sm opacity-60">Custom Gift<span className="rounded-full bg-amber-300 px-1.5 text-[9px] font-black uppercase text-black">Soon</span></span>
            <div className="flex items-center justify-between border-t border-border px-3 pt-2 text-sm md:hidden">Theme <ThemeToggle /></div>
            {data?.user ? <button className={item} onClick={() => { close(); signOut(); }}>Log out</button> : null}
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

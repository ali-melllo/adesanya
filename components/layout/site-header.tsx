"use client";

import { m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { navLinks } from "@/lib/data/landing-page";
import { cn } from "@/lib/utils";
import { WalletButton } from "../wallet/wallet-button";
import { UserMenu } from "./user-menu";
import { BasketLink } from "../basket/basket-ui";
import { ThemeToggle } from "../ui/theme-toggle";

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <m.header
      data-reveal
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "sticky top-0 z-50 w-full",
        "transition-colors duration-200",
        scrolled
          ? "bg-primary shadow-xl md:bg-background"
          : "bg-primary"
      )}
    >
      <div className="container-page py-8 md:py-10 flex h-14 items-center gap-8">
        <Logo />
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 font-semibold">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={path === l.href ? "page" : undefined} className={`relative block py-2 transition-colors ${ scrolled ? "hover:text-primary" : "hover:text-background"} `}>
                  {l.label}
                  {path === l.href ? <m.span layoutId="header-active" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current" /> : null}
                </Link>
              </li>
            ))}
            <li><span aria-disabled="true" className="flex cursor-not-allowed items-center gap-1.5 py-2 opacity-60">Custom Gift<span className="rounded-full bg-amber-300 px-1.5 py-0.5 text-[9px] font-black uppercase text-black">Soon</span></span></li>
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <BasketLink />
          <UserMenu />
          <span className="hidden md:inline-flex"><ThemeToggle /></span>
          <Button asChild className="md:ml-2 cursor-pointer font-bold text-sm! md:text-base px-3 md:px-7 inline-flex hover:scale-105 transition-all duration-200 shadow-xl ">
            {/* Integration point: point at the real dapp URL when available. */}
            <WalletButton className="bg-linear-to-br from-red-800 via-red-700 to-red-600 text-white!"/>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border absolute right-0 w-full shadow-2xl bg-surface md:hidden">
          <ul className="container-page flex flex-col gap-1 py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-sm font-semibold hover:bg-surface-2"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </m.header>
  );
}

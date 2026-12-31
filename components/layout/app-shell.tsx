"use client";
import { NavProgress } from "@/components/layout/nav-progress";
import { BottomNav } from "@/components/layout/bottom-nav";
import { BasketModal } from "@/components/basket/basket-modal";
import { SiteHeader } from "@/components/layout/site-header";

/** Stays mounted across navigation; only the page inside changes. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="app-shell" className="flex min-h-dvh flex-col pb-24 md:pb-0">
      <NavProgress />
      <SiteHeader />
      {children}
      <BasketModal />
      <BottomNav />
   </div>
  );
}

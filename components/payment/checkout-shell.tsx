"use client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { IS_TESTNET } from "@/lib/network";
import { useIsMobile } from "@/lib/use-is-mobile";

/** Phones: a bottom action bar that opens a drawer (replaces the navbar). Desktop: inline. */
export function CheckoutShell({ label, total, bare, children }: { label: string; total: string; bare?: boolean; children: React.ReactNode }) {
  if (!useIsMobile()) return bare ? <>{children}</> : <section aria-label="Checkout" className="space-y-4 rounded-2xl border border-border bg-surface p-6">{children}</section>;
  return (
    <Dialog>
      <div data-checkout data-checkout-bar className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 rounded-t-3xl border-t border-border bg-background px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_32px_rgb(0_0_0/0.18)]">
        <p className="leading-tight"><span className="block text-xs text-muted-foreground">Total{IS_TESTNET ? " (testnet)" : ""}</span><span className="font-display text-xl font-extrabold">{total}</span></p>
        <DialogTrigger asChild><Button size="lg" className="flex-1">{label}</Button></DialogTrigger>
      </div>
      <DialogContent aria-describedby={undefined} className="drawer bottom-0 top-auto max-h-[85dvh] w-full max-w-lg translate-y-0 space-y-4 overflow-y-auto rounded-b-none rounded-t-3xl">
        <span aria-hidden="true" className="mx-auto block h-1.5 w-12 rounded-full bg-border" />
        <DialogTitle className="sr-only">Checkout</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}

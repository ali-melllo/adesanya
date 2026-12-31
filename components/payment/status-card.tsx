"use client";
import { m } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export function StatusCard({ icon, title, children, role = "status" }: { icon: React.ReactNode; title: string; children?: React.ReactNode; role?: "status" | "alert" }) {
  return (
    <m.section role={role} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="relative overflow-hidden rounded-3xl border border-border bg-surface p-4 text-center shadow-xl">
      <div className="relative mx-auto mb-3 grid size-14 place-items-center">
        <m.span className="absolute inset-0 rounded-full bg-primary/20" animate={{ scale: [1, 1.35], opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} />
        <m.span className="relative grid size-14 place-items-center rounded-full bg-primary text-white" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}>{icon}</m.span>
      </div>
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-2 space-y-2 text-sm text-muted-foreground">{children}</div>
      <p className="mt-3 flex items-center justify-center gap-1 text-xs text-muted-foreground"><ShieldCheck className="size-3.5 text-green" />We never ask for your seed phrase or private keys.</p>
    </m.section>
  );
}

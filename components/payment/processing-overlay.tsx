"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Blurs and blocks the whole app, navigation included, while a payment is processing. */
export function ProcessingOverlay({ children }: { children: React.ReactNode }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const app = document.getElementById("app-shell");
    const overflow = document.body.style.overflow;
    app?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setSlow(true), 90_000);
    return () => { app?.removeAttribute("inert"); document.body.style.overflow = overflow; clearTimeout(t); };
  }, []);
  return createPortal(
    <div className="pointer-events-auto fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-background/60 p-4 backdrop-blur-md">
      <div className="w-full max-w-sm">
        {children}
        {slow ? <p className="mt-3 text-center text-sm">Taking a while? <Link href="/profile" className="underline">Go to your profile</Link>. Don’t pay again.</p> : null}
      </div>
    </div>, document.body);
}

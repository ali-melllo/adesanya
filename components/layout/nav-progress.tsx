"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function NavProgress() {
  const path = usePathname();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const first = useRef(true);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (a.origin === location.origin && a.pathname !== location.pathname) setState("loading");
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setState("done");
    const t = setTimeout(() => setState("idle"), 500);
    return () => clearTimeout(t);
  }, [path]);
  if (state === "idle") return null;
  return <div aria-hidden="true" className={`borealis-bar animate-loader ${state === "done" ? "borealis-done" : ""}`} />;
}

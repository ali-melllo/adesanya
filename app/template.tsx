"use client";
import { m, useReducedMotion } from "framer-motion";

/** Re-mounts on each navigation, so every page eases in while the shell stays put. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <m.div className="flex-1" data-reveal initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  );
}

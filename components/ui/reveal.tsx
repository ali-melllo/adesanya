"use client";

import { m, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const viewport = { once: true, amount: 0.15 } as const;
const spring = { type: "spring", stiffness: 140, damping: 22, mass: 0.9 } as const;
const hidden = { opacity: 0, y: 24, scale: 0.98, filter: "blur(10px)" };
const shown = { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } };

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Fade + small upward move when scrolled into view; instant under prefers-reduced-motion. */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <m.div
      data-reveal
      className={className}
      initial={reduce ? false : { ...hidden, y }}
      whileInView={shown}
      viewport={viewport}
      transition={{ ...spring, delay }}
    >
      {children}
    </m.div>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const itemVariants: Variants = {
  hidden,
  show: { ...shown, transition: spring },
};

export function RevealGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      data-reveal
      className={className}
      variants={groupVariants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <m.div data-reveal className={cn(className)} variants={itemVariants}>
      {children}
    </m.div>
  );
}

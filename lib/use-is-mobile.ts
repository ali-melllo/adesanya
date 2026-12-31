"use client";
import { useSyncExternalStore } from "react";

const q = "(max-width: 767px)";
export const useIsMobile = () => useSyncExternalStore(
  (cb) => { const m = window.matchMedia(q); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
  () => window.matchMedia(q).matches, () => false);

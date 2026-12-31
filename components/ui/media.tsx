"use client";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Media({ src, alt, sizes, className, priority }: { priority?: boolean; src: string; alt: string; sizes: string; className?: string }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  return (
    <span className={cn("relative block overflow-hidden", state === "loading" && "shimmer", className)}>
      {state === "error" ? (
        <span className="grid h-full place-items-center text-xs text-muted-foreground">{alt}</span>
      ) : (
        <Image priority={priority} fill src={src} alt={alt} sizes={sizes} onLoad={() => setState("ready")} onError={() => setState("error")}
          className={cn("object-cover transition-opacity", state === "ready" ? "opacity-100" : "opacity-0")} />
      )}
    </span>
  );
}

import { ArrowRight, Tag } from "lucide-react";
import Link from "next/link";
import { HeroDeck } from "@/components/sections/hero-deck";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const cta = "h-12 flex-1 rounded-xl bg-linear-to-br from-red-800 via-red-700 to-red-600 min-w-40 px-4 flex items-center justify-center font-bold text-white shadow-[0_10px_28px_rgb(120_0_40/0.55)] transition-transform hover:scale-105 active:scale-95 md:flex-none md:px-7";

export function HeroSection() {
  return (
    <section id="games" aria-labelledby="hero-title" className="relative overflow-hidden bg-linear-to-b from-primary via-primary to-[#8f0440] pt-2 pb-44 md:pt-10 md:pb-36">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.22)_1px,transparent_1px)] bg-size-[22px_22px] [mask-image:linear-gradient(transparent,#000_30%,transparent)]" />
      <div className="container-page relative grid items-center gap-4 md:grid-cols-2">
        <div className="text-center text-white md:text-left">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              <span className="size-2 animate-pulse rounded-full bg-white" aria-hidden="true" />Your Digital Lifestyle in one place
            </p>
          </Reveal>
          <Reveal delay={0.08}><h1 id="hero-title" className="font-display text-3xl font-black leading-[1.02] md:text-6xl">Buy &amp; Sell Verified Accounts and Gift Cards</h1></Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mb-6 mt-4 max-w-sm text-sm font-medium opacity-90 md:mx-0">Buy your favorite account or gift card worldwide using cryptocurrency. <Link className="underline" href="/faq">Learn more</Link></p>
            <div className="flex justify-center gap-3 md:justify-start">
              <Button asChild size="lg" className={cta}><Link href="/shop">Explore <ArrowRight aria-hidden="true" /></Link></Button>
              <Button asChild size="lg" className={cta}><Link href="/#offers"><Tag aria-hidden="true" /> View offers</Link></Button>
            </div>
          </Reveal>
        </div>
        <HeroDeck />
      </div>
    </section>
  );
}

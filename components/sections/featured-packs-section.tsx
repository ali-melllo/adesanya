import Link from "next/link";
import { LivePacksGrid } from "@/components/sections/live-packs-grid";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedPacksSection() {
  return (
    <section id="packs" aria-labelledby="packs-title" >
      <div className="container-page">
        <Reveal className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <SectionHeading
            className="gap-2 flex flex-col"
            id="packs-title"
            eyebrow="Featured collections"
            title="Popular GAME Packs"
            description="Each pack contains a unique set of Assets with different rarities. Buy with your Favorite Currency from Anywhere."
          />
          <Link href="/shop" className="text-sm font-semibold text-primary hover:underline">
            View All Packs →
          </Link>
        </Reveal>
        <div className="flex flex-col gap-5">
          <LivePacksGrid category="game-keys" />
        </div>
      </div>
    </section>
  );
}

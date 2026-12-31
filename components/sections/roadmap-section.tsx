import { LivePacksGrid } from "@/components/sections/live-packs-grid";

export function RoadmapSection() {
  return (
    <>
      <section id="offers" className="container-page my-12 scroll-mt-24">
        <h2 className="mb-4 font-display text-2xl font-extrabold">Biggest discounts</h2>
        <LivePacksGrid sort="discount" limit={5} />
      </section>
      <section className="container-page my-12">
        <h2 className="mb-4 font-display text-2xl font-extrabold">Best sellers</h2>
        <LivePacksGrid sort="popular" limit={5} />
      </section>
    </>
  );
}

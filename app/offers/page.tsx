import { LivePacksGrid } from "@/components/sections/live-packs-grid";
import { PageHero } from "@/components/ui/page-hero";

export default function Offers() {
  return (
    <main id="main" className="container-page space-y-6 py-8">
      <PageHero title="Today’s offers" text="The products with the biggest discounts, largest first." />
      <LivePacksGrid sort="discount" limit={20} />
    </main>
  );
}

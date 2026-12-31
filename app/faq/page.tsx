import { PageHero } from "@/components/ui/page-hero";
import Link from "next/link";
import { faqs } from "@/lib/data/landing-page";

export default function Faq() {
  return (
    <main id="main" className="container-page max-w-2xl py-12">
      <PageHero title="Buying on adesanya" text="Payments, delivery and account questions." />
      <div className="mt-6 space-y-3">
        {faqs.map((f) => (
          <details key={f.id} className="rounded-2xl border border-border bg-surface p-5 shadow-md open:border-primary"><summary className="cursor-pointer font-semibold">{f.question}</summary><p className="mt-2 text-sm text-muted-foreground">{f.answer}</p></details>
        ))}
      </div>
      <p className="mt-6 text-sm">Check an order’s status in your <Link href="/profile" className="underline">profile</Link>.</p>
    </main>
  );
}

import { ProductSkeleton } from "@/components/ui/product-skeleton";

const B = ({ c }: { c: string }) => <div aria-hidden="true" className={`shimmer ${c}`} />;

export function ShopSkeleton() {
  return (
    <main className="container-page py-8 md:py-10" aria-busy="true" aria-label="Loading products">
      <B c="h-3 w-12 rounded-full" /><B c="mt-2 h-9 w-4/5 max-w-md rounded-xl" /><B c="mt-3 h-4 w-full max-w-xl rounded-full" />
      <div className="mt-6 flex flex-col gap-3 sm:flex-row"><B c="h-10 flex-1 rounded-lg" /><div className="flex gap-3"><B c="h-10 flex-1 rounded-lg sm:w-28" /><B c="h-10 flex-1 rounded-lg sm:w-40" /></div></div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <B c="hidden h-[32rem] rounded-xl lg:block" />
        <ul className="grid grid-cols-2 content-start gap-4 xl:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <li key={i}><ProductSkeleton /></li>)}</ul>
      </div>
    </main>
  );
}

export function DetailSkeleton() {
  return (
    <main className="container-page py-6 md:py-10" aria-busy="true" aria-label="Loading product">
      <B c="mb-5 h-3 w-48 rounded-full" />
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-8">
          <div className="rounded-xl border border-border bg-surface p-2"><B c="h-64 rounded-lg sm:h-110" /></div>
          <div className="space-y-3"><B c="h-3 w-20 rounded-full" /><B c="h-10 w-3/4 rounded-xl" /><B c="h-4 w-1/2 rounded-full" /><B c="h-9 w-28 rounded-lg" /><B c="h-4 w-full rounded-full" /><B c="h-4 w-5/6 rounded-full" /></div>
        </div>
        <B c="hidden h-96 rounded-xl lg:block" />
      </div>
      <B c="fixed inset-x-0 bottom-0 h-24 rounded-t-3xl lg:hidden" />
    </main>
  );
}

export function OrderSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading order">
      <div className="space-y-2"><B c="h-3 w-16 rounded-full" /><B c="h-9 w-64 max-w-full rounded-xl" /><B c="h-3 w-28 rounded-full" /></div>
      <div className="divide-y divide-border rounded-xl border border-border bg-surface px-5 py-2">
        {[0, 1, 2, 3].map((i) => <div key={i} className="flex justify-between py-3"><B c="h-4 w-24 rounded-full" /><B c="h-4 w-32 rounded-full" /></div>)}
      </div>
      <B c="hidden h-80 rounded-2xl md:block" />
      <B c="fixed inset-x-0 bottom-0 h-24 rounded-t-3xl md:hidden" />
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <main className="container-page max-w-2xl py-6" aria-busy="true" aria-label="Loading profile">
      <div className="space-y-4 rounded-3xl border border-border bg-surface p-5">
        <div className="flex items-center gap-3"><B c="size-14 rounded-2xl" /><div className="flex-1 space-y-2"><B c="h-6 w-36 rounded-full" /><B c="h-3 w-28 rounded-full" /></div><B c="size-9 rounded-xl" /></div>
        <div className="grid grid-cols-2 gap-2"><B c="h-18 rounded-2xl" /><B c="h-18 rounded-2xl" /></div>
        <B c="h-7 w-32 rounded-full" />
      </div>
      <B c="mt-6 h-5 w-20 rounded-full" />
      <div className="mt-3 divide-y divide-border rounded-2xl border border-border bg-surface">
        {[0, 1, 2, 3].map((i) => <div key={i} className="space-y-2 px-4 py-3"><div className="flex justify-between gap-6"><B c="h-4 w-1/2 rounded-full" /><B c="h-4 w-16 rounded-full" /></div><B c="h-6 w-28 rounded-full" /></div>)}
      </div>
    </main>
  );
}

export function GridSkeleton() {
  return (
    <main className="container-page space-y-6 py-8" aria-busy="true" aria-label="Loading offers">
      <B c="h-40 rounded-3xl md:h-48" />
      <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-5">{Array.from({ length: 10 }, (_, i) => <li key={i}><ProductSkeleton /></li>)}</ul>
    </main>
  );
}

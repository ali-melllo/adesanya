export function ProductSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-3 rounded-2xl border border-border bg-surface p-3">
      <div className="shimmer h-36 rounded-xl md:h-44" />
      <div className="shimmer h-4 w-3/4 rounded-full" />
      <div className="shimmer h-3 w-1/2 rounded-full" />
      <div className="flex items-center justify-between"><div className="shimmer h-5 w-16 rounded-full" /><div className="shimmer h-9 w-24 rounded-xl" /></div>
    </div>
  );
}

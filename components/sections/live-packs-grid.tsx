"use client";

import { ProductSkeleton } from "@/components/ui/product-skeleton";
import { NftPackCard } from "@/components/ui/nft-pack-card";
import { useGetProductsQuery } from "@/lib/features/products/products-api";

export function LivePacksGrid({ category, sort, limit = 10 }: { category?: string; sort?: "discount" | "popular"; limit?: number }) {
  const { data, isError } = useGetProductsQuery({ page: 1, limit, ...(category && { category }), ...(sort && { sort }) });
  if (isError) return <p role="status">Products didn’t load. Refresh to try again.</p>;
  return (
    <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-5">
      {data ? data.items.map((p) => <li key={p.id}><NftPackCard pack={p} /></li>)
        : Array.from({ length: 5 }, (_, i) => <li key={i}><ProductSkeleton /></li>)}
    </ul>
  );
}

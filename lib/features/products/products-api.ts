import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "@/lib/data/products";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api", cache: "no-store" }),
  // Show what we have, then check again on every visit, tab focus and reconnect.
  refetchOnMountOrArgChange: true,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: (build) => ({
    getProducts: build.query<{ items: Product[]; total: number }, { page: number; limit: number; category?: string; sort?: string }>({
      query: (params) => ({ url: "products", params }),
    }),
  }),
});
export const { useGetProductsQuery } = productsApi;

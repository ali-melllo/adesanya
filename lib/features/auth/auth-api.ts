import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Me {
  user: { username: string; created_at: string } | null; pages: number; spentCents: number; paidCount: number;
  orders: { id: string; status: string; name: string; cents: number; createdAt: number; wallet: string; txHash?: string; codes: string[] }[];
}
export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Me"],
  endpoints: (b) => ({
    me: b.query<Me, number>({ query: (page) => `auth?page=${page}`, providesTags: ["Me"] }),
    signIn: b.mutation<unknown, { mode: string; username: string; password: string }>({ query: (body) => ({ url: "auth", method: "POST", body }), invalidatesTags: ["Me"] }),
    signOut: b.mutation<unknown, void>({ query: () => ({ url: "auth", method: "DELETE" }), invalidatesTags: ["Me"] }),
    checkCode: b.mutation<{ percent: number }, string>({ query: (code) => `discount?code=${encodeURIComponent(code)}` }),
  }),
});
export const { useMeQuery, useSignInMutation, useSignOutMutation, useCheckCodeMutation } = authApi;

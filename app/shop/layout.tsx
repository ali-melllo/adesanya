import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shop gift cards and accounts", description: "Browse game keys, gift cards, accounts and subscriptions, paid with ETH or USDC." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

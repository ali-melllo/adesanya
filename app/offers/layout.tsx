import type { Metadata } from "next";

export const metadata: Metadata = { title: "Offers", description: "The biggest discounts on adesanya right now.", alternates: { canonical: "/offers" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ", description: "Answers about payments, delivery and accounts.", alternates: { canonical: "/faq" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

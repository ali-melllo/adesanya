import type { Metadata } from "next";

export const metadata: Metadata = { title: "Roadmap", description: "What adesanya has built and what comes next.", alternates: { canonical: "/roadmap" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

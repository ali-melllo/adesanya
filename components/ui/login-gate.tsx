"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useMeQuery } from "@/lib/features/auth/auth-api";

/** Shows the action only to signed-in users; otherwise a matching login button. */
export function LoginGate({ children, onNavigate }: { children: React.ReactNode; onNavigate?: () => void }) {
  const { data, isLoading } = useMeQuery(1);
  if (data?.user) return <>{children}</>;
  return isLoading ? <div className="shimmer h-11 w-full rounded-lg" /> : (
    <Button asChild size="lg" className="w-full"><Link href="/profile" onClick={onNavigate}>Log in to pay</Link></Button>
  );
}

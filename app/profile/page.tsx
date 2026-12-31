"use client";
import Link from "next/link";
import { ProfileSkeleton } from "@/components/ui/skeletons";
import { useState } from "react";
import { AuthForm } from "./auth-form";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/components/wallet/wallet-context";
import { useMeQuery, useSignOutMutation } from "@/lib/features/auth/auth-api";
import { formatCents } from "@/lib/format";
import { LogOut } from "lucide-react";
import { CopyChip, History } from "./history";

export default function Profile() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useMeQuery(page);
  const [signOut] = useSignOutMutation();
  const wallet = useWallet();

  if (isLoading) return <ProfileSkeleton />;
  if (isError) return <main id="main" className="container-page py-10">Your profile didn’t load. Refresh to try again.</main>;
  if (!data?.user) return <AuthForm />;
  return (
    <main id="main" className="container-page max-w-2xl py-6">
      <section className="rounded-3xl bg-linear-to-br from-primary to-blue p-5 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-white/20 font-display text-2xl font-extrabold uppercase">{data.user.username[0]}</span>
          <div className="min-w-0 flex-1"><h1 className="truncate font-display text-2xl font-extrabold">{data.user.username}</h1><p className="text-xs opacity-80">Member since {new Date(data.user.created_at).toLocaleDateString("en-US")}</p></div>
          <button type="button" onClick={() => signOut()} aria-label="Log out" className="rounded-xl bg-white/15 p-2"><LogOut className="size-5" /></button>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          {[["Paid orders", data.paidCount], ["Total spent", formatCents(data.spentCents)]].map(([k, v]) => <div key={k} className="rounded-2xl bg-white/15 p-3"><dt className="text-xs opacity-80">{k}</dt><dd className="font-display text-xl font-bold">{v}</dd></div>)}
        </dl>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-foreground">
          {wallet.address ? <CopyChip value={wallet.address} label="wallet" /> : null}
          <button type="button" onClick={wallet.openModal} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-black">{wallet.address ? "Manage wallet" : "Connect wallet"}</button>
        </div>
      </section>
      <h2 className="mt-6 font-display text-lg font-bold">History</h2>
      {data.orders.length === 0 ? <p className="mt-2 text-sm">No orders yet. <Link href="/shop" className="underline">Explore the shop</Link></p> : <History orders={data.orders} />}
      {data.pages > 1 ? <div className="mt-4 flex items-center gap-3">
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>{page} / {data.pages}
        <Button variant="outline" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</Button></div> : null}
    </main>
  );
}

"use client";

import { setupListeners } from "@reduxjs/toolkit/query";
import { domMax, LazyMotion } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { DemoNotice } from "@/components/ui/demo-notice";
import { basket } from "@/lib/features/basket/basket-slice";
import { makeStore } from "@/lib/store";
import { WalletProvider } from "@/components/wallet/wallet-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  const [store] = useState(makeStore);
  // Enables refetch on tab focus and reconnect.
  useEffect(() => setupListeners(store.dispatch), [store]);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("basket") ?? "[]");
      if (Array.isArray(saved)) store.dispatch(basket.hydrate(saved));
    } catch {}
    return store.subscribe(() => {
      try { localStorage.setItem("basket", JSON.stringify(store.getState().basket.items)); } catch {}
    });
  }, [store]);
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <Provider store={store}>
        <LazyMotion features={domMax} strict>
          <WalletProvider>
            {children}
            <DemoNotice />
          </WalletProvider>
        </LazyMotion>
      </Provider>
    </ThemeProvider>
  );
}

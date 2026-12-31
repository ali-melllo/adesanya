import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface BasketItem { id: string; name: string; price: number; image: string; max: number; quantity: number }

const slice = createSlice({
  name: "basket",
  initialState: { items: [] as BasketItem[], open: false },
  reducers: {
    /** Brings saved lines up to date with the catalog. */
    sync: (s, a: PayloadAction<{ id: string; name: string; price: number; image: string; inStock: boolean }[]>) => {
      const live = new Map(a.payload.map((p) => [p.id, p]));
      s.items = s.items.filter((i) => live.get(i.id)?.inStock !== false).map((i) => {
        const p = live.get(i.id);
        return p ? { ...i, name: p.name, price: p.price, image: p.image } : i;
      });
    },
    setOpen: (s, a: PayloadAction<boolean>) => { s.open = a.payload; },
    hydrate: (s, a: PayloadAction<BasketItem[]>) => { s.items = a.payload; },
    add: (s, a: PayloadAction<Omit<BasketItem, "quantity">>) => {
      const found = s.items.find((i) => i.id === a.payload.id);
      if (found) found.quantity = Math.min(found.max, found.quantity + 1);
      else s.items.push({ ...a.payload, quantity: 1 });
    },
    setQuantity: (s, a: PayloadAction<{ id: string; quantity: number }>) => {
      const i = s.items.find((x) => x.id === a.payload.id);
      if (i) i.quantity = Math.max(1, Math.min(i.max, a.payload.quantity));
    },
    remove: (s, a: PayloadAction<string>) => { s.items = s.items.filter((i) => i.id !== a.payload); },
  },
});
export const basket = slice.actions;
export default slice.reducer;

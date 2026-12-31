import { configureStore } from "@reduxjs/toolkit";
import { api } from "@/lib/features/api/api-slice";
import marketplaceReducer from "@/lib/features/marketplace/marketplace-slice";
import basketReducer from "@/lib/features/basket/basket-slice";
import { authApi } from "@/lib/features/auth/auth-api";
import { productsApi } from "@/lib/features/products/products-api";
import { ordersApi } from "@/lib/features/orders/orders-api";

/** Factory: one store per client session (safe for the App Router). */
export const makeStore = () =>
  configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
      [ordersApi.reducerPath]: ordersApi.reducer,
      [productsApi.reducerPath]: productsApi.reducer,
      [authApi.reducerPath]: authApi.reducer,
      basket: basketReducer,
      marketplace: marketplaceReducer,
    },
    middleware: (getDefault) => getDefault().concat(api.middleware, ordersApi.middleware, productsApi.middleware, authApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

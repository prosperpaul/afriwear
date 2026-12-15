import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import uiReducer from './uiSlice';
import wishlistReducer from './wishlistSlice';

// A factory instead of a singleton: with Next.js, each request on the server
// must get its own store. The client creates one in StoreProvider.
export const makeStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
      ui: uiReducer,
      wishlist: wishlistReducer,
    },
  });

// Inferred types for the whole store — used by the typed hooks.
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

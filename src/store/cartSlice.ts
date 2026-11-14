import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product, CartItem } from '../types/product';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

// Each product + size combination is its own line in the bag.
export const lineIdFor = (productId: number, size?: string) => `${productId}:${size ?? ''}`;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add a product (optionally in a size and quantity), or bump the quantity
    // of the matching line if it's already in the bag.
    addToCart(state, action: PayloadAction<{ product: Product; size?: string; quantity?: number }>) {
      const { product, size, quantity = 1 } = action.payload;
      const lineId = lineIdFor(product.id, size);
      const existing = state.items.find((item) => item.lineId === lineId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ ...product, size, quantity, lineId });
      }
    },
    // delta is +1 or -1; quantity never drops below 1.
    updateQuantity(state, action: PayloadAction<{ lineId: string; delta: number }>) {
      const item = state.items.find((i) => i.lineId === action.payload.lineId);
      if (item) {
        item.quantity = Math.max(1, item.quantity + action.payload.delta);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.lineId !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    // Restore a saved bag (from the browser's local storage).
    replaceCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart, replaceCart } = cartSlice.actions;
export default cartSlice.reducer;

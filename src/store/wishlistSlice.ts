import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Saved pieces, stored as product slugs (newest first).
interface WishlistState {
  slugs: string[];
}

const initialState: WishlistState = { slugs: [] };

export const WISHLIST_LIMIT = 100;

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<string>) {
      const slug = action.payload;
      state.slugs = state.slugs.includes(slug)
        ? state.slugs.filter((s) => s !== slug)
        : [slug, ...state.slugs].slice(0, WISHLIST_LIMIT);
    },
    addManyToWishlist(state, action: PayloadAction<string[]>) {
      const fresh = action.payload.filter((s) => !state.slugs.includes(s));
      state.slugs = [...fresh, ...state.slugs].slice(0, WISHLIST_LIMIT);
    },
    replaceWishlist(state, action: PayloadAction<string[]>) {
      state.slugs = action.payload.slice(0, WISHLIST_LIMIT);
    },
  },
});

export const { toggleWishlist, addManyToWishlist, replaceWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

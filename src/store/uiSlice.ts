import { createSlice } from '@reduxjs/toolkit';

// Site-wide UI state shared across pages: whether the bag drawer is open.
interface UiState {
  cartOpen: boolean;
}

const initialState: UiState = {
  cartOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openCart(state) {
      state.cartOpen = true;
    },
    closeCart(state) {
      state.cartOpen = false;
    },
  },
});

export const { openCart, closeCart } = uiSlice.actions;
export default uiSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: [] },
  reducers: {
    rehydrate(state, action) { return action.payload || state; },
    toggleWishlist(state, action) {
      const product = action.payload;
      const exists = state.items.some((item) => item.id === product.id);
      state.items = exists ? state.items.filter((item) => item.id !== product.id) : [...state.items, product];
    },
    removeWishlistItem(state, action) { state.items = state.items.filter((item) => item.id !== action.payload); },
    clearWishlist(state) { state.items = []; }
  }
});
export const { toggleWishlist, removeWishlistItem, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

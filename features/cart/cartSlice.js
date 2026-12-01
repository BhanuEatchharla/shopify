import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], coupon: null, savedForLater: [] },
  reducers: {
    rehydrate(state, action) { return action.payload || state; },
    addToCart(state, action) {
      const { product, quantity = 1, color = null, size = null } = action.payload;
      if (!product || product.stock < 1) return;
      const key = `${product.id}:${color || ""}:${size || ""}`;
      const existing = state.items.find((item) => item.key === key);
      if (existing) existing.quantity = Math.min(existing.quantity + quantity, product.stock);
      else state.items.push({ key, productId: product.id, name: product.name, slug: product.slug, image: product.image, price: product.price, stock: product.stock, quantity: Math.min(quantity, product.stock), color, size });
    },
    removeFromCart(state, action) { state.items = state.items.filter((item) => item.key !== action.payload); },
    setQuantity(state, action) {
      const item = state.items.find((entry) => entry.key === action.payload.key);
      if (item) item.quantity = Math.max(1, Math.min(Number(action.payload.quantity) || 1, item.stock));
    },
    clearCart(state) { state.items = []; state.coupon = null; },
    applyCoupon(state, action) { state.coupon = action.payload; },
    removeCoupon(state) { state.coupon = null; },
    saveForLater(state, action) {
      const item = state.items.find((entry) => entry.key === action.payload);
      if (item) { state.savedForLater.push(item); state.items = state.items.filter((entry) => entry.key !== action.payload); }
    },
    restoreSavedItem(state, action) {
      const item = state.savedForLater.find((entry) => entry.key === action.payload);
      if (item) { state.items.push(item); state.savedForLater = state.savedForLater.filter((entry) => entry.key !== action.payload); }
    },
    removeSavedItem(state, action) { state.savedForLater = state.savedForLater.filter((entry) => entry.key !== action.payload); }
  }
});
export const { addToCart, removeFromCart, setQuantity, clearCart, applyCoupon, removeCoupon, saveForLater, restoreSavedItem, removeSavedItem } = cartSlice.actions;
export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartSubtotal = (state) => state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export default cartSlice.reducer;

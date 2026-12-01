import { createSlice } from "@reduxjs/toolkit";
const uiSlice = createSlice({
  name: "ui",
  initialState: { cartDrawerOpen: false, mobileMenuOpen: false },
  reducers: {
    setCartDrawer(state, action) { state.cartDrawerOpen = action.payload; },
    setMobileMenu(state, action) { state.mobileMenuOpen = action.payload; }
  }
});
export const { setCartDrawer, setMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;

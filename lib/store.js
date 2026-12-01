import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "@/services/api";
import cartReducer from "@/features/cart/cartSlice";
import wishlistReducer from "@/features/wishlist/wishlistSlice";
import authReducer from "@/features/auth/authSlice";
import orderReducer from "@/features/orders/orderSlice";
import notificationReducer from "@/features/notifications/notificationSlice";
import uiReducer from "@/features/ui/uiSlice";

export const makeStore = () => configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    orders: orderReducer,
    notifications: notificationReducer,
    ui: uiReducer,
    [productsApi.reducerPath]: productsApi.reducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(productsApi.middleware)
});

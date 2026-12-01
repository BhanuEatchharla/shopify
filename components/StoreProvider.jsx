"use client";
import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/lib/store";
import { Toaster } from "sonner";
import { setUser } from "@/features/auth/authSlice";

const PERSIST_KEYS = ["cart", "wishlist", "notifications", "auth"];

export default function StoreProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) storeRef.current = makeStore();

  useEffect(() => {
    try {
      PERSIST_KEYS.forEach((key) => {
        const raw = localStorage.getItem(`shopify:${key}`);
        if (!raw) return;
        const value = JSON.parse(raw);
        if (key === "cart") storeRef.current.dispatch({ type: "cart/rehydrate", payload: value });
        if (key === "wishlist") storeRef.current.dispatch({ type: "wishlist/rehydrate", payload: value });
        if (key === "notifications") storeRef.current.dispatch({ type: "notifications/rehydrate", payload: value });
        if (key === "auth") storeRef.current.dispatch(setUser(value.user || null));
      });
    } catch (error) {
      console.warn("Unable to restore demo state", error);
    }
    const unsubscribe = storeRef.current.subscribe(() => {
      const state = storeRef.current.getState();
      localStorage.setItem("shopify:cart", JSON.stringify(state.cart));
      localStorage.setItem("shopify:wishlist", JSON.stringify(state.wishlist));
      localStorage.setItem("shopify:notifications", JSON.stringify(state.notifications));
      localStorage.setItem("shopify:auth", JSON.stringify({ user: state.auth.user }));
    });
    return unsubscribe;
  }, []);

  return <Provider store={storeRef.current}>{children}<Toaster position="top-right" richColors /></Provider>;
}

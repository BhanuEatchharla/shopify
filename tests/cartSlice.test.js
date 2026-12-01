import { describe, expect, it } from "vitest";
import reducer, { addToCart, removeFromCart, setQuantity, selectCartCount, selectCartSubtotal } from "../features/cart/cartSlice";

const product = { id: "p-test", slug: "test-product", name: "Test Product", image: "/test.jpg", price: 25, stock: 3 };

describe("cartSlice", () => {
  it("adds a product and merges the same variant", () => {
    let state = reducer(undefined, addToCart({ product }));
    state = reducer(state, addToCart({ product, quantity: 2 }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(3);
  });

  it("does not allow quantity to exceed stock", () => {
    let state = reducer(undefined, addToCart({ product }));
    state = reducer(state, setQuantity({ key: "p-test::", quantity: 99 }));
    expect(state.items[0].quantity).toBe(3);
  });

  it("calculates cart count and subtotal", () => {
    const state = { cart: { items: [{ quantity: 2, price: 25 }, { quantity: 1, price: 10 }] } };
    expect(selectCartCount(state)).toBe(3);
    expect(selectCartSubtotal(state)).toBe(60);
  });

  it("removes a cart item", () => {
    let state = reducer(undefined, addToCart({ product }));
    state = reducer(state, removeFromCart("p-test::"));
    expect(state.items).toHaveLength(0);
  });
});

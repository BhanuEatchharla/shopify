import { describe, expect, it } from "vitest";
import reducer, { toggleWishlist, removeWishlistItem } from "../features/wishlist/wishlistSlice";

const product = { id: "p-1", name: "Saved item" };

describe("wishlistSlice", () => {
  it("toggles a product into and out of the wishlist", () => {
    let state = reducer(undefined, toggleWishlist(product));
    expect(state.items).toHaveLength(1);
    state = reducer(state, toggleWishlist(product));
    expect(state.items).toHaveLength(0);
  });

  it("removes a saved product by id", () => {
    let state = reducer(undefined, toggleWishlist(product));
    state = reducer(state, removeWishlistItem("p-1"));
    expect(state.items).toHaveLength(0);
  });
});

import { describe, it, expect } from "vitest";
import { cartReducer } from "../context/cartReducer.js";

const shirt = { id: 1, title: "React Retail T-Shirt", price: 19.99 };
const mug = { id: 2, title: "JavaScript Mug", price: 12.5 };

describe("cartReducer", () => {
  it("ADD_ITEM adds a new product with quantity 1", () => {
    const state = cartReducer([], { type: "ADD_ITEM", product: shirt });
    expect(state).toEqual([{ ...shirt, quantity: 1 }]);
  });

  it("ADD_ITEM increments the quantity of a product already in the cart", () => {
    const start = [{ ...shirt, quantity: 1 }];
    const state = cartReducer(start, { type: "ADD_ITEM", product: shirt });
    expect(state).toEqual([{ ...shirt, quantity: 2 }]);
  });

  it("REMOVE_ITEM removes only that product", () => {
    const start = [
      { ...shirt, quantity: 1 },
      { ...mug, quantity: 3 },
    ];
    const state = cartReducer(start, { type: "REMOVE_ITEM", product: shirt });
    expect(state).toEqual([{ ...mug, quantity: 3 }]);
  });

  it("UPDATE_QUANTITY sets the quantity", () => {
    const start = [{ ...shirt, quantity: 1 }];
    const state = cartReducer(start, {
      type: "UPDATE_QUANTITY",
      product: shirt,
      quantity: 5,
    });
    expect(state).toEqual([{ ...shirt, quantity: 5 }]);
  });

  it("UPDATE_QUANTITY to 0 removes the item", () => {
    const start = [{ ...shirt, quantity: 1 }];
    const state = cartReducer(start, {
      type: "UPDATE_QUANTITY",
      product: shirt,
      quantity: 0,
    });
    expect(state).toEqual([]);
  });

  it("CLEAR_CART empties the cart", () => {
    const start = [{ ...shirt, quantity: 2 }];
    expect(cartReducer(start, { type: "CLEAR_CART" })).toEqual([]);
  });

  it("returns the same state for unknown actions", () => {
    const start = [{ ...shirt, quantity: 2 }];
    expect(cartReducer(start, { type: "NOPE" })).toBe(start);
  });

  it("never mutates the previous state", () => {
    // Object.freeze makes any mutation throw in strict mode (ES modules).
    const item = Object.freeze({ ...shirt, quantity: 1 });
    const start = Object.freeze([item]);

    const next = cartReducer(start, { type: "ADD_ITEM", product: shirt });

    expect(next).not.toBe(start); // a new array
    expect(start[0].quantity).toBe(1); // old state untouched
    expect(next[0].quantity).toBe(2);
  });
});

import { describe, it, expect } from "vitest";
import { authReducer, initialAuthState } from "../context/authReducer.js";
import { getCartTotal, getItemCount, formatPrice } from "../utils/cartTotals.js";
import { validateCheckout } from "../utils/validateCheckout.js";

describe("authReducer", () => {
  it("logs a user in and out", () => {
    const user = { email: "demo@example.com" };
    const loggedIn = authReducer(initialAuthState, { type: "LOGIN", user });
    expect(loggedIn).toEqual({ user });
    expect(authReducer(loggedIn, { type: "LOGOUT" })).toEqual({ user: null });
  });
});

describe("cart totals", () => {
  const items = [
    { id: 1, price: 19.99, quantity: 2 },
    { id: 2, price: 12.5, quantity: 1 },
  ];

  it("adds up price × quantity", () => {
    expect(getCartTotal(items)).toBeCloseTo(52.48);
  });

  it("counts every unit", () => {
    expect(getItemCount(items)).toBe(3);
  });

  it("formats prices with two decimals", () => {
    expect(formatPrice(12.5)).toBe("$12.50");
  });
});

describe("validateCheckout", () => {
  it("requires name, a valid email and an address", () => {
    expect(validateCheckout({ name: " ", email: "nope", address: "" })).toEqual({
      name: "Name is required.",
      email: "Enter a valid email address.",
      address: "Address is required.",
    });
  });

  it("returns no errors for a complete form", () => {
    expect(
      validateCheckout({
        name: "Jane Doe",
        email: "jane@example.com",
        address: "123 Main St",
      }),
    ).toEqual({});
  });
});

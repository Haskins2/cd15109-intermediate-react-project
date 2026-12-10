import { describe, it, expect, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, renderApp } from "./renderApp.jsx";

describe("Add to cart (integration)", () => {
  beforeEach(() => {
    mockApi();
  });

  it("shows products from the API on the home page", async () => {
    renderApp("/");
    expect(await screen.findByText("React Retail T-Shirt")).toBeInTheDocument();
    expect(screen.getByText("JavaScript Mug")).toBeInTheDocument();
  });

  it("adds a product from its detail page and shows it in the cart", async () => {
    const user = userEvent.setup();
    renderApp("/products/1");

    // Wait for React Query to load the product.
    expect(
      await screen.findByRole("heading", { name: "React Retail T-Shirt" }),
    ).toBeInTheDocument();

    const cartLink = screen.getByRole("link", { name: /^cart/i });
    expect(cartLink).toHaveTextContent("0");

    const addButton = screen.getByRole("button", { name: /add to cart/i });
    await user.click(addButton);
    await user.click(addButton);

    // The navbar badge reads the same cart context.
    expect(cartLink).toHaveTextContent("2");
    expect(screen.getByRole("status")).toHaveTextContent(/added to cart/i);

    await user.click(cartLink);

    expect(
      await screen.findByRole("heading", { name: "Shopping Cart" }),
    ).toBeInTheDocument();
    expect(screen.getByText("React Retail T-Shirt")).toBeInTheDocument();
    expect(screen.getByText("Total: $39.98")).toBeInTheDocument();
  });

  it("updates quantities and removes items in the cart", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "cart",
      JSON.stringify([{ id: 2, title: "JavaScript Mug", price: 12.5, quantity: 1 }]),
    );
    renderApp("/cart");

    await user.click(screen.getByRole("button", { name: /increase quantity of javascript mug/i }));
    expect(screen.getByText("Total: $25.00")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /remove/i }));
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });
});

import { describe, it, expect, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, renderApp, TEST_PRODUCTS } from "./renderApp.jsx";

describe("Login + checkout (integration)", () => {
  let fetchMock;

  beforeEach(() => {
    fetchMock = mockApi();
    // Start with 2 T-shirts in the (persisted) cart.
    localStorage.setItem(
      "cart",
      JSON.stringify([{ ...TEST_PRODUCTS[0], quantity: 2 }]),
    );
  });

  it("protects checkout, logs in, validates the form and places an order", async () => {
    const user = userEvent.setup();
    renderApp("/cart");

    // Logged out: checkout sends us to the login page.
    await user.click(screen.getByRole("link", { name: /proceed to checkout/i }));
    expect(
      await screen.findByRole("heading", { name: "Log in" }),
    ).toBeInTheDocument();

    // Wrong password shows an error.
    await user.type(screen.getByLabelText("Email"), "demo@example.com");
    await user.type(screen.getByLabelText("Password"), "wrong");
    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/invalid/i);

    // Correct password returns us to /checkout.
    await user.clear(screen.getByLabelText("Password"));
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(
      await screen.findByRole("heading", { name: "Checkout" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveValue("demo@example.com");

    // Submitting an empty form shows validation errors and sends nothing.
    await user.click(screen.getByRole("button", { name: /place order/i }));
    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Address is required.")).toBeInTheDocument();
    const orderCalls = () =>
      fetchMock.mock.calls.filter(([url]) => url.endsWith("/orders"));
    expect(orderCalls()).toHaveLength(0);

    // Fill in the form and place the order.
    await user.type(screen.getByLabelText("Full name"), "Jane Doe");
    await user.type(screen.getByLabelText("Shipping address"), "123 Main St");
    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(
      await screen.findByRole("heading", { name: /thank you/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/order #42 is confirmed/i)).toBeInTheDocument();

    // The POST body has the cart items and customer details.
    expect(orderCalls()).toHaveLength(1);
    expect(JSON.parse(orderCalls()[0][1].body)).toEqual({
      items: [
        { id: 1, title: "React Retail T-Shirt", price: 19.99, quantity: 2 },
      ],
      customer: {
        name: "Jane Doe",
        email: "demo@example.com",
        address: "123 Main St",
      },
    });

    // The cart was cleared after the order.
    expect(screen.getByRole("link", { name: /^cart/i })).toHaveTextContent("0");
  });

  it("redirects /order-confirmation to login when logged out", async () => {
    renderApp("/order-confirmation");
    expect(
      await screen.findByRole("heading", { name: "Log in" }),
    ).toBeInTheDocument();
  });
});

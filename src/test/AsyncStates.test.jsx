import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, renderApp } from "./renderApp.jsx";

function failingFetch(status) {
  return vi.fn(async () => ({
    ok: false,
    status,
    json: async () => ({ message: "Server error" }),
  }));
}

describe("Loading, error and empty states (integration)", () => {
  it("shows an error, then loads products after Try again", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", failingFetch(500));
    renderApp("/");

    expect(screen.getByRole("status")).toHaveTextContent(/loading products/i);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /could not load products/i,
    );

    // The API recovers; Try again refetches the query.
    mockApi();
    await user.click(screen.getByRole("button", { name: /try again/i }));
    expect(await screen.findByText("React Retail T-Shirt")).toBeInTheDocument();
  });

  it("shows an empty state when there are no products", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: true, status: 200, json: async () => [] })),
    );
    renderApp("/");
    expect(
      await screen.findByText(/no products are available/i),
    ).toBeInTheDocument();
  });

  it("shows 'Product not found' for an unknown product id", async () => {
    mockApi();
    renderApp("/products/999");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /product not found/i,
    );
    // Retrying can't help a 404, so no Try again button.
    expect(screen.queryByRole("button", { name: /try again/i })).toBeNull();
  });
});

import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { vi } from "vitest";
import { AuthProvider } from "../context/AuthContext.jsx";
import { CartProvider } from "../context/CartContext.jsx";
import AppRoutes from "../AppRoutes.jsx";

// Small fixed product list, so tests don't depend on the real API data.
export const TEST_PRODUCTS = [
  {
    id: 1,
    title: "React Retail T-Shirt",
    price: 19.99,
    description: "A comfy tee for frontend devs.",
    image: "https://example.com/tshirt.png",
    category: "Apparel",
  },
  {
    id: 2,
    title: "JavaScript Mug",
    price: 12.5,
    description: "Perfect for coffee while debugging.",
    image: "https://example.com/mug.png",
    category: "Accessories",
  },
];

function jsonResponse(data, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => data };
}

// Replace global fetch with a fake version of the mock API.
// Returns the mock so tests can inspect what was requested.
export function mockApi() {
  const fetchMock = vi.fn(async (url, options = {}) => {
    const path = new URL(url).pathname;

    if (path === "/api/products") return jsonResponse(TEST_PRODUCTS);

    const match = path.match(/^\/api\/products\/(\d+)$/);
    if (match) {
      const product = TEST_PRODUCTS.find((p) => p.id === Number(match[1]));
      return product
        ? jsonResponse(product)
        : jsonResponse({ message: "Product not found" }, 404);
    }

    if (path === "/api/orders" && options.method === "POST") {
      const body = JSON.parse(options.body);
      return jsonResponse(
        { id: 42, ...body, status: "confirmed", createdAt: "2026-01-01" },
        201,
      );
    }

    return jsonResponse({ message: "Not found" }, 404);
  });

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

// Render the real app (all providers + routes) starting at `path`.
// A fresh QueryClient per test keeps cached data from leaking between tests;
// retry: false makes failed requests fail immediately.
export function renderApp(path = "/") {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <MemoryRouter initialEntries={[path]}>
            <AppRoutes />
          </MemoryRouter>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>,
  );
}

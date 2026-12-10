import { API_URL } from "./products.js";

// POST an order to the mock API. Used with React Query's useMutation:
// queries *read* server data, mutations *change* it.
export async function submitOrder(order) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });

  if (!res.ok) {
    // The API sends { message } on 400s; fall back to a generic message.
    const body = await res.json().catch(() => null);
    throw new Error(body?.message || "Failed to place order");
  }

  return res.json();
}

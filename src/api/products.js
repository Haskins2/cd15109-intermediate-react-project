// Base URL of the mock Express API (npm run dev:api).
export const API_URL = "http://localhost:5174/api";

// Throwing makes React Query treat the request as failed (error state).
// The HTTP status is attached so callers can tell a 404 from other errors.
function requestError(message, status) {
  const error = new Error(message);
  error.status = status;
  return error;
}

export async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) {
    throw requestError("Failed to fetch products", res.status);
  }
  return res.json();
}

export async function getProductById(id) {
  const res = await fetch(`${API_URL}/products/${id}`);
  if (res.status === 404) {
    throw requestError("Product not found", 404);
  }
  if (!res.ok) {
    throw requestError("Failed to fetch product", res.status);
  }
  return res.json();
}

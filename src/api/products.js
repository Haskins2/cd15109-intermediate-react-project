const API_URL = "http://localhost:5174/api";

export async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  // TODO: if the response is not ok, throw an Error
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  // TODO: return the parsed JSON
  return res.json();
}

export async function getProductById(id) {
  // TODO: same shape, but hit /products/:id
  const res = await fetch(`${API_URL}/products/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  return res.json();
}

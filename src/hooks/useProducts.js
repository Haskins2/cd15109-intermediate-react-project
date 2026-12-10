import { useQuery } from "@tanstack/react-query";
import { getProductById, getProducts } from "../api/products.js";

// Custom hooks wrap React Query so pages don't repeat query keys and fetch
// functions. The keys form a hierarchy: ["products"] for the list and
// ["products", id] for one product.

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => getProductById(id),
    // A missing product won't appear by asking again, so don't retry 404s.
    retry: (failureCount, error) => error.status !== 404 && failureCount < 3,
  });
}

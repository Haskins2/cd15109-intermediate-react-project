import ProductCard from "../components/ProductCard.jsx";
import { getProducts } from "../api/products.js";
import { useQuery } from "@tanstack/react-query";

export default function ProductsPage() {
  // React Query, I need the thing called products. If you don't have it, run getProducts to get it. Tell me how it's going
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"], // the cache "address" for this data
    queryFn: getProducts, // how to fetch it (must throw on failure)
  });

  if (isLoading) return <p className="p-6 text-slate-600">Loading products…</p>;
  if (error) return <p className="p-6 text-red-600">Error: {error.message}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

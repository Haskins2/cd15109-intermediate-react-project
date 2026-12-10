import ProductCard from "../components/ProductCard.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { useProducts } from "../hooks/useProducts.js";

export default function ProductsPage() {
  const { data: products, isLoading, error, refetch } = useProducts();

  if (isLoading) return <LoadingState message="Loading products…" />;
  if (error) {
    return (
      <ErrorState
        message={`Could not load products: ${error.message}`}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Products</h1>

      {products.length === 0 ? (
        <p className="text-slate-600">No products are available right now.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

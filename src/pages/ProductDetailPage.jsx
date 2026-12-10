import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import { useProduct } from "../hooks/useProducts.js";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";

export default function ProductDetailPage() {
  const { id } = useParams();
  // Pull dispatch out of the cart context, so we can send actions to cartReducer.
  // Hooks must be called before any early return (the loading/error checks below).
  const { dispatch } = useCart();
  // Local UI state: only this page cares whether we just added the item.
  const [added, setAdded] = useState(false);
  const { data: product, isLoading, error, refetch } = useProduct(id);

  if (isLoading) return <LoadingState message="Loading product…" />;
  if (error) {
    return (
      <div>
        <ErrorState
          message={`Could not load this product: ${error.message}`}
          // Retrying can't fix a product that doesn't exist.
          onRetry={error.status === 404 ? undefined : () => refetch()}
        />
        <Link to="/" className="px-6 text-blue-600 hover:underline">
          ← Back to products
        </Link>
      </div>
    );
  }

  function handleAddToCart() {
    // The action object is exactly what cartReducer's ADD_ITEM case reads.
    dispatch({ type: "ADD_ITEM", product });
    setAdded(true);
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Link to="/" className="text-sm text-blue-600 hover:underline">
        ← Back to products
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.title}
          className="w-full max-h-96 object-cover rounded"
        />

        <div>
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <p className="text-sm text-slate-500 mb-4">{product.category}</p>
          <p className="text-slate-600">{product.description}</p>
          <p className="mt-4 text-xl font-semibold text-slate-900">
            ${product.price.toFixed(2)}
          </p>
          <button
            type="button"
            // Arrow/handler function so dispatch only runs on click,
            // not on every render.
            onClick={handleAddToCart}
            className="mt-4 rounded bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
          >
            Add to cart
          </button>
          {added && (
            <p role="status" className="mt-3 text-green-700">
              Added to cart. <Link to="/cart" className="underline">View cart</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

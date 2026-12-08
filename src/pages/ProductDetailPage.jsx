import { getProductById } from "../api/products.js";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetailPage() {
  const { id } = useParams();
  // Pull dispatch out of the cart context, so we can send actions to cartReducer.
  // Hooks must be called before any early return (the loading/error checks below).
  const { dispatch } = useCart();
  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products", id], // the cache "address" for this data
    queryFn: () => getProductById(id), // how to fetch it (must throw on failure)
  });

  if (isLoading)
    return <p className="p-6 text-slate-600">Loading product...</p>;
  if (error) return <p className="p-6 text-red-600">Error: {error.message}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <img
        src={product.image}
        alt={product.title}
        className="object-cover h-full w-full rounded"
      />
      <h1 className="text-2xl font-bold mb-6">{product.title}</h1>
      <p className="text-slate-600">{product.description}</p>
      <p className="mt-2 font-semibold text-slate-900">
        ${product.price.toFixed(2)}
      </p>
      <button
        type="button"
        // Arrow function so dispatch only runs on click, not on every render.
        // The action object is exactly what cartReducer's ADD_ITEM case reads.
        onClick={() => dispatch({ type: "ADD_ITEM", product: product })}
        className="mt-4 rounded bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
      >
        Add to cart
      </button>
    </div>
  );
}

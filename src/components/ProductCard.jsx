import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="block">
      <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
        <div className="h-40 bg-slate-100 rounded mb-3 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="object-cover h-full w-full rounded"
          />
        </div>

        <h2 className="font-semibold text-slate-800">{product.title}</h2>
        <p className="text-slate-500 text-sm">{product.category}</p>

        <p className="mt-2 font-semibold text-slate-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}

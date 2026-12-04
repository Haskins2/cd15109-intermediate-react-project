import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProductDetailPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5174/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) return <p className="p-6 text-slate-600">Loading products…</p>;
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
    </div>
  );
}

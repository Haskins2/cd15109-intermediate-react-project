import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Page not found</h1>
      <Link to="/" className="text-blue-600 hover:underline">
        Back to products
      </Link>
    </div>
  );
}

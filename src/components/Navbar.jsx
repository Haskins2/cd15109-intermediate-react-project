import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-slate-900">
        React Retail
      </Link>
      <Link to="/cart" className="text-slate-700 hover:text-slate-900">
        Cart
      </Link>
    </nav>
  );
}

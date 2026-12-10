import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import { useAuth } from "../context/useAuth.js";
import { getItemCount } from "../utils/cartTotals.js";

export default function Navbar() {
  const { cart } = useCart();
  const { user, isLoggedIn, logout } = useAuth();

  // Derived value: computed from the cart on every render, not stored in
  // state, so it can never get out of sync with the cart itself.
  const itemCount = getItemCount(cart);

  return (
    <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-slate-900">
        React Retail
      </Link>

      <div className="flex items-center gap-6">
        <Link
          to="/cart"
          className="flex items-center gap-2 text-slate-700 hover:text-slate-900"
        >
          Cart
          <span
            className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white"
          >
            {itemCount}
          </span>
        </Link>

        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-sm text-slate-500">
              {user.email}
            </span>
            <button
              type="button"
              onClick={logout}
              className="text-slate-700 hover:text-slate-900"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link to="/login" className="text-slate-700 hover:text-slate-900">
            Log in
          </Link>
        )}
      </div>
    </nav>
  );
}
